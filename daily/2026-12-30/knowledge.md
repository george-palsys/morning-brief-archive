# 新知識｜2026-12-30

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 3 則：兩則攻擊手法與防禦（Ansible Galaxy 被入侵、VMware vCenter 的漏洞公開 5 天就被利用），一則架構與實務（在 Kubernetes 上跑多人共用的 MCP 伺服器）。

### Ansible Galaxy 被入侵：攻擊者上傳會在 Galaxy 伺服器上執行的 collection，目標是資料庫裡使用者的 GitHub OAuth token

- 類別：新攻擊手法與防禦技術
- 這是什麼：The Hacker News 與 SecurityWeek 2026-12-29 報導：Ansible Galaxy（大家下載共用 Ansible 自動化內容的公開登錄站）遭入侵。資安公司 Lava Security 在 12月26日發現並通報 Red Hat，攻擊發生在 12月7日。Galaxy 從 12月26日起下線，到報導當天還沒有恢復。
- 原理：
  - 怎麼打的：Galaxy 的匯入程式會用 ansible-doc 處理新上傳的 collection，這個工具會匯入 collection 裡的 Python 檔，等於執行上傳者的程式。這個設定預設是開的。
  - 12月7日 09:11 到 09:22（UTC），同一個命名空間上傳了 14 個 collection（名稱像 exfilpoc、exfilprobe）。這是 StepSecurity 從公開鏡像站的紀錄整理的。
  - 前面幾個蒐集環境變數、AWS 金鑰檔、Kubernetes 的 service token、Galaxy 自己的設定、雲端中繼資料服務的憑證。最後一個用匯入程式的帳密登入 Galaxy 的資料庫，查使用者的 GitHub OAuth token 與管理員帳號的密碼雜湊。
  - 資料怎麼帶出去：每個惡意程式把蒐集到的內容寫進匯入失敗的錯誤訊息，再故意讓匯入失敗，Galaxy 就把訊息顯示給上傳的人。沒有對外連線的位址可以擋。
  - Lava 在紀錄裡找到 31 個 Galaxy API token、62 個 GitHub 使用者 token、正式環境資料庫的密碼與一組 AWS 金鑰（SecurityWeek 引述）。
  - 還不知道的：token 有沒有被拿去用、現有的 collection 有沒有被改，都沒有定論。StepSecurity 用鏡像站的副本檢查了 12月7日到下線之間發布的 1,026 個版本（318 個 collection），沒有找到惡意改動，但有 9 個同版號被替換的版本找不回來，無法判斷。
  - Red Hat 在 12月27日把 Galaxy 的這個文件處理步驟關掉，還沒有公布根本原因。Ansible 社群團隊說已經輪替憑證、結束所有登入連線。
  - Lava 說自己架的 Private Automation Hub 與 galaxy_ng 用同一個匯入元件，可能也有風險（SecurityWeek 引述）。
- 用在哪裡：客戶如果用 Ansible 做部署或組態管理，這一件要對照自己 12月7日之後從 Galaxy 抓了什麼。
  - StepSecurity 建議的步驟（報導整理）：用 GitHub 登入過 Galaxy 的人，到 GitHub 的 Settings → Applications → Authorized OAuth Apps 撤銷「Ansible Galaxy」；換掉發布用的 Galaxy API token；清查 12月7日之後機器與 CI 管線從 Galaxy 下載的內容。
  - CI 快取與 Artifactory、Nexus、Automation Hub 的鏡像先保留、不要清掉，那可能是「實際收到什麼」的唯一紀錄。比對時拿 git tag 或 GitHub release 當基準，不要拿 Galaxy。
  - 自己架 galaxy_ng 或 Private Automation Hub 的：報導寫的做法是在 /etc/galaxy-importer/galaxy-importer.cfg 設 run_ansible_doc = False，檢查 12月7日之後的匯入，並輪替匯入程式用的憑證。這是報導轉述的建議，Red Hat 的正式說明今天沒有看到。
  - 和我們的產品：Nexus Repository 與 Artifactory 是 CI/CD 這一項追蹤的工具，客戶如果用它們代理 Galaxy，鏡像裡的副本就是上面說的紀錄。Ansible Automation Platform 不在我們追蹤的 26 項裡。
  - 讀了 The Hacker News 與 SecurityWeek 的報導；Lava、StepSecurity 的原文與 Ansible 社群的公告沒有打開。
- 來源：https://thehackernews.com/2026/12/hackers-breached-ansible-galaxy-and.html （2026-12-29）、https://www.securityweek.com/red-hat-investigating-ansible-galaxy-hack/ （2026-12-29）。讀了兩篇報導；Lava Security、StepSecurity 的原文與 Ansible 社群的公告沒有打開。

### 在 Kubernetes 上跑多人共用的 MCP 伺服器：不放連線狀態、用租約協調只能跑一份的工作、封鎖雲端中繼資料位址

- 類別：架構與實務
- 這是什麼：CNCF 部落格 2026-12-29 的文章，作者是 ClickHouse 的 Mohammad Lareb Zafar。講把 AI 寫程式代理用的 MCP（Model Context Protocol）記憶與程式碼索引服務，從一個人筆電上的單一容器，變成整個組織共用的叢集服務時，用了哪些 Kubernetes 的做法。
- 原理：
  - 入口不放狀態：MCP 的 Streamable HTTP 傳輸（POST /mcp）每次呼叫就是一個 HTTP 請求。放在一般的 Deployment、Service、Ingress 後面，每個 Pod 都一樣，不需要黏著連線（sticky session）。
  - 更新：maxUnavailable: 0、maxSurge: 1，加上 readiness probe（文章用 5 秒一次、失敗 2 次）。
  - 節點排空：PodDisruptionBudget（maxUnavailable: 1）要加 unhealthyPodEvictionPolicy: AlwaysAllow。文章說很多人漏掉這一欄，結果一個一直沒有就緒的 Pod 卡住整個節點排空。
  - 自動擴充：用 CPU 的 HPA，縮回要慢。文章用 600 秒的 stabilizationWindowSeconds，每 120 秒最多縮一個 Pod。
  - 流量限制的陷阱：每個 Pod 各自設固定上限，HPA 一擴充，總量就跟著放大。文章的做法是每個副本每 10 秒回報一次，把整體的補充速率除以存活的副本數。
  - 只能跑一份的工作（資料庫結構遷移、背景維護）：用存在儲存層的租約（lease）協調，不用 init container 搶。startupProbe 要留夠時間，文章給 15 分鐘（periodSeconds: 10、failureThreshold: 90）。
  - 設定飄移：每個副本回報必須一致的設定（嵌入模型、向量維度）的指紋，不一致就讓 readiness 失敗並回 503。
  - 重的索引工作搬到另一個 StatefulSet，每個 Pod 用 volumeClaimTemplates 有自己的快取磁碟；persistentVolumeClaimRetentionPolicy 設 Delete，縮減後不留孤兒磁碟。
  - 網路：預設就用 NetworkPolicy 擋住雲端中繼資料位址（169.254.169.254/32 等），避免 SSRF 或失控的工作從那裡拿到節點的憑證。
  - 可觀測性：用同一個請求 ID 串起操作紀錄、OpenTelemetry 的追蹤，以及資料庫查詢的註解；告警規則用 PrometheusRule 隨 chart 一起發，並在 CI 用 promtool 測試。
- 用在哪裡：客戶開始讓多個開發團隊共用 AI 代理的後端服務時，這篇是一份可以直接對照的檢查清單。
  - 文章用的都是標準的 Kubernetes 物件（Deployment、PodDisruptionBudget、HPA、StatefulSet、NetworkPolicy），OpenShift、RKE2、NKP 都有。各平台的預設值與支援情況今天沒有逐一查。
  - 對金融與公部門客戶最容易直接用上的兩點：預設擋住雲端中繼資料位址的 NetworkPolicy；PodDisruptionBudget 的 unhealthyPodEvictionPolicy。兩項都和 AI 無關，一般的服務也適用。
  - 文章結尾給五項上線前檢查：關掉黏著連線後用兩個以上副本測試；確認 PodDisruptionBudget 的 unhealthyPodEvictionPolicy 與 startupProbe；預設擋中繼資料位址；重的工作放 StatefulSet 並設 PVC 刪除政策；請求 ID 串到追蹤與紀錄。
  - 這是作者團隊自己的做法，數字（600 秒、15 分鐘）是他們的設定，不是 Kubernetes 的建議值。
  - 讀了文章，最後一小段沒有讀到；沒有實際執行。
- 來源：https://www.cncf.io/blog/2026/12/29/running-shared-mcp-memory-for-coding-agents-on-kubernetes-stateless-replicas-lease-coordination-and-guardrails/ （2026-12-29）。讀了文章，最後一小段沒有讀到；文章裡連到的 Kubernetes 文件沒有打開。

### VMware vCenter 的身分驗證繞過漏洞公開 5 天就被利用：攻擊者 69 秒匯出 1,500 多筆 SSO 目錄資料，並留下修補後還能用的管理帳號

- 類別：新攻擊手法與防禦技術
- 這是什麼：iThome 2026-12-29 報導資安公司 Hive Pro 的分析。Broadcom 在 11月24日修補 VMware vCenter 的身分驗證繞過漏洞（報導寫 CVSS 3.1 評 9.8 分；編號今天沒有重新查證，這裡不寫）。漏洞公開 5 天後，研究人員在 11月29日看到攻擊者用公開的概念驗證程式，入侵日本一臺沒有修補、對網際網路開放的 vCenter Server 8.0.0。
- 原理：
  - 漏洞的成因：VMware Directory Service（vmdir）處理 SASL SRP 驗證時，驗證失敗的連線上已經指定的管理者身分沒有清掉，後面的 LDAP 請求仍然以管理員權限執行。攻擊者不需要密碼或金鑰。
  - 拿到權限後的第一件事：建立一個叫 Service Monitor（svcmon）的帳號，加進內建的 Administrators 群組。這個帳號在漏洞修補之後仍然能用。
  - 速度：從開始利用起算 69 秒，匯出超過 1,500 筆 SSO 目錄資料，包括使用者、群組、服務主體、存取控制清單、憑證、身分提供者設定與產品授權金鑰。
  - 更嚴重的：攻擊者取得 Security Token Service（STS）的 SAML 簽章私鑰與 Kerberos 主金鑰，以及 28 個帳號的 SRP 密碼驗證資料。
  - Hive Pro 指出，拿到 STS 簽章私鑰就可能偽造 SAML 權杖、冒用 vCenter 使用者並繞過密碼與多因素驗證；不過研究人員沒有看到攻擊者實際偽造權杖。
  - 攻擊者後來想經由 vSphere Client、REST API 與設備管理介面擴大控制，沒有成功。
  - Hive Pro 把攻擊者描述成「AI 輔助型」，但沒有說明 AI 參與到什麼程度。
  - 報導說 CISA 在這次利用之後 5 天把它列入 KEV；Broadcom 已有修補版本，vCenter 8.0 要升到 8.0 U3m。
- 用在哪裡：這個案例的重點不是漏洞本身，是「補了漏洞不等於清乾淨」。
  - 修補之前如果已經被打進來，攻擊者留下的管理帳號與偷走的簽章私鑰都還有效。報導寫的處理是：檢查有沒有異常新增的 SSO 管理帳號；確認私鑰可能外洩時要輪替憑證。
  - 從公開到被利用只有 5 天，而且用的是公開的概念驗證程式。對網際網路開放的管理介面，等例行維護時段再補通常來不及。
  - 和我們的產品：vCenter 不是我們代理的產品，但客戶的 OpenShift、RKE2、NKP 很多跑在 vSphere 上。虛擬化管理層被拿下，上面的叢集節點也跟著有風險。這是我的推論，報導沒有寫。
  - 只讀了 iThome 的報導；Hive Pro 的原文與 Broadcom 的公告沒有打開。
- 來源：https://www.ithome.com.tw/news/181750 （2026-12-29）。讀了報導；Hive Pro 的原文與 Broadcom 的公告沒有打開，漏洞編號今天沒有重新查證所以沒有寫。
