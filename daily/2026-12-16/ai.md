# AI 新聞｜2026-12-16

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 4 則，都和我們的產品線沒有直接關係。依序是 Anthropic、OpenAI、Meta 停掉一個詐騙招募行動、OpenAI 的企業 AI 報告、OpenAI 的 Skydive、Claude 的手機主畫面小工具。第一、二則讀的是原廠自己的公告，第三、四則只讀了媒體報導。GitHub 的 pull request artifacts 寫在今天 [新知識](knowledge.md) 第五則，這裡不重複。

### Anthropic、OpenAI、Meta 聯手停掉一個替俄羅斯招募外國人上前線的詐騙招募行動；Claude 被拿來當「後勤辦公室」

- 發生什麼事：來自 Anthropic 2026-12-15 的公告。Anthropic 在 2026 年 9 月發現有帳號用 Claude 支援一個招募行動：對外說是非戰鬥職務，實際上是把人送上前線。
  - 規模：至少 12 個帳號，背後是一家在莫斯科註冊的軟體公司（作為掩護），團隊至少 52 人；被發現的帳號活動了約 3.5 個月。
  - 對象：辛巴威、剛果民主共和國、厄瓜多的求職者。條件寫的是一次性約 $15,000 加每月約 $2,500 的非戰鬥職務，實際上是前線。
  - Claude 被用來做什麼：公告形容它是「back office」。包括開發追蹤招募對象的軟體、寫招募人員的話術、規劃繞路的旅行路線、做薪資與報表與儀表板，以及一個監控位置、通話紀錄與簡訊的手機 app。
  - Meta 那一邊：招募行動用了 Facebook、Instagram、Threads、WhatsApp，再把人引到 Telegram。
  - 處置：帳號已被停用，各家互相分享了辨識指標，Anthropic 說另外做了新的偵測方法。
- 影響：和我們代理的產品沒有直接關係。對我們有參考價值的是它呈現的樣子：這個案子裡 AI 沒有被拿來做什麼高深的攻擊，而是替一個不法的組織寫內部系統、報表與話術，也就是一般公司的日常工作。客戶在訂 AI 使用規範時，如果只防「產生惡意程式」這一類，會漏掉這種用途。這是 Anthropic 自己發布的說明，OpenAI 與 Meta 的公告我沒有打開。
- 來源：https://www.anthropic.com/news/disrupting-deceptive-recruitment-russia （2026-12-15）。讀了公告全文；OpenAI 與 Meta 的公告沒有打開。

### OpenAI 企業報告：用得最多的前 10% 企業與一般企業的差距，半年內從 4.9 倍拉大到 8.1 倍；agent 類產品占企業輸出 token 的 76%

- 發生什麼事：來自 OpenAI December 15, 2026 發布的企業 AI 報告，數字都是 OpenAI 用自己平台的資料算的。
  - 差距：以每位活躍使用者的輸出 token 數來比，前 10% 的企業（報告叫 frontier firms）是一般企業的 8.1 倍（11 月），5 月時是 4.9 倍。
  - agent 類產品占企業輸出 token 的 76%，六個月前是 38%，一年前是 3%。
  - 分產業看，這個比例從金融與保險業的 62% 到製造業的 82%。
  - 用 agent 做網站與軟體這一類工作，前 10% 企業的普及程度是一般企業的 7 倍。
  - 報告舉的例子：Asana 用四個 Codex agent，把原本估計要五年的遷移工作在大約兩週內做完；BNY 把 3,000 多份供應商合約的法務審閱時間減少 75%。
- 影響：和我們代理的產品沒有直接關係。金融與保險業的 agent 比例是各產業裡最低的（62%），這和我們客戶的情況對得上：金融業導入的速度受法規與稽核限制。和客戶談 AI agent 時可以引用這個數字，但要講清楚兩點：這是 OpenAI 用自己的資料算的，衡量的是 token 用量，不是成效；Asana 與 BNY 的例子是廠商挑出來的成功案例。
- 來源：https://openai.com/index/enterprise-ai-in-2027 （December 15, 2026）。讀了報告的摘要頁；完整報告的 PDF 沒有打開。

### OpenAI 推出 Skydive：在桌面版 ChatGPT 裡用語音指揮電腦操作，最快模式每分鐘 300 次點擊

- 發生什麼事：來自 TechCrunch 2026-12-14 的報導。Skydive 是 OpenAI 新的電腦操作（computer use）功能，放在桌面版的 ChatGPT app 裡，用語音下指令。
  - 速度：報導寫比現有的 Voice 快 17 倍；最快的模式每分鐘 300 次點擊，約是 ChatGPT 裡 Terra 模型的 26 倍。
  - 提供對象：Pro 方案的使用者。每月 $100 的方案每週可以用 5 小時。
- 影響：和我們代理的產品沒有直接關係。可以留意的是：AI 直接操作桌面應用程式的速度已經比人快很多，客戶端如果有員工在公司電腦上用這類功能，它能點到的就是那位員工能點到的所有系統。客戶訂 AI 使用規範時，「能不能讓 AI 操作公司電腦」會是一題。速度的數字是 OpenAI 提供給媒體的，我沒有看到獨立的測試。
- 來源：https://techcrunch.com/2026/12/14/openais-skydive-offers-high-speed-voice-controlled-computer-use （2026-12-14）。讀了報導的主要段落；OpenAI 的官方公告沒有打開，功能沒有實際試。

### Claude 可以在 iOS 與 Android 上做主畫面小工具：用一句話描述，Claude 就做出來

- 發生什麼事：來自 TechCrunch 2026-12-15 的報導。Anthropic 讓 Claude 的手機 app 可以依使用者的描述，做出放在手機主畫面上的小工具（widget）。
  - 用法：描述想要的小工具，Claude 做出來，放到 iOS 或 Android 的主畫面。
  - 小工具可以用到使用者已經連接的應用程式與網站的資料。
  - 提供對象：Pro、Max、Ultra 方案。Android 要 Android 12 以上。
- 影響：和我們代理的產品沒有直接關係，是消費端的功能。和工作有關的只有一點：小工具會用到已連接的應用程式的資料，員工如果把公司的信箱或行事曆連到個人的 Claude 帳號，這些資料就會顯示在手機主畫面上。這是我的推論，報導沒有談企業方案的管理設定。
- 來源：https://techcrunch.com/2026/12/15/claude-now-lets-you-create-widgets-on-ios-and-android （2026-12-15）。讀了報導的主要段落；Anthropic 的官方公告沒有打開，功能沒有實際試。

