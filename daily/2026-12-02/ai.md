# 全世界 AI 新功能及重大事件｜2026-12-02

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 4 則。

### Anthropic 公開 Claude 找到的格密碼量子演算法：針對 ML-KEM 與 ML-DSA 依據的數學問題，審查小組與 Cloudflare 都說現行標準不受實際威脅

- 發生什麼事：Anthropic 在 2026-11-30 公開四篇格密碼的理論論文與 Lean 4 形式化證明（132 個主要敘述）；Anthropic 的 GitHub 說明寫，結果由內部研究用的 Claude 模型發現，形式化也由 AI 模型撰寫，並寫明演算法對 ML-KEM 與 ML-DSA 的參數組不實用。最受注意的一篇提出量子演算法，能在 quasi-polynomial 時間解某些 module lattice 問題，NIST 在 2024 年 8 月定案的 ML-KEM（FIPS 203）與 ML-DSA（FIPS 204）就建立在這一類問題上。由 21 名學界與業界密碼學者以個人身分組成的 Cryptography Incident Review Group（CIRG）同一天發表初步評估：部分成員在 11 月 16 日先拿到結果；套用到現行標準時，這個攻擊需要的運算量遠高於原本已知的最佳攻擊，規模是「galactic」，而且需要大規模量子運算；CIRG 預期攻擊近期會被改進，改進後能不能真的降低破解現行標準的成本是關鍵問題。Cloudflare 在 2026-12-01 發文說這是純理論研究，不影響已部署的密碼系統，並寫目前到 Cloudflare 的人類流量有 73% 已用後量子加密。The Hacker News 報導，Anthropic 自己說結果不改變現行系統的安全性、試過延伸成實際攻擊但做不到，不過對結構化格長期安全性的信心下降；同一篇也寫 7 月時 Claude 模型推導的攻擊曾從候選簽章方案 HAWK-256 的挑戰參數取回簽章金鑰，HAWK 團隊隔天撤回方案。
- 影響：現在不需要改做法：CIRG、Cloudflare 與（據報導）Anthropic 的建議都是繼續往後量子密碼遷移。和我們的 Quantum Safe Explorer、Guardium Cryptography Manager、Vault PKI 直接相關，客戶這幾天很可能會問「PQC 是不是被破解了」，答案是沒有；原理與規劃上的意義寫在今天的 [新知識](knowledge.md) 第一則。值得留意的是事件的形式：AI 模型產出密碼分析結果、先交給獨立小組審查再公開，CIRG 也預期會有後續改進，所以密碼盤點與可替換的設計會是持續的工作。Anthropic 的公告文章今天沒有找到網址，Anthropic 的說法來自 The Hacker News 與 iThome 的轉述以及 GitHub 上的說明文件；NIST 對這件事的回應沒有查到；LWN 的相關文章是訂閱內容，沒有讀到。
- 來源：https://cirg.org/statements/1/ ；https://github.com/anthropics/formal-math/tree/main/lattices ；https://blog.cloudflare.com/pq-is-still-safe/ ；https://thehackernews.com/2026/12/anthropics-ai-discovers-new-attack-on.html ；https://www.ithome.com.tw/news/180936 ；https://www.ithome.com.tw/news/180897

### AWS re:Invent：開放權重模型 Amazon Ergo 正式上線，AWS Greenlight 用自動推理管 agent，AWS Continuum 擴大到供應鏈、威脅與 agent

- 發生什麼事：AWS 在 2026-12-01 的兩篇官方文章整理了 re:Invent 的發表。模型與 agent 方面：Amazon Ergo 正式上線，是開放權重模型，主打軟體工程與 agent 流程，在 Amazon Bedrock 上每秒輸出超過 400 個 token，每百萬輸入 token 1 美元、輸出 3 美元，權重開放所以可以跑在自己的基礎設施上；AWS 寫在自家保留的評測上，Ergo 完成任務的速度是 Opus 5.5 的 3.5 倍、成本是十分之一。AWS Greenlight（預覽）把客戶的政策與程序轉成確定性的規則，用自動推理找出規則的缺口與衝突，並在 agent 外部強制執行。Amazon Bedrock Gateway（限量預覽）接 AWS IAM 或 Okta、Microsoft Entra ID，設定模型存取與使用者、群組的預算。AWS IAM for agents 給每個 agent 自己的身分。資安方面：AWS Continuum 的威脅建模功能正式上線；Continuum for software supply chain（預覽）在建置環境與 CI/CD 系統檢查套件安裝、擋下惡意套件；Continuum for threats 與 Continuum for agents 是限定預覽，後者以唯讀方式找出 AWS、Microsoft Azure、Google Cloud 上的 agent；AWS Assurance 正式上線，可盤點 600 多種 AWS 資源類型、持續蒐集證據並對應 15 個以上的內建法規框架；AWS WAF 新增 AI Security managed rule group。OpenAI 同一天宣布擴大與 AWS 的合作：符合資格的 AWS 客戶可以透過 Daybreak 使用 GPT-6 Cyber 等模型，並提供最高 2,500 萬美元的 AWS 額度，每個符合資格的客戶 5 萬美元，2027-03-31 到期。
- 影響：對用 AWS 的客戶，agent 的身分、預算、規則與稽核證據開始有平台內建的做法。和我們有交集的是兩處。一是 Continuum for software supply chain 在 CI/CD 擋惡意套件，以及 Continuum 把修補做成 pull request，這和 Black Duck SCA、Coverity 的使用情境重疊，客戶可能會拿來比較；它是 AWS 上的服務，文章沒有提到地端版本。二是 Ergo 的權重開放，在地端 GPU 或 OpenShift 上跑開放權重模型的客戶多一個選擇；授權條款與硬體需求來源沒有寫，效能數字都是 AWS 自己測的。AWS Assurance 支援哪些法規框架，今天讀到的部分沒有逐項列出。兩篇 AWS 文章各讀了前半到三分之二，運算基礎設施與威脅情報的部分沒有讀；OpenAI 那篇讀了大部分。
- 來源：https://aws.amazon.com/blogs/aws/aws-builds-for-more-ambitious-agents/ ；https://aws.amazon.com/blogs/aws/aws-is-making-a-higher-standard-of-security-possible/ ；https://openai.com/index/openai-aws-reinvent-2026

### OpenAI 與 Anthropic 同一天發文，主張限制前沿 AI 的進展速度：OpenAI 提兩項原則，Amodei 提五項立法建議

- 發生什麼事：OpenAI 在 2026-11-30 發表「People must remain in control of the future」，署名 Sam Altman、Greg Brockman 與 OpenAI。文章提出兩項原則：超級智慧相對於人的聰明程度應該有會隨時間調整的上限；跨過每一級能力門檻之前，要先證明有足夠的防護措施。OpenAI 寫，他們目前認為 perplexity 搭配其他評測，是訂共同能力門檻最可行的基礎，第一道門檻的通過條件應該著重在模型是否可以被監看。依 iThome 的報導，Anthropic 執行長 Dario Amodei 同一天發表「We Must Pace the Frontier, Part 2」，提出五項立法建議：強制評估模型訓練、內部部署與商業發布的風險；強制接受政府或其授權第三方的安全測試與稽核；引進有員工級存取權限的駐點評估人員；設 60 到 90 天的等待期，限制新模型用於後續模型的能力研發；訂能力與安全門檻，未達標的模型不得訓練或部署。同一篇報導寫，Anthropic 會試行 14 天的等待期，並把下一代模型的預訓練從今年 11 月延到明年 1 月，至少延後 6 週；9 月的第一次倡議曾被歐洲 AI 業者與中國方面批評是以安全為名鞏固既有優勢。
- 影響：這是政策主張，沒有新產品或新規定，對客戶現有的系統沒有直接影響，和我們的產品線沒有關聯。可以留意兩點：依報導，Anthropic 延後了下一代模型的預訓練；如果這些主張變成法規，模型發布前的第三方測試與等待期會影響各家模型上市的時間。OpenAI 的文章今天讀了前三分之二；Amodei 的文章沒有打開原文，內容全部來自 iThome 的轉述。11 月下旬的晨報寫過 OpenAI 首席科學家提議以 perplexity 訂共同的開發上限，這篇是以公司名義發表的立場。
- 來源：https://openai.com/index/people-must-remain-in-control-of-the-future ；https://www.ithome.com.tw/news/180915 ；Amodei 原文（沒有打開）：https://darioamodei.com/post/we-must-pace-the-frontier-part-2

### NVIDIA 發表 Model Risk Bench：與 Microsoft 訂出共同的模型風險分類，集合多家廠商的評測、後訓練與偵測工具

- 發生什麼事：NVIDIA 在 2026-12-01（GTC Washington, D.C. 期間）的文章宣布 Model Risk Bench，一組幫開發者與企業評估模型風險、並衡量緩解措施效果的工具集合。NVIDIA 與 Microsoft 訂了共同的風險分類與評測指引，涵蓋資安、資料保護、內容、人與 AI 互動、偏誤五個面向。Artificial Analysis 另外獨立採用其中一部分，做成 Artificial Analysis Safety Index 排行榜，比較開放權重與專有模型，初期著重資安與內容相關的危害，同時測有害請求與正當請求，用來確認加強防護後模型仍然好用。文章列出各家的貢獻，分三類：評測與基準（例如 Fleet AI 的評測涵蓋惡意工具呼叫、超出授權、過量產生 token 與沙箱逃逸；Scale AI 的 DistressBench 與 FORTRESS）；後訓練與驗證（例如 Straiker 提供 50 個 agent 環境與前後對照評測）；偵測與緩解（例如 Cisco 提供程式碼安全、工具呼叫偵測、個資保護、模型來源與內容安全的模型與工具）。
- 影響：在地端或 OpenShift 上自己跑開放權重模型的客戶，選模型時除了能力分數，開始有公開的風險評測可以對照，也可以拿這套分類當內部驗收項目的參考。和我們的產品線沒有直接關聯。今天讀到的部分沒有寫 Model Risk Bench 的下載位置、授權與版本；文章讀了前八成，偵測與緩解一節的後半沒有讀完，Artificial Analysis 的排行榜沒有打開。
- 來源：https://blogs.nvidia.com/blog/open-model-risk-management-framework/
