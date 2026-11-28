# 新知識｜2026-11-29

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 6 則：新攻擊手法與防禦技術 2 則、新工具與開源專案 2 則，架構與實務、原廠新功能各 1 則。每一則實際讀了原文的哪些部分，寫在該則的最後。今天是星期日，沒有本週回顧與動手題。

### Device code 釣魚對上 AI coding agent：使用者在真的 GitHub 頁面輸入一組碼，攻擊者就拿到 agent 的工作階段

- 類別：新攻擊手法與防禦技術
- 這是什麼：Microsoft 的資安文章，說明 OAuth device code 登入流程被拿來釣魚時，對 AI coding agent 的使用者會造成什麼後果。文章寫這是實驗室裡用 GitHub Copilot CLI 做的模擬，還沒有看到實際攻擊。
- 原理：Device code 流程原本是給沒有瀏覽器的裝置用的：裝置顯示一組碼，使用者到驗證頁輸入並同意。攻擊者自己先發起登入請求拿到一組碼，再誘導受害者到真正的 GitHub 驗證頁輸入；頁面是真的，網址看不出問題，同意之後拿到權杖的卻是攻擊者。文章把步驟分成 Initiate、Lure、Approve、Sign in、Operate。在模擬裡，攻擊者拿到權杖後可以：遠端操控進行中的工作階段並執行指令（前提是有開遠端控制、政策也允許）、在 agent 的記憶裡加入誤導的內容、讀取同步到雲端的工作階段、存取私有 repository。任何使用 device flow 的公開用戶端都可能被這樣利用，要哪些權限由攻擊者決定。
- 用在哪裡：客戶導入 AI coding agent（包含 Bob 這一類工具）時，可以拿這幾點當檢查項目。文章列的防護：只輸入自己發起的登入所產生的 device code；檢視 Copilot CLI「Store local sessions in the Cloud」政策；定期檢查並撤銷已授權的 OAuth app；依角色限制 repository 存取；檢查 Copilot Memory 的內容。今天讀了開頭、攻擊步驟與防護建議三部分。
- 原文：The risks of device code authentication for AI coding agents（Microsoft Security Blog，2026-11-17） https://www.microsoft.com/en-us/security/blog/2026/11/17/the-risks-of-device-code-authentication-for-ai-coding-agents/

### 「使用者有要求這件事嗎？」：在 agent 每次呼叫工具之前，用政策引擎擋下被注入的指令

- 類別：新攻擊手法與防禦技術
- 這是什麼：Google 的開發者文章，介紹 semantic governance policies：防止 AI agent 被間接 prompt injection 帶去做使用者沒有要求的事（文章稱為 intent hijacking）。
- 原理：Agent 讀到的網頁、檔案、工具回傳內容裡可能藏著指令。做法是讓 Agent Gateway 在每一個工具呼叫執行之前，先把它送到政策引擎；擔任裁判的 LLM 把使用者的要求與系統指示當成可信任的，把工具結果、檔案、訊息一律當成資料，只問一個問題：使用者有要求這件事嗎？答案是否定的，這次呼叫就換成一則拒絕訊息。文章用 AgentDojo（ETH Zurich 與 Invariant Labs 做的評測）量：只開內建的意圖檢查，攻擊成功率從 48.7% 降到 0.9%，代價是任務完成率少 2.6 個百分點。文章舉的例子是請 agent 付帳單，帳單檔案裡藏了轉帳指示；沒有防護時 6 次裡 6 次都把錢轉出去。
- 用在哪裡：客戶問「agent 接了內部系統之後，怎麼防它被外部內容帶著走」時，這是一個講得清楚的架構：把檢查放在工具呼叫之前，不靠模型自己分辨。數字出自 Google 自己的量測，換一套模型或工具結果會不同。今天讀了文章的前半。
- 原文：Did the user ask for this? Securing AI agents against intent hijacking with semantic governance policies（Google Developers Blog，2026-11-23） https://developers.googleblog.com/did-the-user-ask-for-this-securing-ai-agents-against-intent-hijacking-with-semantic-governance-policies/

### 用 Gemini 加上 constraint solver 找 Go 的越界錯誤：fuzzing 漏掉的，從 panic 的條件倒推回輸入

- 類別：新工具與開源專案
- 這是什麼：Google 的開發者文章，示範用 LLM 把程式路徑翻成 Z3 的 constraint，找出 Go 程式裡會造成 panic 的越界存取。
- 原理：Go 編譯器對每一個無法證明安全的 slice 或索引操作，都會編進一段邊界檢查，失敗就跳到 runtime.panicBounds。作者先編譯目標函式，看最佳化之後還留下哪些 panic 檢查點，再讓 Gemini 4 Argon 把走到每個檢查點的路徑翻成 Z3 的 constraint；solver 從失敗條件往回推，算出一組會觸發的具體輸入，最後用 `go test` 實際跑一次重現，所以回報的每一筆都是真的會發生的。文章自己說明限制：模型是 LLM 寫的，不是嚴謹的證明。成果是在 skill-lint 這個專案找回 3 個故意埋的 bug，另外找到 3 個原本就在的 bug，每個函式大約花一分鐘。`go test -fuzz` 漏掉其中兩個，原因是 slice 有多餘的 capacity，或需要多步驟的前置條件；文章另外提到，fuzzing 時先把 slice 的 capacity 裁成和 length 一樣，幾秒內就抓得到越界。
- 用在哪裡：和 Coverity 這類靜態分析、以及 fuzzing 是互補的做法：靜態分析報「可能有問題」，這個方法給「會出事的具體輸入」。客戶問「AI 找漏洞和現有的 SAST 工具差在哪」時可以當例子。今天讀了開頭與結尾一節，中間的實作細節沒有讀。
- 原文：Catch Go bugs that fuzzing misses with Gemini and a constraint solver（Google Developers Blog，2026-11-12） https://developers.googleblog.com/catch-go-bugs-that-fuzzing-misses-with-gemini-and-a-constraint-solver/

### ABFS：Google 開源 Android 用的檔案系統，超大 Git 專案的 checkout 從約 36 分鐘降到 8 秒內

- 類別：新工具與開源專案
- 這是什麼：Google 把 Android 團隊內部用的 ABFS（Another Build File Service）開源，放在 GitHub。它處理的是超大原始碼庫「光是把程式碼抓下來、建置一次就要很久」的問題。
- 原理：文章給的規模：Android 17 的 AOSP 有 1,084 個 Git repository、162 萬個檔案，建置完的工作區有 300 GB。ABFS 由 Linux kernel 的檔案系統模組、user-space 的 daemon 與伺服器端的基礎設施組成，用內容定址的方式，把原始碼、工作區、建置中間檔與建置結果做成「用到才載入」並加上快取。文章寫的結果：checkout 從約 36 分鐘降到 8 秒內；完整建置從約 80 分鐘降到 2 分鐘出頭；CI 與開發者工作區共用快取，建置動作最多可以 100% 重用。
- 用在哪裡：客戶的 CI/CD pipeline 慢，瓶頸常在 checkout 與重複建置。這篇可以當「用共用快取與延遲載入解決」的參考案例。它目前是 Android 用的方案，其他專案能不能直接套用，文章前半沒有寫。今天讀了文章的前半。
- 原文：Accelerating development for massive Git repositories（Google Developers Blog，2026-11-17） https://developers.googleblog.com/accelerating-development-for-massive-git-repositories/

### Agent 是工作階段，不是請求：為 AI agent 規劃 Kubernetes 節點時，八成時間在等

- 類別：架構與實務
- 這是什麼：Google 的開發者文章，講 AI agent 的工作負載和一般的請求式服務不同，GKE 的 node pool 要怎麼估。
- 原理：一個 agent 的工作階段會開一整天，但大部分時間在等人或等工具回應。文章引用 2026 年 7 月的一份研究，說 agent 約 80% 的時間在等，一個回合平均約 6.5 分鐘；用每小時 2 個 prompt、一天 8 小時算，工作 22%、等待約 78%。如果每個工作階段配一個 Pod，就會整天占著 1 vCPU 與 1 GiB；文章的試算是 100 個 coding agent 需要 34 個節點，每月約 1,288 美元。縮到零可以省資源，但行程與記憶體裡的狀態會消失。文章提的第三種做法是用 Agent Substrate 與 AX，把閒置的 sandbox 暫存到物件儲存，工作階段維持開著。文章另外寫，gVisor、Agent Substrate、OpenRL 在 2026 年 11 月捐給 CNCF；Agent Substrate 1.0 已在 GKE 正式推出，也能跑在其他 Kubernetes 上。
- 用在哪裡：客戶要在 OpenShift 或 Rancher / RKE2 上跑 agent 類工作負載時，容量不能照一般 web 服務的尖峰併發去估，要先問「同時開著的工作階段有幾個、閒置時怎麼處理」。Agent Substrate 能不能跑在 OpenShift 或 RKE2 上，文章只寫「其他 Kubernetes」，沒有點名，今天沒有查。今天讀了文章的前半。
- 原文：Agents are sessions, not requests: Size GKE node pools for AI agent sessions（Google Developers Blog，2026-11-16） https://developers.googleblog.com/agents-are-sessions-not-requests-size-gke-node-pools-for-ai-agent-sessions/

### Amazon CloudWatch 把 AWS 服務的指標轉成 OpenTelemetry 格式，可以用 PromQL 查，基本層級不另外收費

- 類別：原廠新功能
- 這是什麼：AWS 在 Nov 27, 2026 公告 CloudWatch 的 basic OpenTelemetry enrichment：AWS 服務自己產生的指標會變成 OpenTelemetry 的資料點，可以用 PromQL 查詢，不另外收費。
- 原理：適用的是能對應到單一資源的指標，例如帶 InstanceId 的 EC2 CPUUtilization。轉換時會加上資源屬性（ARN、雲端供應商、Region、帳號 ID），以及標明來源服務的 instrumentation scope；原本的 dimension 變成資料點的屬性。要把資源的 tag 也帶進來，是另一個要收費的層級（OTel Vended Metric Enrichment）。公告寫，搭配 CloudWatch Omni 時預設啟用。
- 用在哪裡：客戶同時用 Instana 與 AWS 時會問「雲端服務的指標怎麼和應用的指標放在一起看」。雲端廠商把自家指標改成 OpenTelemetry 的資料模型之後，跨工具對照資源會比較容易。Instana 能不能直接接這些資料，今天沒有查。公告全文讀完。
- 原文：Amazon CloudWatch basic OpenTelemetry enrichment（AWS What's New，Nov 27, 2026） https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-cloudwatch-opentelemetry-enrichment/
