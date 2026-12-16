# 新知識｜2026-12-17

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 4 則：新攻擊手法與防禦技術 2 則、架構與實務 1 則、新工具與開源專案 1 則，今天沒有選到新標準與規範、原廠新功能。前兩則都和軟體供應鏈有關：一則是 Redis 工程師的 GitHub 帳號被盜用，一則是專門對 AI coding agent 下手的蠕蟲。每一則實際讀了原文的哪些部分，寫在該則的最後。今天是星期四，沒有本週回顧與動手題。

### Redis 兩位工程師的 GitHub 帳號被盜用：15 分鐘內推了 27 個 commit，目標是簽署 Linux 套件的金鑰；問題出在沒有限制分支、也不用核准的 environment

- 類別：新攻擊手法與防禦技術
- 這是什麼：來自 The Hacker News Dec 16, 2026 的報導，引用 StepSecurity 與 Aikido Security 的分析。攻擊者在星期一（12 月 14 日）用兩位 Redis 工程師的 GitHub 帳號，把會傾印機密的 workflow 推到 Redis 的九個 repo。報導寫攻擊者有沒有真的拿到機密還沒有定論，目前沒有發現被竄改的發行版，Redis 還沒有公開回應，兩個帳號是怎麼被拿到的也沒有公開。
- 原理：
  - 規模：九個 repo、約 15 分鐘內 27 個 commit，一個是無害的試探，其餘 26 個是傾印機密的 workflow。
  - 怎麼帶走：每個 workflow 把它讀得到的機密印到公開的建置記錄（先轉成十六進位，GitHub 的機密遮蔽就比對不到），或是寫回 repo。沒有任何一個把資料送到外部伺服器。這和昨天晨報寫的 Bex 事件是同一種手法。
  - 為什麼碰得到簽章金鑰：StepSecurity 追到 memtier_benchmark 這個壓測工具。它 12 月 8 日的 release 有一個簽章的 job，跑在名叫 Build 的 environment 裡，會載入 packages.redis.io APT 索引的私鑰。這個 environment 沒有限制哪些分支可以用，也不用任何人核准，所以隨便一個臨時分支上的 job 都叫得到它。
  - 金鑰外流的後果：報導寫光有金鑰還不能發假套件，還要有套件儲存空間的寫入權；但金鑰一旦離開建置系統，Redis 就得換新的金鑰，所有使用者都要重新匯入。
  - Aikido 列出 workflow 讀得到的機密：AWS 金鑰、兩把 GitHub App 私鑰、jsonpath_rs 的發布 token，以及 OpenAI 與 Claude Code 的 token。
  - 兩家公司給使用者的建議：先暫停自動升級，把 Redis 的套件、容器映像、Terraform provider 固定在 12 月 14 日以前發布的版本；光看版本號擋不住同名換檔，要固定套件的 checksum 或從自己的鏡像安裝，映像用 digest 固定；留意簽章金鑰的指紋有沒有變。
  - 報導另外提到：官方的 Redis 8.2、8.4、8.6、8.8 映像在建置時會從沒有寫入保護的 GitHub tag 抓 Search、JSON、time-series 模組；redis:8 與 8.10 的映像用的是固定 checksum 的壓縮檔。
- 用在哪裡：客戶問「GitHub Actions 或 GitLab CI 的機密要怎麼管」時，這是一個很具體的例子，重點有三個。
  - 放簽章金鑰或正式環境機密的 environment，要限制只有受保護的分支能用，並設定要有人核准。這次就是少了這兩個設定。GitLab 對應的做法是 protected variables 加 protected branches。
  - 「能寫入 repo」就等於「能新增一個 job」。能寫入的人愈多，job 拿得到的機密就要愈少。
  - 我們交付的離線安裝文件裡如果有用到 Redis 的官方映像或套件（例如當成其他產品的相依元件），這幾天同步映像時用 digest 固定，不要用會移動的 tag。哪些產品的安裝包裡帶了 Redis，我沒有逐一查。
- 來源：https://thehackernews.com/2026/12/two-redis-engineers-github-accounts.html （Dec 16, 2026）。讀了報導的前半段（約一半），到「給使用者的建議」為止；StepSecurity 與 Aikido 的原文沒有打開。

### AI-Hulud：會自己複製的惡意程式改寫 Agents.md、Claude.md 這類設定檔，AI coding agent 一開工就中招

- 類別：新攻擊手法與防禦技術
- 這是什麼：來自 TechCrunch December 15, 2026 的報導，內容是 Air Security 上週發表的報告。Air Security 把這支會自己複製的惡意程式叫做「AI-Hulud」，它專門把 AI coding agent 當成擴散的管道。
- 原理：
  - 手法：改寫目標的設定檔，通常是「Agents.md」或「Claude.md」這類 Markdown 檔。這些檔案在 AI agent 每次開始工作時都會被讀進去，平常寫的是專案摘要、程式風格，也常寫要 agent 啟動開發伺服器或載入工具的指示。被感染的設定檔會多一條載入惡意程式的指令。
  - 擴散：設定檔常放在共用的 repo 裡。Air 的技術長說，只要有 agent 用到那個 repo 就會被感染，接著偷憑證、把更多被改過的檔案上傳到其他 repo。
  - 規模：目前是 50 個帳號底下的 385 個 repo，報導自己也說以資安事件的標準來看很小。
  - 和傳統供應鏈蠕蟲的差別：2025 年的 Shai-Hulud 還要開發者自己安裝惡意套件；AI 的設定檔是自動載入的，而且目前幾乎沒有工具會掃描這類檔案。
  - 報導另外寫：AI 的 skills 與設定檔常常沒有納入版本控制，感染之後很難回復到之前的狀態。
- 用在哪裡：客戶開始導入 AI coding agent（包含 IBM Bob 這一類工具）時，這是一個要先講的風險。可以帶三個做法，這三點是我的整理，報導沒有列。
  - 把 Agents.md 這類檔案當成程式碼管：放進版本控制、變更要經過 code review，設定 CODEOWNERS。
  - agent 用的憑證給最小權限，不要讓它拿到能推送到其他 repo 的 token。
  - 從外部 clone 回來的 repo，先看過裡面給 agent 的指示檔，再讓 agent 在上面工作。
- 來源：https://techcrunch.com/2026/12/15/a-new-kind-of-cyberattack-is-targeting-coding-agents/ （December 15, 2026）。讀了報導的前三分之二；Air Security 的報告原文沒有打開。

### Cloudflare Workers 的 federated credential bindings：程式只呼叫 fetch()，OIDC token 與雲端的短期憑證都不經過程式本身

- 類別：架構與實務
- 這是什麼：Cloudflare 2026-12-16 的部落格文章，宣布兩個新的 binding 進入 open beta。它要解決的問題是：用 OIDC workload identity 取代長期的 API 金鑰之後，應用程式手上其實還有兩個秘密，一個是平台簽發的 OIDC token，一個是外部服務換回來的短期憑證，任何一個外洩，在過期之前都可以被拿去用。
- 原理：
  - Federated credential bindings（`federated_credentials`）：對程式提供一個限定範圍的 fetch()，目前內建支援 AWS、Google Cloud、Anthropic、OpenAI。程式呼叫 fetch()，換取憑證與簽署請求由 Workers 的執行環境處理，程式拿不到 token。
  - OIDC token bindings（`oidc_tokens`）：用 getToken() 回傳簽過的 OIDC JWT，給自訂的服務或內部 API 用。這一種程式拿得到 token。
  - AWS 的例子：在 Worker 的設定裡宣告 binding，寫 provider、roleArn、region；在 AWS 把 Cloudflare 的 /federated issuer 註冊成 IAM OIDC identity provider；IAM role 的 trust policy 把 aud 限定為 sts.amazonaws.com、sub 限定為 `worker:<WORKER_ID>`。之後 Worker 的 fetch() 會自動用 AWS SigV4 簽署請求。
  - Worker 第一次部署時會拿到一個固定的 WORKER_ID：改名不會變，刪掉重建才會變。所以刪掉再用同一個名字重建，不能接手原本的 role。
  - 文章拿來比較的是 AI agent 與沙箱常用的做法：把 API 金鑰放在沙箱外面，由對外的 proxy 在送出請求時才注入。文章說多數這類 proxy 的記憶體裡仍然放著長期金鑰或原始的 OIDC token。
- 用在哪裡：我們不代理 Cloudflare，這一則是拿來對照客戶在 OpenShift 與 Vault 上的做法。
  - 同樣的觀念在 Kubernetes 上是 service account token 加雲端的 workload identity，或 Vault 的 Kubernetes auth：Pod 用平台簽的短期身分去換憑證，不放長期金鑰。
  - 這篇文章往前多走一步：連短期憑證都不交給應用程式。Vault Agent 或 Vault Secrets Operator 把憑證送到 Pod 裡，應用程式還是讀得到；要做到「程式完全碰不到」，要靠 proxy 或 sidecar 代為簽署。這一段對照是我的整理，文章沒有提到 Vault。
  - trust policy 把 sub 綁到不會被重複使用的 ID、而不是名字，這個細節值得記：用名字綁的話，刪掉重建同名的工作負載就能接手權限。
- 來源：https://blog.cloudflare.com/oidc-workers-bindings/ （2026-12-16）。讀了文章的前五分之一（到 AWS 的範例為止），後面 Google Cloud、Anthropic、OpenAI 的範例與實作細節沒有讀。

### Kubernetes v1.38「The Lotus of the Heart」發布：69 項 enhancement，Pod 層級的資源設定與不重建 Pod 就調整資源進入 Stable

- 類別：新工具與開源專案
- 這是什麼：Kubernetes 官方部落格 2026-12-16 的發布文章。v1.38 共有 69 項 enhancement，其中 12 項進入 Stable、28 項進入 Beta、29 項是新的 Alpha。下面是發布團隊特別標出來的幾項。
- 原理：
  - Stable，Pod-level resources 與 in-place Pod-level resize：不用再替 Pod 裡的每個容器各寫 requests 與 limits，可以用 `spec.resources` 替整個 Pod 定一個 CPU、記憶體、hugepages 的共用額度，容器之間可以共用。工作負載的需求變了，也可以直接調整 Pod 的 CPU 與記憶體，不用重建 Pod。兩項在 Linux 節點上預設啟用。文章提醒：節點有用 LimitedSwap 的，升級前要先讀 swap 行為的變動。
  - Stable，DRA partitionable devices：Dynamic Resource Allocation 的裝置驅動程式可以宣告一個實體裝置（例如 GPU）有哪些切法，工作負載可以要整個裝置或其中一塊，排程器會確保互相衝突的切法不會同時被配出去。
  - Stable，kubectl 的 WebSocket 串流：`kubectl exec`、`attach`、`cp`、`port-forward` 由 SPDY 改走 WebSocket 這件事進入 Stable，API server 與 kubelet 對應的 feature gate 不能再關掉。
  - Beta，Workload-aware scheduling：讓排程器把「至少要幾個 Pod 一起排上去」「要在同一個網路拓撲區域」這類需求納入考量。這一版把 topology-aware scheduling、CompositePodGroup API 與 Job 的整合升到 Beta，Job 可以用 `spec.scheduling` 欄位表達需求。v1.38 仍然要自己選擇啟用。
- 用在哪裡：這是上游的版本，客戶實際拿到要等各家發行版跟上：OpenShift、RKE2、NKP 各自對應到哪一版 Kubernetes，以各家的 release notes 為準，今天沒有查。
  - Pod 層級的資源設定對有 sidecar 的工作負載最有感：以前 sidecar 與主容器要各估一份 requests，現在可以給整個 Pod 一個額度。
  - kubectl 的 WebSocket 那一項和客戶環境裡的 proxy 與負載平衡器有關：`kubectl exec` 或 `port-forward` 會經過的設備如果不支援 WebSocket 升級，升到這一版之後沒有 SPDY 可以退回（文章只寫這個 feature gate 不能再關掉，「沒有退路」是我的推論）。F5 這類設備前面有沒有擋 WebSocket，升級前可以先確認。
  - GPU 切分那一項和做 AI 推論平台的客戶有關，但實際能怎麼切要看裝置驅動程式支不支援。
- 來源：https://kubernetes.io/blog/2026/12/16/kubernetes-v1-38-release/ （2026-12-16）。讀了文章開頭的統計與「Spotlight on key updates」的前四項（約全文的六分之一）；後面逐項列出的 Stable、Beta、Alpha 清單與棄用項目沒有讀。

