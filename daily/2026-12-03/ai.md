# 全世界 AI 新功能及重大事件｜2026-12-03

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 5 則。

### IBM Research 回應 Claude 找到的格密碼演算法：理論上是重要進展，對 ML-KEM 與 ML-DSA 沒有實際威脅，建議繼續導入 NIST PQC

- 發生什麼事：這是昨天（2026-12-02）晨報那一則的後續，新進展是 IBM 表態。IBM Research 在 2026-12-01 發表「What Anthropic's new research means for PQC」；IBM 是 ML-KEM 與 ML-DSA 的共同開發者。文章的判斷：這是重要的理論進展，但沒有實際威脅。理由有三個：即使能做 2 的 1000 次方個量子運算，仍然不足以攻破最低的安全等級；標準把 ring 的次數固定在 256，提高安全等級靠的是增加 module rank，而 rank 增加時攻擊成本仍是指數成長；這個結果沒有改進古典攻擊，也不適用非結構化的格。IBM 給的建議：繼續導入 NIST 的 PQC 標準，並選可行的最高安全等級；做好 crypto agility；評估 hybrid；持續關注後續研究，但不要過早改變做法。IBM 也表示支持再標準化數學基礎不同的演算法。
- 影響：和我們的 Quantum Safe Explorer、Guardium Cryptography Manager、Vault PKI 直接相關。客戶問「PQC 是不是被破解了」時，現在多了原廠（也是演算法共同開發者）的正式說法可以引用，而且和昨天 CIRG、Cloudflare 的判斷一致：不改變遷移方向。IBM 把 crypto agility 放進建議，正是 GCM 與 QSE 在談的事：先盤點用了哪些演算法、在哪裡用，之後才換得動。
- 來源：https://research.ibm.com/blog/anthropic-pqc-security

### Microsoft 揭露攻擊者用 AI 輔助框架 CyberStrikeAI 入侵 ISP 的 Linux 系統：下第一個指令後約 7 分鐘就查到用戶資料

- 發生什麼事：Microsoft Security Blog 在 2026-12-01 發表「Threat actors use AI-assisted framework to target Linux systems」。Microsoft 調查一起 ISP 的入侵事件，查到攻擊與一個 CyberStrikeAI 的控制台有關。時間軸：第一個指令之後約 7 分鐘，攻擊者已經在查用戶紀錄；13 分鐘內在三台同層的伺服器上放了 PHP web shell；對外連線失敗後，改在內部架中繼。Microsoft 另外找到 7 起入侵，用了相同的 task ID 命名方式。Microsoft 寫現有證據不足以認定攻擊是完全自主的。這個操作者後來把控制台換成改過的 ARTEX，Microsoft 稱為「Hounded」。
- 影響：和我們的產品線沒有直接關係。這則和下一則 CISA 的警告講的是同一類工具。對防守方的意思是時間：從進來到碰到資料只有幾分鐘，靠人看告警再處理來不及，偵測與隔離要能自動發生。客戶的 Linux 主機如果用 Instana、NeuVector 這類工具看執行期行為，這個案例可以當成演練題目：web shell 落地、橫向放到同層主機、內部中繼，各自有沒有告警。Microsoft 文章裡的偵測規則與 IOC 今天沒有讀到。
- 來源：https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/ 。只讀了文章前段；The Hacker News 在 2026-12-02 也有報導，只看了標題。

### CISA 警告 Agentic Offensive Frameworks 被用來攻擊美國政府機關與關鍵基礎設施，點名 ARTEX、Cairn、PentAGI、HexStrike、Cyber Strike AI

- 發生什麼事：來自 iThome 2026-12-02 的報導。美國 CISA 發布警告，指出攻擊者使用 Agentic Offensive Frameworks（用 AI agent 自動執行攻擊步驟的框架），目標包括聯邦文職機關，州、地方、部落與領地政府，以及關鍵基礎設施。點名的框架有 ARTEX、Cairn、PentAGI、HexStrike、Cyber Strike AI。CISA 提了三類行動：減少暴露面、修補、採用防釣魚的 MFA 與最小權限；強化日誌與偵測；備妥事件應變計畫。
- 影響：和我們的產品線沒有直接關係。CISA 建議的三類行動都是既有的基本功，沒有針對 AI 攻擊的新招，意思是這類框架打的仍是沒修補、暴露在外、權限過大的系統，只是更快、更便宜。昨天的晨報才寫過中華電信在重訊裡寫明遭 AI 攻擊，客戶問起時可以引用這份警告與上一則 Microsoft 的案例。
- 來源：https://www.ithome.com.tw/news/180946 。只讀了 iThome 的報導，CISA 的警告原文沒有打開。

### NVIDIA 預告 Nemotron 4：2027 年推出，Super 明年初先上，吞吐量最高 5 倍；Nemotron 3.5 Decision 12 月中釋出

- 發生什麼事：來自 iThome 2026-12-02 的報導。NVIDIA 在 2026-12-01 的 GTC Washington, D.C. 預告下一代開放模型 Nemotron 4，預定 2027 年推出：Super 版明年初先上，吞吐量最高 5 倍，之後是 Ultra 與 Lightning。NVIDIA 同時宣布一個由合作夥伴組成的聯盟；Nemotron 3.5 Decision 預定 12 月中釋出。模型以 NIM 的形式部署，報導提到可以部署到 Red Hat AI Factory with NVIDIA。
- 影響：對想在地端或 OpenShift 上自己跑開放模型的客戶，這是選型時要知道的時間表：現在評估 Nemotron 3.x 的，明年初會有新一代。和我們的交集是 OpenShift：NIM 跑在 OpenShift AI 上是 Red Hat 與 NVIDIA 的既有組合。「5 倍」是 NVIDIA 自己的說法，比較基準與測試條件，報導沒有寫。
- 來源：https://www.ithome.com.tw/news/180957 。只讀了 iThome 的報導，NVIDIA 的原文沒有打開。

### AWS re:Invent 第二天：Aurora PostgreSQL 的資料庫分支與 data groups 進預覽，DuckDB 將從 Athena 開始進到 AWS

- 發生什麼事：AWS 在 2026-12-02 發表「AWS helps agents do more with your data」，整理 re:Invent 資料服務的發表。讀到的部分有：Aurora PostgreSQL 的 database branching（預覽），可以替資料庫開分支；data groups（預覽），一個 cluster 可以有超過 1,000 個，每個有自己的加密金鑰；database cluster groups（Aurora MySQL 先預覽）；Aurora PostgreSQL 與 S3 Tables 整合，以 Iceberg 格式提供（預覽）；DuckDB 將進到 AWS，從 Athena 開始；另外提到 AWS Context。
- 影響：和我們的產品線沒有直接關聯。這一批的共同方向是讓 agent 能安全地碰正式資料：分支讓 agent 在副本上試，不動到正式庫；data groups 每個租戶一把金鑰，是多租戶隔離的做法。多數還在預覽，區域與價格在讀到的部分沒有寫。昨天寫的是 re:Invent 第一天的模型與 agent 發表，這一則是資料面。
- 來源：https://aws.amazon.com/blogs/aws/aws-helps-agents-do-more-with-your-data/ 。只讀了文章約前 40%，後面的發表沒有讀。
