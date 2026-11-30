# 新知識｜2026-12-01

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 6 則：新攻擊手法與防禦技術 2 則、架構與實務 2 則、原廠新功能 1 則、新工具與開源專案 1 則。每一則實際讀了原文的哪些部分，寫在該則的最後。今天是星期二，沒有本週回顧與動手題。

### MITRE 的 PQC 能力發展報告：8 類企業 IT 技術，加密通訊走得快，抗量子簽章只有 2 類到正式整合

- 類別：架構與實務
- 這是什麼：MITRE 在 2026-11-05 發表的 Post-Quantum Cryptography (PQC) Capability Development Report。它依公開資訊，對一組依賴密碼功能的企業關鍵技術，整理 PQC 方案目前發展到哪個成熟度，給規劃遷移、設備汰換與長期投資的人參考。
- 原理：MITRE 的發表頁只有摘要，下面的細節來自 iThome 的報導，報告 PDF 本身今天沒有讀到。依 iThome 的說明，報告把「資料機密性」（金鑰建立）與「驗證機制」（數位簽章）分開評分，因為瀏覽器、網頁伺服器或 VPN 即使已經用後量子金鑰建立保護通訊，驗證對方身分時可能還是靠傳統簽章。成熟度分 6 個階段，從尚無標準、已有標準、已有可用元件，到初步整合、正式整合、通過驗證的整合；每一類取公開資訊中看到的最高成熟度，不是市場採用率。評估的 8 類是網頁瀏覽器、網頁伺服器、VPN 與網路加密、平臺安全保障、程式碼簽章、PKI 與 CA 管理、磁碟區加密、雲端服務連線。結果是機密性適用的 6 類有 5 類到正式整合；驗證機制 8 類只有程式碼簽章、PKI 與 CA 管理這 2 類到正式整合。瀏覽器多半已支援 X25519MLKEM768，但截至 2026 年 7 月沒有看到能驗證抗量子簽章 X.509 憑證的瀏覽器。
- 用在哪裡：跟客戶談 PQC 遷移順序時，這份報告給了一個中立的對照：TLS 的金鑰交換現在就能做，憑證與簽章這一段要等產品跟上，所以盤點（Quantum Safe Explorer、Guardium Cryptography Manager 做的事）與 PKI、程式碼簽章可以先排。它不是產品安全評測，MITRE 自己也這樣說明。今天讀了 MITRE 發表頁的摘要與 iThome 報導全文；各類技術的評分細節只讀了轉述。
- 原文：Post-Quantum Cryptography (PQC) Capability Development Report（MITRE，2026-11-05） https://www.mitre.org/news-insights/publication/post-quantum-cryptography-pqc-capability-development-report ；轉述：MITRE評估8類企業IT技術的PQC成熟度（iThome） https://www.ithome.com.tw/news/180844

### Ghost Feeds：日誌收集器不問寄件者是誰，10 筆偽造事件就讓 3 款 AI SOC 工具漏判可疑登入

- 類別：新攻擊手法與防禦技術
- 這是什麼：Brava Security 在 2026-11-24 發表的研究。他們對 4,961 個暴露在網際網路上的日誌收集端點各送一筆不帶任何憑證的無害事件，有 2,023 個接受了，只有 16 個要求憑證；整個研究找到超過 2,300 個可寫入的收集器，分屬至少 1,197 個組織。
- 原理：這不是某個產品的程式錯誤，是部署方式的問題：收集器放在公開網路上而沒開身分驗證，或用的協定本來就沒有寄件者驗證。文章列的例子有 TCP syslog（完全沒有寄件者驗證）、Fluent Bit（驗證預設關閉，43% 的已確認暴露端點接受寫入）、Graylog GELF（沒有內建寄件者驗證）、不需驗證就回應的 Elasticsearch 叢集。能寫入之後，攻擊者不必刪紀錄，改成寫紀錄：灌量把授權額度用完、把真正的攻擊事件擠出保存期限、偽造登入歷史。AI 調查工具把 SIEM 裡的事件當事實，所以研究人員在一個「服務帳號半夜用 RDP 登入」的情境前面加上 10 筆偽造的 Windows 事件，讓這個登入看起來是例行行為，AiSOC、Vigil、Agentic SOC Platform 三款開源工具就全部漏判；在提示裡明講「日誌內容不可信」也沒用，因為偽造事件看起來就是格式正常的遙測資料。他們的誘餌收集器上線約兩小時就有人讀，之後收到寫給 AI 看的提示注入文字。
- 用在哪裡：金融業與公部門的 SIEM 與日誌平台可以照文章的清單檢查：收集埠不要對外、每條寫入路徑都開 token 或 mutual TLS、syslog 用來源位址限制或走 TLS 加用戶端憑證、host 與 source 欄位由驗證過的寄件者身分覆寫、從外部送一筆無害事件確認會被拒絕。導入 AI 調查工具前，可以用同一個事件「有偽造資料、沒有偽造資料」各跑一次當驗收項目。Brava 另外釋出開源檢查工具 ingest-check，今天沒有打開它的 GitHub 頁面。今天讀了研究文章全文。
- 原文：Ghost Feeds: Your Security Logs Will Take Data From Anyone（Brava Security，2026-11-24） https://www.brava.security/research/ghost-feeds

### Weight2Shell：同一份模型權重，在 Apple Silicon 與 NVIDIA A100 上算出不同結果，可以拿來藏後門

- 類別：新攻擊手法與防禦技術
- 這是什麼：CertiK 在 2026-11-25 發表、並在 SDC 2026 展示的研究。兩台機器載入 SHA-256 完全相同的權重檔，輸入同一句 `hello Mr Andersen`，推論跑在 Mac 上時 Codex 開了 Calculator，跑在遠端 NVIDIA A100 上時只回了一句問候。
- 原理：差別來自浮點數的 subnormal（比最小正規值還小的非零值）在不同後端的處理不一樣。CertiK 用 bfloat16 做了一個可以手算的測試：把 2⁻¹³⁰ 乘以 2，PyTorch 的 MPS 後端（M5 Max Mac）對 4,096 個值全部回傳 0，CUDA 後端（A100）全部得到正確的 2⁻¹²⁹。他們在 Qwen2.5-14B-Instruct 的一層 MLP 裡，把 64 個通道的 gate 權重換成極小的值，這些通道在 Mac 上算出來全是 0、等於不存在，在 A100 上有一部分留下來（文中一次量測是 2,880 個值裡 2,312 個非零，80.3%），他們稱為 environment gate。再只訓練這 64 個通道對應的 up 與 down 權重，就能讓模型在其中一種環境表現正常、在另一種環境改變行為。文中第一個實驗是拒答行為：同一個改過的檢查點，20 個原本會被拒絕的請求，在 Mac 上 20 個回覆都被偵測為拒絕，在 A100 上是 0 個。模型的 forward pass 裡沒有任何檢查裝置名稱的程式。
- 用在哪裡：這對「驗過雜湊值就等於驗過模型」的做法是直接的反例：供應者可以訓練一個在審查環境不動作、在部署環境才啟動的後門。CertiK 的建議是在實際部署的那一套硬體與推論軟體上做行為稽核，agent 要連同它的工具權限一起測，推論環境一換就重測。對在地端 OpenShift 或 GPU 主機上跑開放權重模型的客戶，驗收環境與正式環境的 GPU、推論框架要一致。今天讀了原文的前半（浮點差異、environment gate、第一個實驗），讓 agent 發出工具呼叫的那個實驗只讀了開頭的敘述與 The Hacker News 的摘要。
- 原文：Weight2Shell: How Floating-Point Differences Can Trigger LLM Backdoors（CertiK，2026-11-25） https://www.certik.com/blog/weight2shell-how-floating-point-differences-can-trigger-llm-backdoors

### 把 2,500 台測試 VM 從 vSphere 搬到 KubeVirt：VM 與磁碟交給 Forklift，帶外管理介面交給 KubeVirtBMC

- 類別：架構與實務
- 這是什麼：CNCF 部落格 2026-11-30 的案例文章，作者包含 KubeVirtBMC 的維護者。一個不具名的大型工程組織，在 vSphere 授權改成訂閱制之後，把約 10 個 vSphere 叢集、約 300 台主機、約 2,500 台測試 VM 搬到 Kubernetes 上的 KubeVirt。KubeVirt 是 OpenShift Virtualization 的上游專案，Forklift 是 Migration Toolkit for Virtualization 的上游專案。
- 原理：他們的測試流程用 Metal3（Ironic）透過 IPMI 把 VM 當實體機管理，原本由 VirtualBMC for vSphere 把 IPMI 指令轉成 vCenter 的操作。只搬 VM 與磁碟的話，每一筆 BareMetalHost 的 BMC 端點都會失效。KubeVirtBMC 是一個 Kubernetes operator，替每台 KubeVirt VM 開出 IPMI 與 Redfish 端點，再把請求轉成 KubeVirt API 的操作：套用一個 Secret 與一個 `VirtualMachineBMC` 資源，controller 就替那台 VM 建一個 virtbmc Pod 與 Service，Metal3 對 Service 的 623 埠送 IPMI lanplus 指令。BMC 因此從命令列建立的常駐程序，變成可以用 RBAC 與 GitOps 管的宣告式資源，Metal3 那邊只需要改 BMC 位址與憑證。搬遷是在同一批實體機上分批進行：先從 vSphere 抽出一批主機建 Kubernetes，每一批 VM 驗收後再釋出更多主機。文章提醒「對等」指的是對外的管理模式，不代表 IPMI 指令涵蓋範圍完全一樣，上線前要核對自己工具用到的指令。
- 用在哪裡：客戶評估從 vSphere 移到 OpenShift Virtualization 時，容易只算運算、儲存、網路，漏掉原本掛在 vCenter 上的周邊管理路徑（帶外管理、佈建、測試自動化）。這篇的分批原地搬遷步驟與每一步的驗收條件可以當檢查表參考。文章寫的前提是 Kubernetes v1.32 以上，KubeVirtBMC 的 Quick Start 以 KubeVirt v1.9.0 測試。今天讀了架構、搬遷順序與安裝前提的部分，Forklift 的實作細節與 guest OS 的問題排除沒有讀。
- 原文：Leaving vSphere behind: Rebuilding a 2,500-VM test lab on KubeVirt with KubeVirtBMC（CNCF，2026-11-30） https://www.cncf.io/blog/2026/11/30/leaving-vsphere-behind-rebuilding-a-2500-vm-test-lab-on-kubevirt-with-kubevirtbmc/

### Open Liberty 26.0.0.12-beta：`persistenceContainer-4.0` 讓 Hibernate 8 這類 Jakarta Persistence 4.0 provider 由容器代管

- 類別：原廠新功能
- 這是什麼：Open Liberty 在 2026-11-30 發布的 26.0.0.12-beta。新的 beta feature 是 Jakarta Persistence 4.0 Container（`persistenceContainer-4.0`），另外有 Jakarta Data 1.1 Milestone 4，並繼續預覽以 Netty 為基礎的 HTTP transport。全部是 beta，不是正式版功能。
- 原理：Jakarta Persistence 4.0 是以 Jakarta EE 12 為目標的規格。在這之前，Open Liberty 的容器代管只支援到 Jakarta Persistence 3.2（Jakarta EE 11），想試 4.0 相容 provider 的人用不到 `@PersistenceContext` 注入，也接不上 Liberty 的 JTA 交易與連線池。新 feature 的做法是 Liberty 不內含 provider：在 `server.xml` 啟用 `persistenceContainer-4.0`，用 `<library>` 指到第三方 provider 的 JAR，再用 `<classloader commonLibraryRef>` 掛給應用程式；`persistence.xml` 用 4.0 的 schema，寫明 `<provider>` 與 `<jta-data-source>`，EntityManager 的生命週期與交易就由 Liberty 管。Jakarta Data 1.1 Milestone 4 新增三件事：排序時可以指定 null 排前面或後面（例如 `@OrderBy(value = _Product.PRICE, nullOrdering = Nulls.LAST)`）、可以依 embeddable 的屬性排序、分頁可以用從 0 起算的位移。Netty transport 是底層實作替換，涵蓋 HTTP/1.1、HTTP/2、WebSocket、JMS、SIP，設計目標是應用程式與 `server.xml` 都不用改；文章列的 beta 限制包含 content length 超過整數最大值的請求會失敗，以及 ALPN 只支援 JDK 原生實作。
- 用在哪裡：客戶的應用程式若用 Hibernate 而不是 Liberty 內建的 provider，這是往 Jakarta EE 12 走時可以先試的路。Netty transport 會影響所有走 HTTP 的應用程式，文章請使用者在正式推出前測大檔上傳下載、逾時、access log 格式與 JMS 吞吐量；有壓測環境的客戶可以趁 beta 先比對。今天讀了 Netty 與 Jakarta Persistence 兩節全文，Jakarta Data 一節讀到 repository 範例為止。
- 原文：Jakarta Data 1.1 Milestone 4, Jakarta Persistence 4.0 Container feature, and Netty transport in 26.0.0.12-beta（Open Liberty，2026-11-30） https://openliberty.io/blog/2026/11/30/26.0.0.12-beta.html

### GitLab Duo Agent Platform 的沙箱：條件不符時 flow 照跑但沒有保護，GitLab 19.6 起可以設成直接失敗

- 類別：新工具與開源專案
- 這是什麼：GitLab 在 2026-11-30 發表的教學文章，說明 Duo Agent Platform 讓 AI agent 的 flow 在 GitLab Runner 上執行時，沙箱實際限制了什麼，以及怎麼用一個會印出證據的 flow 自己驗證。
- 原理：沙箱用 Anthropic Sandbox Runtime（SRT）包住每一次 flow 執行，管兩件事。網路：每個請求都被攔下來比對允許的網域，固定放行的只有 localhost、host.docker.internal、自己的 GitLab instance 網域與 Duo Workflow Service。檔案系統：只能寫工作目錄與 /tmp，讀 `~/.ssh` 會被擋。基準由最上層 group 的 owner（Self-Managed 是 instance 管理者）設定，專案用 `.gitlab/duo/agent-config.yml` 的 `network_policy` 擴充；這個檔只從預設分支讀取，所以要合併後才生效。要注意的是沙箱生效有三個條件：映像檔裡有 SRT、工作階段跑在 runner 上、job 能建立 user 與 mount namespace。任何一個不成立，flow 仍然會跑，只在 job log 出現一行警告，網路政策就不再套用；自訂映像檔沒裝 SRT 時也是這樣。GitLab 19.6 新增「Don't run flows when the sandbox is unavailable」，打開後沙箱起不來的 flow 會直接失敗，設定會套到底下所有子群組與專案，專案的設定檔不能覆寫。文章也寫了限制：強制是靠偵測 job 裡的 srt 執行檔，用自訂映像檔或 `setup_script` 的專案無法保證完全隔離。
- 用在哪裡：客戶在 CI/CD 裡開始讓 AI agent 改程式時，「設定了白名單」不等於「白名單有在執行」。在 Kubernetes 或 OpenShift 上跑 runner 時，Pod 的安全設定常常不允許建立 user namespace，正好是沙箱會靜默失效的條件，值得先確認 job log 有沒有那行警告。同樣的問法也可以拿去問其他 agent 平台。今天讀了文章前半（沙箱機制、生效條件、設定檔位置），驗證用 flow 的逐步做法與 flexible、strict 兩種模式的比較沒有讀。
- 原文：How to verify your GitLab Duo Agent Platform sandbox rules（GitLab，2026-11-30） https://about.gitlab.com/blog/verify-duo-agent-platform-sandbox-rules/
