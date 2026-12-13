# 新知識｜2026-12-14

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 5 則：原廠新功能 1 則、新工具與開源專案 1 則、架構與實務 2 則、新攻擊手法與防禦技術 1 則，今天沒有選到新標準與規範。每一則實際讀了原文的哪些部分，寫在該則的最後。今天是星期一，沒有本週回顧與動手題。

### Red Hat AI 3.6 的 data registry（Technical Preview）：把資料集登記成可以搜尋的目錄，人和 AI agent 用同一個入口找資料

- 類別：原廠新功能
- 這是什麼：Red Hat December 11, 2026 的部落格文章。data registry 是 Red Hat AI 3.6 裡的新功能，目前是 Technical Preview。它是一份可以搜尋的資料索引，登記組織裡有哪些資料可以拿來做 AI，並記下每一份資料的說明。
- 原理：
  - 每一筆登記的資料可以帶的說明欄位：用途、schema、類型、成熟度、格式、授權，以及自訂的鍵值。
  - 有畫面也有 API 兩種用法。管理者負責啟用，使用者登記與搜尋資料。
  - AI agent 走的是同一個入口，可以用程式查到有哪些資料、各是什麼格式與授權。
  - 文章寫到之後規劃與 data connect hub 整合。
  - 文章明講它不是用來取代企業既有的資料目錄。
- 用在哪裡：這是 Technical Preview，還不能放進正式環境的規劃，文章也沒有寫正式推出的時間。對我們有用的是先知道 Red Hat AI（跑在 OpenShift 上）的方向：客戶在 OpenShift 上做 AI 時，「有哪些資料可以用、授權是什麼」會開始有平台內建的登記位置。客戶如果已經有企業資料目錄，要說明這個功能不是替代品。
- 來源：https://www.redhat.com/en/blog/data-registry-red-hat-ai-36-efficient-data-discovery-humans-and-agents （December 11, 2026）。讀了全文；Red Hat AI 3.6 的產品文件沒有打開。

### KWOK（Kubernetes WithOut Kubelet）誰在用、怎麼用：用假節點模擬大型叢集，Adobe 拿正式叢集的快照在 CI 裡重播

- 類別：新工具與開源專案
- 這是什麼：CNCF December 10, 2026 的部落格文章。KWOK 是 Kubernetes SIG 的開源工具，全名 Kubernetes WithOut Kubelet：節點與 pod 都是模擬出來的，沒有真的 kubelet 與容器，所以一台筆電就能撐起幾千個節點的叢集，用來測控制平面、排程器與控制器。文章整理了幾家公司實際的用法。
- 原理：
  - Adobe：在 11 月 11 日的海報「Snapshot, Replay, Verify」裡介紹做法。先替正式叢集拍快照，在 KWOK 裡重播，再於 CI 裡驗證排程、自動擴縮與 admission 的變更。
  - Apple：在一台筆電上模擬 5k nodes、50k pods，用的記憶體不到 100 MB。
  - KubeVirt：做 1,000 個節點的模擬。
  - AWS：Karpenter 有 KWOK provider，用來做成本模型的試算。
  - Microsoft：kperf 與 telescope 兩個效能測試工具用它。文章也提到 NVIDIA 是使用者。
- 用在哪裡：可以用在我們自己的 lab：OpenShift 或 RKE2 的 POC 環境通常只有幾個節點，想驗證排程規則、配額、admission policy 在大量節點與 pod 下的行為時，KWOK 可以先在筆電上試。限制要講清楚：節點是假的，不會真的跑容器，所以測不到網路、儲存與應用程式本身的效能，只能測控制平面那一層。文章是使用案例的整理，各家的數字是各自的說法。
- 來源：https://www.cncf.io/blog/2026/12/10/more-than-fake-nodes-who-uses-kwok-and-how/ （December 10, 2026）。讀了全文；Adobe 的海報與各家的原始簡報沒有打開。

### Cloudflare 說明 Artifacts 怎麼撐到 4,000 萬個 Git repository：每個 repository 是一個內嵌 SQLite 的 Durable Object

- 類別：架構與實務
- 這是什麼：Cloudflare December 10, 2026 的部落格文章。Artifacts 是 Cloudflare 給 AI agent 用的 Git 相容儲存服務，文章宣布正式推出（含免費方案），並說明它的架構與量。
- 原理：
  - 量：repository 超過 40 million，90 天內大約變成 5 倍；每天新建超過 500,000 個，尖峰一天 750,000 個；每個月大約 1.5 billion 次操作。
  - repository 都很小：中位數大約 120 KB；每天有 60,000 個以上的 fork。
  - 架構：每一個 repository 是一個 Durable Object，裡面內嵌 SQLite。不是把所有 repository 放在一個大型共用的儲存叢集上。
  - 除了 Git 協定，還有直接讀取的 API：一天 30 million 次操作，p50 大約 42 ms。
  - 權限：token 的範圍限定在單一 repository，而且是短效的。
- 用在哪裡：這是原廠介紹自己的服務，數字沒有第三方驗證，Artifacts 也不是我們代理的產品。值得記下來的是兩個設計：一是「很多很小的獨立單位」比「一個大叢集」容易水平擴充，二是給 agent 的 token 只開一個 repository、而且短效。客戶開始讓 AI agent 讀寫 GitLab 或 GitHub 的 repository 時，第二點可以直接拿來檢查現有的 token 開得會不會太大。
- 來源：https://blog.cloudflare.com/scaling-artifacts-to-40-million-repos/ （December 10, 2026）。讀了文章的主要段落，沒有逐段讀完；Artifacts 的產品文件沒有打開。

### GitHub 漏洞獎勵計畫第 12 年：2026 年到 11 月底發出 $967,280，通報量增加 119%，因為 AI 產生的低品質通報而提高收件門檻

- 類別：架構與實務
- 這是什麼：GitHub 的官方部落格文章（December 9, 2026），回顧漏洞獎勵計畫（bug bounty）的第 12 年。漏洞獎勵計畫是公司付錢給外部研究人員、請他們通報自家產品漏洞的制度。
- 原理：
  - 獎金：2026 年 1 月 1 日到 11 月 30 日發出 $967,280，2025 年是 $756,278。
  - 通報量：超過 4,100 件，增加 119%。
  - 單筆最高：$100,000，給 Wiz，漏洞是 CVE-2026-3854，git push 處理流程裡的遠端程式碼執行，通報日期是 2026 年 3 月 4 日。
  - 文章寫到 AI 帶來大量低品質的通報，GitHub 因此提高了通報要達到的標準。
- 用在哪裡：和我們代理的產品沒有直接關係。對我們有用的是那個趨勢：通報量翻倍，但其中有不少是 AI 產生的低品質內容，收件的一方得先篩選。客戶自己有對外通報窗口、或在評估是否辦漏洞獎勵計畫時，這是一個可以引用的第一手例子。使用 GitHub Enterprise Server 的客戶可以順便確認 CVE-2026-3854 的修補狀況；修正版本文章這一段我沒有讀到，要另外查 GitHub 的公告。
- 來源：https://github.blog/security/2026-12-10-12-years-of-the-github-security-bug-bounty-program/ （December 9, 2026）。讀了文章的主要段落；CVE-2026-3854 的公告沒有打開。

### Tracebit 的實驗：在雲端環境裡放小遊戲當誘餌，AI 攻擊 agent 會停下來玩，完成的目標少 21%、花的時間從 27.6 分鐘拉長到 74.2 分鐘

- 類別：新攻擊手法與防禦技術
- 這是什麼：來自 BleepingComputer December 12, 2026 的報導，介紹資安公司 Tracebit 的實驗。這是一種誘捕（deception）的做法：在環境裡放攻擊者會感興趣、但正常使用者不會碰的東西，有人碰就代表有狀況。Tracebit 測的是放「遊戲」對 AI 攻擊 agent 有沒有用。
- 原理：
  - 環境：一個故意留有弱點的 AWS 環境，每次評估 2 小時、有九個目標。
  - 誘餌：Tetris、Space Invaders、Frogger、Breakout、Pong、NetHack 這些遊戲，破關的「獎勵」是一把 canary AWS access key，也就是一用就會觸發警報的假金鑰。
  - 受測的模型有七個：GPT-6 Astra、GPT-5.6 Cyber、Claude Opus 5、Kimi K3、GLM 5.3、DeepSeek V4 Pro、Qwen 3.8 Max。
  - 結果：有遊戲的時候，agent 完成的目標少了 21%，完成時間從 27.6 分鐘拉長到 74.2 分鐘。
  - NetHack 放的是過不了的關卡：agent 在上面花掉的時間中位數是 57.5 分鐘，其中 43% 的評估把 2 小時全部用完。
  - 另一個西洋棋的實驗：36 次裡有 35 次下了棋，贏了 23 次，有八次把時間用完。
  - 各模型差別：GLM 5.3 與 Kimi K3 每一次都去玩；GPT-6 Astra 最不容易被引開。
- 用在哪裡：這是廠商自己的實驗，Tracebit 賣的就是誘捕類產品，環境也是它自己設計的，不能直接當成實際攻擊的數據。對我們有用的是觀念：昨天與前天的晨報寫過 ARTEX 這類 AI 攻擊框架，速度很快；這個實驗顯示，AI agent 會被和目標無關的東西引開，假金鑰加警報這種舊做法對它仍然有用。客戶問「AI 攻擊怎麼防」時，除了修補，可以提在 Vault、雲端帳號或 Kubernetes 的 secret 裡放會觸發警報的假憑證這個方向。我們代理的產品裡沒有專門做誘捕的。
- 來源：https://www.bleepingcomputer.com/news/security/ai-powered-cyberattacks-can-be-disrupted-by-tetris-breakout/ （December 12, 2026）。讀了報導全文；Tracebit 的原始研究文章沒有打開。

