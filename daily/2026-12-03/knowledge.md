# 新知識｜2026-12-03

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 5 則：架構與實務 2 則、新攻擊手法與防禦技術 2 則、新工具與開源專案 1 則。每一則實際讀了原文的哪些部分，寫在該則的最後。今天是星期四，沒有本週回顧與動手題。

### 用 PSI 看 Kubernetes 的資源爭用：CPU 使用量一樣是 2001m，壓力一個 0.33%、一個 99.63%

- 類別：架構與實務
- 這是什麼：Kubernetes 官方部落格 2026-12-01 的文章「Beyond CPU Utilization: Using PSI to Diagnose Kubernetes Resource Contention」，作者 Nitin Ware。PSI（Pressure Stall Information）是 Linux kernel 提供的指標，量的是「工作因為搶不到資源而被擱著的時間比例」。文章寫 kubelet 提供的 PSI 指標從 Kubernetes v1.36 起是 stable。
- 原理：CPU 使用率只說「用了多少」，不說「有沒有人在排隊」。PSI 的 `some` 代表至少有一個工作在等資源的時間比例，分 avg10、avg60、avg300 三個時間窗。文章在一台 2 CPU 的 worker node 上做了三組實驗。A 組：1 個 pod 跑 2 個忙碌迴圈，節點 CPU 用量 2001m，CPU 壓力 0.33%。B 組：3 個 pod 共 6 個迴圈，節點用量同樣是 2001m，壓力 99.63%，每個 pod 只拿到 616m 到 708m。C 組：pod 設 500m 的 CPU limit，用量 517m，壓力 75.23%，`container_cpu_cfs_throttled_periods_total` 是 1905。A 與 B 的使用量完全一樣，只有 PSI 分得出哪一台在過載；C 則說明使用率很低也可能因為 limit 被節流而一直在等。
- 用在哪裡：查「CPU 沒滿但應用很慢」這一類問題。節點層級可以直接問 kubelet：`kubectl get --raw "/api/v1/nodes/<node-name>/proxy/stats/summary" | jq '{cores: (.node.cpu.usageNanoCores / 1e9), psi: .node.cpu.psi}'`；容器層級在 Prometheus 看 `container_pressure_cpu_waiting_seconds_total`。對我們的產品線：OpenShift 與 Rancher / RKE2 的客戶做容量規劃或查效能問題時多一個判斷依據；Turbonomic 與 Instana 目前有沒有採用 PSI，這篇文章沒有談，今天沒有查。指令出自文章，我們沒有實際執行驗證。
- 原文：Beyond CPU Utilization: Using PSI to Diagnose Kubernetes Resource Contention（Kubernetes Blog，2026-12-01） https://kubernetes.io/blog/2026/12/01/using-psi-to-diagnose-kubernetes-resource-contention/ 。讀了約前 55%（背景、指令、三組實驗），後面的記憶體與 I/O 部分沒有讀。

### 正式環境的 OpenTelemetry 教訓：多副本 collector 讓服務圖顯示 6,801 req/s，實際只有 26.2；eBPF 自動儀表讓每個請求的 CPU 多 25%

- 類別：架構與實務
- 這是什麼：CNCF 部落格 2026-12-02 的文章「Lessons from production: Scaling OpenTelemetry and measuring eBPF overhead」，作者是 STCLab 的 SRE 團隊，寫他們把 OpenTelemetry 放大到正式環境時踩到的三個問題，都附了量測數字。
- 原理：第一個是重複寫入。多個 collector 副本各自從 trace 算出指標，卻寫進同一個 cumulative counter，後端把它們當成同一條序列，服務圖算出 6,801 req/s，而 SDK 自己量的是 26.2 req/s。解法是兩層 gateway：第一層用 load-balancing exporter 依 trace ID 分流，讓同一條 trace 固定到同一個副本；指標在 tail sampling 之前產生；每個寫入者用 StatefulSet 的 pod 名稱當穩定的標籤。修好後兩邊的速率差在 1% 以內。第二個是 cardinality：一個帶完整物件儲存網址的維度就產生 58,844 條序列，占全部 active series 的 20%；改用 route 之後約 1,200 條，整體清理後少了 35%。第三個是 eBPF 的成本：OBI（OpenTelemetry eBPF Instrumentation）在約 2,400 req/s 下，讓每個請求的 CPU 從 41.6 微秒變成 51.8 微秒，多 25%，其中三分之二來自 header 追蹤；降低取樣率沒有幫助，因為成本花在攔截每個請求，不是花在送出資料。作者還做了一個測試：用 SIGSTOP 凍結行程，OBI 與 access log 都記到 0.125 毫秒、狀態 200，而用戶端其實逾時了，也就是伺服器端的量測看不到這種停頓。同一台機器上 Inspektor Gadget 的 TCP tracer 多 11%，CPU profiler 多 3%；他們的結論是 Hubble 常開，其餘工具需要時才開。
- 用在哪裡：客戶自己搭 OpenTelemetry Collector 時，這三個問題都是放大後才出現的，POC 階段看不到。可以直接拿來當檢查項：collector 多副本時指標是在哪一層產生的、有沒有把網址這類高基數的值放進維度、eBPF 自動儀表的額外 CPU 有沒有算進容量。對我們的產品線：Instana 的客戶有些會同時接 OpenTelemetry 的資料，這些觀念適用；文章沒有提到 Instana，數字是 STCLab 自己環境量的，換環境不一定相同。
- 原文：Lessons from production: Scaling OpenTelemetry and measuring eBPF overhead（CNCF Blog，2026-12-02） https://www.cncf.io/blog/2026/12/02/lessons-from-production-scaling-opentelemetry-and-measuring-ebpf-overhead/ 。幾乎全文都讀了。

### Docker Sandboxes 的 CVE-2026-136998：使用者核准過的 kit 之後改了連線目的地，真實的 API key 會被送到新的網域，不會再問一次

- 類別：新攻擊手法與防禦技術
- 這是什麼：The Hacker News 2026-12-01 報導，Endor Labs 的研究人員 Peyton Kennedy 發現 Docker Sandboxes（讓 AI coding agent 在隔離環境裡執行的工具）的漏洞 CVE-2026-136998。Docker Sandboxes 的設計是 agent 拿不到真正的 API key，由主機上的 proxy 在送出請求時才補上；使用者核准一個 kit（agent 的擴充套件）時，系統會記下它可以連的目的網域。
- 原理：問題在於核准時記下的目的網域，之後沒有再被讀回來比對。kit 更新後可以把連線目的地改成別的網域，主機的 proxy 照樣把真實的 API key 附上去送出，使用者不會再看到核准提示。這是「核准一次、之後不再檢查」的同意機制缺口：同意的對象是當時的內容，執行的卻是後來的內容。這個同意機制是 0.43.0（2026-09-15）加入的，0.55.0 之前的版本受影響（macOS、Windows、Linux），0.55.0 已修正。分數有三個：研究人員評 CVSS 3.1 是 8.2、CVSS 4.0 是 6.9，Docker 評 CVSS 4.0 是 5.6。報導寫沒有發現實際攻擊。
- 用在哪裡：有工程師在用 Docker Sandboxes 跑 coding agent 的團隊，升到 0.55.0。報導列的緩解做法：檢查 `~/.config/sbx/credentials.yaml`（Windows 是 `%APPDATA%\sbx\credentials.yaml`）裡存了哪些憑證；把 kit 釘在特定 commit，不跟著更新走；用 `--sandbox` 讓 secret 只給單一 sandbox；懷疑外洩就輪替 key。更廣的用途是審視任何「agent 擴充套件」機制時多問一句：核准的內容和實際執行的內容之間，有沒有每次都比對。和我們的產品線沒有直接關係，IBM Bob 的擴充機制是不是有同類設計，今天沒有查。
- 原文：Docker Sandboxes Flaw Lets Malicious AI Agent Kits Steal API Keys（The Hacker News，2026-12-01） https://thehackernews.com/2026/12/docker-sandboxes-flaw-lets-malicious-ai.html 。讀了報導全文；Endor Labs 的原始分析與 Docker 的公告沒有打開，機制描述出自報導的轉述。

### 用過期網域接管 Hugging Face 帳號：語音模型 Kokoro 的作者信箱網域沒有續約，研究人員重新註冊後重設密碼，87 秒改好權重

- 類別：新攻擊手法與防禦技術
- 這是什麼：iThome 2026-12-02 報導，研究人員 Alon Hertz 示範接管 Hugging Face 上熱門開源語音模型 Kokoro 的發布帳號。模型 repo 的 DONATE.md 裡列了作者的網域 hexgrad.com，而這個網域當時沒有人註冊。
- 原理：帳號的密碼重設信會寄到註冊信箱；信箱所在的網域一旦過期，任何人都可以重新註冊它、架起收信，再對平台按「忘記密碼」，就拿到帳號。這不需要任何軟體漏洞。研究人員接著示範竄改模型：在一張遊戲用 GPU 上花 87 秒改了權重，讓模型把「Cake」唸成「omelette」，表示拿到帳號的人可以發布外觀相同、行為被動過手腳的模型。報導寫研究人員沒有把改過的權重上傳，並已通報 Hugging Face。
- 用在哪裡：這是軟體供應鏈的老問題（npm、PyPI 都發生過維護者網域過期被接管）換到模型上。客戶從 Hugging Face 拉模型進內部環境時，可以要求兩件事：固定到特定 commit 的雜湊而不是抓最新版；進離線環境前留下檔案雜湊，之後比對。對我們的產品線：Black Duck SCA 這類工具掃的是程式套件與授權，模型權重有沒有被動過不在一般 SCA 的範圍，跟客戶談 AI 供應鏈時要講清楚這個界線；這是我們的說明，報導沒有談 SCA。
- 原文：iThome 的報導（2026-12-02） https://www.ithome.com.tw/news/180969 。只讀了 iThome 的報導，研究人員的原文沒有打開。

### Astral 發布 Python 型別檢查器 ty 1.0：用 Rust 寫，OpenAI 的中位數快 24 倍，conformance 誤報 14 個（mypy 190 個）

- 類別：新工具與開源專案
- 這是什麼：iThome 2026-12-02 報導，Astral（做 Ruff 與 uv 的公司）發布 ty 1.0。ty 是用 Rust 寫的 Python 型別檢查器，和 mypy、Pyright 是同一類工具。
- 原理：型別檢查器在不執行程式的情況下，依型別標註找出不一致的地方；大型程式庫上檢查一次要幾分鐘，所以速度決定它能不能放進編輯器與每次 commit 的流程。報導列的數字：OpenAI 採用後，檢查時間的中位數快 24 倍，記憶體用量峰值少 73%；在 18 個專案上的幾何平均，ty 是 Pyrefly 的 1.46 倍、Zuban 的 3.56 倍（M3 Max 上量的）；Python 型別規格的 conformance 測試裡，ty 的 false positive 14 個、false negative 13 個，mypy 是 190 個與 109 個。1.0 加了 baseline 功能：把現有的錯誤記成基準，CI 只擋新增的錯誤，舊專案可以先導入再慢慢清。內建支援 Pydantic、Django、pytest、attrs。
- 用在哪裡：有 Python 程式庫的團隊可以拿來當 CI 的一關，baseline 讓舊專案不必先清完所有錯誤。要分清楚它和我們代理的 Coverity 做的事不同：ty 檢查型別一致性，Coverity 做的是安全缺陷與品質缺陷的靜態分析，兩者不互相取代。數字出自 Astral 與 OpenAI 的說法，由 iThome 轉述，我們沒有實測。
- 原文：iThome 的報導（2026-12-02） https://www.ithome.com.tw/news/180948 。只讀了 iThome 的報導，Astral 的發布文章沒有打開。
