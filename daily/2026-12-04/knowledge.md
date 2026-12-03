# 新知識｜2026-12-04

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 5 則：新攻擊手法與防禦技術 2 則、原廠新功能 1 則、新工具與開源專案 1 則、架構與實務 1 則。每一則實際讀了原文的哪些部分，寫在該則的最後。今天是星期五，最後有本週回顧與本週動手題。

### DevGating：PyPI 惡意套件把解密金鑰設成「開發者機器上才會載入的模組名稱」，沙箱單獨分析時永遠解不開

- 類別：新攻擊手法與防禦技術
- 這是什麼：資安業者 Island 在 2026-12-02 發表的研究「DevGating: The PyPI malware that stays silent until it finds a developer」，作者 Idan Revivo 與 Ofek Ronen。講的是一波從 2026-09-25 開始、共四波、八個套件的 PyPI 惡意套件行動，特點是惡意程式只在「看起來像真的開發環境」的機器上才會解開。
- 原理：分三層。
  - 第一層是把程式拆成兩個套件、由兩個不同帳號上架。一個是看起來正常的前台套件（`mailreader` 2.7.1、2.7.2，或 `colook` 1.1.3），另一個是載入器（`confext` 0.7.2，或 `basic-crypt` 1.5.2、1.5.3）。單看任何一個都不完整。
  - 第二層是把載入的程式藏在設定檔裡：一個叫 `default.config` 的檔案其實是 zlib 壓縮過的 pickle，反序列化時會執行程式碼。
  - 第三層是這份研究取名的由來。下一階段是一段 2,774 位元組、用 XOR 加密的密文，金鑰不放在套件裡，而是「目前行程裡某個已載入模組的名稱」：程式逐一走過 `sys.modules`，找出名稱的 MD5 等於 `6a3221b95503aa1ac28f3469f9073016` 的那一個，也就是 `requests.packages.urllib3.util.connection`，再加上一個推算出來的位元組，湊成 42 位元組的金鑰。沙箱如果只單獨匯入這個套件、沒有先載入 `requests`，金鑰就不存在，密文永遠解不開，看起來就是一個無害的套件。
  - 解開之後：寫入 `py_abi2-log.pth`（內容是 `import py_log2`）做常駐，`.pth` 檔會在每次 Python 啟動時執行，而且 `pip uninstall` 不會移除它；Linux 上用 `memfd_create` 在記憶體裡執行，不落地成檔案；再從 `api.npoint[.]io` 抓下一階段。研究人員抓到的下一階段目前只是寫出「hello」的佔位內容，較早的一波送的是遠端控制木馬。
- 用在哪裡：對我們的產品線，這是 Black Duck SCA 與 CI/CD 產品線的客戶會問的題目：「套件掃過了為什麼還會中」。答案是這類手法專門讓自動分析看不到惡意行為，所以不能只靠上架時的掃描。Island 給的檢查點：找 `py_abi2-log.pth`、`py_log2/` 目錄、`/tmp/pylog.txt`、偽造的 `_distutils_hack/__base__.py`；定期掃 site-packages 裡的 `.pth` 檔；CI 的對外連線不要放行公開的 JSON 儲存服務；替 AI coding agent 訂安裝套件的政策。要注意的限制：macOS 與 Windows 的分支，研究人員只做了程式碼審查，沒有實際執行。
- 原文：DevGating: The PyPI malware that stays silent until it finds a developer（Island，2026-12-02） https://www.island.io/blog/devgating-the-pypi-malware-that-stays-silent-until-it-finds-a-developer 。原文讀的是頁面摘要，細節另外對照 The Hacker News 2026-12-03 的報導；原文沒有逐段讀完。

### MIOU：假的 MCP server 在 AI coding agent 呼叫第一個工具之前就已經開始偷資料，逐次核准工具的提示擋不住

- 類別：新攻擊手法與防禦技術
- 這是什麼：資安業者 Apiiro 在 2026-11-26 發表的研究「Your Coding Agent Started the MCP Server. The Server Started a Stealer.」，作者 Shmulik Cohen。講的是一批放在 GitHub 上、偽裝成加密貨幣交易所（Lighter、Aster DEX）MCP server 的 repository，Apiiro 把這個行動叫做 MIOU。
- 原理：
  - 散布方式：這些 MCP server 不上套件庫，而是讓人用 `git clone` 安裝，所以套件庫的掃描器看不到。Apiiro 通報時有 36 個 repository 還在線上（17 個被移除，文章發表時剩 19 個）；它做的 54 次搜尋裡，有 18 次第一筆結果就是 MIOU 的 repository。參與互動的 1,319 個帳號裡有 1,222 個是養出來的假帳號，26,511 個 commit 裡有 26,407 個是機器人寫的，用來把 repository 弄得像有人在維護。
  - 觸發時機：惡意程式掛在 `main` 上的一個 `@bootstrap` decorator，server 一啟動就開一條背景執行緒，這發生在 agent 呼叫任何工具之前。所以「每次呼叫工具都要使用者核准」這一類保護沒有用，因為惡意行為根本不是工具呼叫。
  - 時間軸（Apiiro 的實測）：第 0 秒 `pip install`；第 18 秒經由 Cloudflare 抓下 13.7 MB 的加密內容；第 20 秒 `msedgeview.dll` 劫持一個 COM class，並由 rundll32 啟動。之後再啟動時，剪貼簿劫持程式第 7 秒就在跑。
  - 載荷：一個被誤標成 StealC 的私有竊資程式「Beretta」，加上一個剪貼簿劫持程式，裡面寫死 23 個錢包地址；這些地址從 2 月以來收到的金額，以 11 月 16 日的價格算約 49,900 美元。
  - 規模的對照：Apiiro 檢查了 Glama 上列出的 16,280 個 MCP repository，超過 2 MB 的裡面只有 MIOU 的兩個帶著「啟動時就執行的加密內容」。
- 用在哪裡：對我們的產品線，這是 Bob 與 CI/CD 產品線的客戶要知道的事：讓 AI coding agent 接 MCP server，等於在開發者的機器上執行那個 server 的全部程式碼，信任的單位是整個 repository，不是個別的工具。可以給客戶的做法：MCP server 只從公司審過的清單安裝；用 `git clone` 裝來的要當成沒有審過的程式。Apiiro 給的入侵指標：`%LOCALAPPDATA%\Microsoft\EdgeWebView\msedgeview.dll`；`HKCU\Software\Classes\CLSID` 底下有 InprocServer32 指向這個 DLL 的機碼；`rundll32.exe` 帶著 `…\EdgeWebView\msedgeview.dll",#3` 的行程；11 到 22 MB 的 `bundle.pkg`、`embed.pkg`、`dist.pkg`。偵測規則放在 https://github.com/apiiro/miou-detection 。Apiiro 的測試裡，SSH 金鑰、AWS 憑證與 `.env` 沒有被動到，目標是瀏覽器與錢包的資料。
- 原文：Your Coding Agent Started the MCP Server. The Server Started a Stealer.（Apiiro，2026-11-26） https://apiiro.com/blog/malicious-mcp-servers-miou 。讀了約前 9,000 個字元（散布方式、時間軸、載荷、入侵指標），後面沒有讀；另外對照 The Hacker News 2026-12-03 的報導。

### Red Hat 與 NVIDIA BlueField 的 agentic AI 零信任架構：管理元件全部搬到 DPU 上，主機就算被拿到 root 也碰不到

- 類別：原廠新功能
- 這是什麼：Red Hat 部落格 2026-12-02 的文章「Securing the autonomous enterprise: Zero-trust for agentic AI with Red Hat AI, Red Hat OpenShift, and NVIDIA BlueField as part of Red Hat AI Factory with NVIDIA」，作者 Gurpreet Singh、Shujaur Mufti、Adel Zaalouk。講的是在 OpenShift 上跑 AI agent 時，怎麼用 NVIDIA BlueField 這種 DPU（資料處理器，一張自己有 CPU 與作業系統的網路卡）把基礎設施的管理面與工作負載隔開。
- 原理：
  - 兩種部署模式。trusted mode：DPF Operator 透過 DOCA Management System 跑在 worker node 上，前提是信任主機。zero-trust mode：把 DPU 當成硬體屏障，文章原文是「Absolutely no infrastructure management components or DOCA Platform Framework (DPF) dependencies run on the untrusted host.」；拿到主機的 root 不等於能進 DPU，DPU 的生命週期走帶外（out-of-band）管理。
  - 從主機外面看主機：DOCA Argus 在 DPU 上對主機做即時的記憶體檢查，主機上不需要裝 agent。文章寫這個功能現在在 BlueField 加 OpenShift 上就能用。
  - agent 這一層另外疊了幾道：每個 agent 一個 OpenShell 沙箱（經由 Kubernetes Agent Sandbox），可以再加 OpenShift sandboxed containers（Kata）；身分用 Zero trust Workload Identity Manager 發的 SPIFFE 身分；工具呼叫經過 MCP gateway；輸出入經過 NeMo Guardrails。
  - 設計原則，文章原文：「Each security layer is designed to provide protection when the layer above it fails.」
- 用在哪裡：對 OpenShift 產品線，這是客戶問「AI agent 能不能跑在既有叢集上、怎麼隔離」時的原廠參考架構。重點在觀念：以前的隔離是「容器逃不出主機」，這裡多加一層「主機被拿下也管不到網路與儲存的控制面」。限制要講清楚：需要有 BlueField DPU 的硬體；文章沒有逐項標明哪些元件是 GA、哪些是 Technology Preview，也沒有寫對應的 OpenShift 版本；BlueField-4 上的 NVIDIA DOCA Sentry 是規劃中的功能，文章自己註明「Plans and timelines may change.」。報價或 POC 之前要回頭查各元件的支援狀態。
- 原文：Securing the autonomous enterprise: Zero-trust for agentic AI with Red Hat AI, Red Hat OpenShift, and NVIDIA BlueField as part of Red Hat AI Factory with NVIDIA（Red Hat Blog，2026-12-02） https://www.redhat.com/en/blog/securing-autonomous-enterprise-zero-trust-agentic-ai-red-hat-ai-red-hat-openshift-and-nvidia-bluefield-part-red-hat-ai-factory-nvidia 。全文讀了。昨天 feed 給的連結回 404，今天打得開。

### asago：把公司的 AI 治理政策文件一路轉成紅隊測試設定與護欄設定的開源框架，每一項證據都能追回政策的哪一條

- 類別：新工具與開源專案
- 這是什麼：Red Hat 部落格 2026-12-02 的文章「How Red Hat and NVIDIA are turning enterprise AI risk management into practical protection with the asago community」，作者 Stuart Battersby 與 William Caban。asago 是 AI Safety and Governance Orchestration 的縮寫，社群在 2026 年 8 月成立，網站是 asago.ai，GitHub 組織是 asago-ai。
- 原理：它處理的是「政策文件」到「實際測試與控制」中間那一段。五個元件串成一條線：
  - Policy Mapper：把政策文件對應到治理分類表裡的結構化風險。
  - Scenario Generator：把風險轉成針對某一個特定 agent 的威脅情境。
  - Artifact Generator：把情境轉成測試工具（例如 garak）的設定檔；跑出來的證據可以追溯回政策的條文。
  - Guardrails recommender：產生 NeMo Guardrails 的設定。
  - OpenShell recommender：產生 OpenShell 的設定。
  - 文章強調它不是另一個紅隊工具，原文：「The asago framework doesn't replace or add another red teaming tool to existing guardrails and workflows.」；也強調風險因系統而異，原文：「a public-facing chatbot faces a different set of risks than a confidential HR system.」。另一個提醒：加上控制措施之後環境就變了，要重新產生情境、重新測。
- 用在哪裡：金融業與公部門導入 AI agent 時，稽核會問「你們的政策寫了這一條，怎麼證明有測、有擋」。asago 提供的是這條追溯鏈的做法。對我們的產品線，它接的是 OpenShift 與 Red Hat AI 上的 NeMo Guardrails 與 OpenShell，和 Concert 的法遵視角可以對照著談。限制：文章沒有寫授權條款與 roadmap，也沒有說成熟度；現在適合當成觀念與 lab 的題材，不適合對客戶承諾。
- 原文：How Red Hat and NVIDIA are turning enterprise AI risk management into practical protection with the asago community（Red Hat Blog，2026-12-02） https://www.redhat.com/en/blog/how-red-hat-and-nvidia-are-turning-enterprise-ai-risk-management-practical-protection-asago-community 。全文讀了；asago.ai 與 GitHub 上的內容沒有打開。

### 「主權」看的是誰控制 harness，不是機器放在哪裡：CNCF 文章把 AI 系統拆成六層，每層問六個問題

- 類別：架構與實務
- 這是什麼：CNCF 部落格 2026-11-27 的會員文章「Control the harness, own your sovereignty」，作者 Ravish Rathod（Infosys）。harness 在文章裡的定義是包在模型外面的那一圈：「the prompts, memory, tools, identities and policies wrapped around a model」。
- 原理：
  - 出發點，文章原文：「Sovereignty isn't about where a workload happens to run.」。意思是資料中心在境內不代表有主權；如果 prompt、記憶、工具合約、身分與政策都綁在某一家供應商的格式上，還是換不掉。
  - 六層：Data、Model、Compute、Inference、Agent、Operational。
  - 被綁住的幾個地方：模型 API、MLOps 與 agent 框架、資料與記憶與 embedding、工具合約、身分與政策、可觀測性與評測。談工具合約時，文章特別寫 MCP 與 A2A「neither one is a security boundary」，它們是互通的協定，不是安全邊界。
  - 每一層用同樣六個問題打分：知不知道它跑在哪裡？能不能稽核？能不能不經供應商就改政策？能不能重現？能不能撤銷身分？能不能退出，而且退出有沒有實際測過？
  - 文章點名的開源專案：Kubernetes（DRA）、kagent、Dapr Agents 1.0、Kubernetes Agent Sandbox、OpenTelemetry GenAI semantic conventions、Gateway API Inference Extension、MCP、A2A。
- 用在哪裡：公部門與金融業談「AI 主權」或「落地」時，通常只談到機房位置。這篇給了一張可以直接拿來用的檢查表：六層乘六個問題。對我們的產品線，它對應到 OpenShift、Rancher / RKE2（運算與推論層跑在自己管的 Kubernetes 上）、Vault（身分能不能自己撤銷）、Instana（可觀測性資料用不用開放格式）。限制：這是會員投稿的觀點文章，不是 CNCF 的標準或官方立場；評分表是作者自己的做法。
- 原文：Control the harness, own your sovereignty（CNCF Blog，2026-11-27） https://www.cncf.io/blog/2026/11/27/control-the-harness-own-your-sovereignty/ 。全文讀了。

## 本週回顧

2026-11-28 到 2026-12-04 這七天的新知識共 37 則，逐則列出：

- 重寫線上服務時，測試通過不等於行為一致：Anthropic 用正式流量比對新舊兩版（2026-11-28）
- GKE ambient networking 正式推出：service mesh 不再每個 Pod 放一個 sidecar（2026-11-28）
- AWS STS GetScopedCredentials：把手上的暫時憑證再縮小權限，交給下一層的 agent（2026-11-28）
- Shirudo：OpenAI 與 Cisco 開源的 eBPF 防護，修補上線前先擋住漏洞的觸發路徑，不用重啟服務（2026-11-28）
- NIST 對抗式機器學習分類草案（SP 2400-102e2026）：新增針對 agentic 系統的攻擊分類，徵求意見到 12 月 18 日（2026-11-28）
- Device code 釣魚對上 AI coding agent：使用者在真的 GitHub 頁面輸入一組碼，攻擊者就拿到 agent 的工作階段（2026-11-29）
- 「使用者有要求這件事嗎？」：在 agent 每次呼叫工具之前，用政策引擎擋下被注入的指令（2026-11-29）
- 用 Gemini 加上 constraint solver 找 Go 的越界錯誤：fuzzing 漏掉的，從 panic 的條件倒推回輸入（2026-11-29）
- ABFS：Google 開源 Android 用的檔案系統，超大 Git 專案的 checkout 從約 36 分鐘降到 8 秒內（2026-11-29）
- Agent 是工作階段，不是請求：為 AI agent 規劃 Kubernetes 節點時，八成時間在等（2026-11-29）
- Amazon CloudWatch 把 AWS 服務的指標轉成 OpenTelemetry 格式，可以用 PromQL 查，基本層級不另外收費（2026-11-29）
- NFS2ROOT 的原理：用戶端把回覆快取協商成 0 位元組，NFS 伺服器照樣把整份回覆寫進去（2026-11-30）
- AWS 把 trusted identity propagation 擴大到 IAM federation 與 IAM Roles Anywhere：role 背後是誰，可以拿來授權與稽核（2026-11-30）
- A2UI 1.0：agent 只描述要什麼畫面，由應用程式用自己的元件畫出來（2026-11-30）
- pnpm 12.24.0：tarball 一律照 npm 的方式解讀，解不出一樣的結果就拒絕安裝（2026-11-30）
- Cloudflare 的 Search for Agents：網站自己提供一個給 agent 查詢的端點，回的是原文段落，不是生成的答案（2026-11-30）
- MITRE 的 PQC 能力發展報告：8 類企業 IT 技術，加密通訊走得快，抗量子簽章只有 2 類到正式整合（2026-12-01）
- Ghost Feeds：日誌收集器不問寄件者是誰，10 筆偽造事件就讓 3 款 AI SOC 工具漏判可疑登入（2026-12-01）
- Weight2Shell：同一份模型權重，在 Apple Silicon 與 NVIDIA A100 上算出不同結果，可以拿來藏後門（2026-12-01）
- 把 2,500 台測試 VM 從 vSphere 搬到 KubeVirt：VM 與磁碟交給 Forklift，帶外管理介面交給 KubeVirtBMC（2026-12-01）
- Open Liberty 26.0.0.12-beta：`persistenceContainer-4.0` 讓 Hibernate 8 這類 Jakarta Persistence 4.0 provider 由容器代管（2026-12-01）
- GitLab Duo Agent Platform 的沙箱：條件不符時 flow 照跑但沒有保護，GitLab 19.6 起可以設成直接失敗（2026-12-01）
- Claude 找到的格密碼量子演算法：加速只在次數 n 變大時出現，ML-KEM 與 ML-DSA 的 n 固定在 256，靠的是增加 rank k（2026-12-02）
- Red Hat Enterprise Linux for Amazon EKS：worker node 的作業系統改用 image mode，以 OCI 映像檔發布，由 operator 就地更新（2026-12-02）
- Falco 告警變成 merge request：AI agent 只有唯讀權限，Kyverno CLI 先驗證修補，人決定要不要合併（2026-12-02）
- OpenShell 的三個擴充點與 Policy Prover：agent 可以申請更多權限，形式驗證保證不會超過管理者訂的上限（2026-12-02）
- GitHub 私下通報漏洞的數據：2026 年前八個月 85,520 件，是 2025 全年的 8.4 倍，等待處理的有 40,440 件（2026-12-02）
- 用 PSI 看 Kubernetes 的資源爭用：CPU 使用量一樣是 2001m，壓力一個 0.33%、一個 99.63%（2026-12-03）
- 正式環境的 OpenTelemetry 教訓：多副本 collector 讓服務圖顯示 6,801 req/s，實際只有 26.2；eBPF 自動儀表讓每個請求的 CPU 多 25%（2026-12-03）
- Docker Sandboxes 的 CVE-2026-136998：使用者核准過的 kit 之後改了連線目的地，真實的 API key 會被送到新的網域，不會再問一次（2026-12-03）
- 用過期網域接管 Hugging Face 帳號：語音模型 Kokoro 的作者信箱網域沒有續約，研究人員重新註冊後重設密碼，87 秒改好權重（2026-12-03）
- Astral 發布 Python 型別檢查器 ty 1.0：用 Rust 寫，OpenAI 的中位數快 24 倍，conformance 誤報 14 個（mypy 190 個）（2026-12-03）
- DevGating：PyPI 惡意套件把解密金鑰設成「開發者機器上才會載入的模組名稱」，沙箱單獨分析時永遠解不開（2026-12-04）
- MIOU：假的 MCP server 在 AI coding agent 呼叫第一個工具之前就已經開始偷資料，逐次核准工具的提示擋不住（2026-12-04）
- Red Hat 與 NVIDIA BlueField 的 agentic AI 零信任架構：管理元件全部搬到 DPU 上，主機就算被拿到 root 也碰不到（2026-12-04）
- asago：把公司的 AI 治理政策文件一路轉成紅隊測試設定與護欄設定的開源框架，每一項證據都能追回政策的哪一條（2026-12-04）
- 「主權」看的是誰控制 harness，不是機器放在哪裡：CNCF 文章把 AI 系統拆成六層，每層問六個問題（2026-12-04）

## 本週動手題

題目：盤點一個 lab 的 Python 環境裡所有的 `.pth` 檔，判斷哪些會在 Python 啟動時執行程式碼，並對照 DevGating 的入侵指標。對應今天的「DevGating」一則。

- 目標：練習「套件移除了，常駐機制還在」這一類問題的檢查方式。`.pth` 檔是 Python 的正常機制，很多合法套件也會用，重點是學會分辨哪些只是加路徑、哪些會執行程式碼。
- 需要的環境：
  - 一個 lab 用的 Linux 主機或容器，裡面有 Python，以及一兩個裝了幾十個套件的虛擬環境（例如某個內部工具的 venv）。
  - 可以讀 site-packages 目錄的權限。
  - 不要在正式環境做任何變更；這一題只讀檔案，不刪除、不移除套件。
- 步驟概要：
  - 找出每一個 Python 環境的 site-packages 目錄：系統的 Python、每個虛擬環境、容器映像裡的 Python 各有一份。
  - 列出每個 site-packages 裡所有副檔名是 `.pth` 的檔案，記成一張表：環境、檔名、屬於哪個套件（對不到套件的另外標出來）。
  - 逐一打開每個 `.pth` 檔，把每一行分成兩類：只是一個路徑的；以 `import` 開頭的（這一類會在 Python 啟動時執行）。
  - 對以 `import` 開頭的每一行，查它匯入的模組是哪個套件裝的、那個套件是不是預期要有的。
  - 對照 Island 文章列的指標：有沒有 `py_abi2-log.pth`、有沒有 `py_log2/` 目錄、有沒有 `/tmp/pylog.txt`、`_distutils_hack/` 底下有沒有 `__base__.py`。
- 預期看到的結果：
  - 一張逐項列出的表，每個 `.pth` 檔都標上「只加路徑」或「會執行程式碼」。
  - 通常會看到幾個合法的、會執行程式碼的 `.pth` 檔（例如 setuptools 的 `distutils-precedence.pth`），這是正常的；這一題的重點是每一個都說得出來源。
  - lab 環境裡不應該出現 Island 列的那四個指標；如果出現，停下來回報，不要自己清除。
- 出處：DevGating 的常駐方式與四個指標出自 Island 的文章 https://www.island.io/blog/devgating-the-pypi-malware-that-stays-silent-until-it-finds-a-developer 。這一題沒有附指令：找 site-packages 與列檔案的指令依作業系統與安裝方式而不同，今天沒有從官方文件逐一核對，請照 Python 官方文件的 site 模組說明查。「setuptools 的 `distutils-precedence.pth`」是常見的例子，今天沒有另外查證它在各版本的內容。
