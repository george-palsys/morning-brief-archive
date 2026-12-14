# AI 新聞｜2026-12-15

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 2 則，都和我們的產品線沒有直接關係。依序是 Google 推出 Gemini Agent、Anthropic 公布 Claude 使用者的調查。兩則都只讀了媒體報導。GitHub Copilot 的 decision models 寫在今天 [新知識](knowledge.md) 第四則，這裡不重複。

### Google 推出 Gemini Agent：一個對話串接 Gmail、Calendar、Drive，可以代替使用者打電話給店家、下單

- 發生什麼事：來自 TechCrunch December 14, 2026 的報導。Google 推出新的消費者 AI agent，叫做 Gemini Agent，放在 Gemini 裡新的「Agent」分頁。
  - 做法是只有一個對話串，會把先前訊息的背景帶到後面。它連到 Calendar、Gmail、Drive 等 Google 的應用程式，可以研究與追蹤商品、處理電子郵件，並透過 Universal Commerce Protocol（UCP）下單。
  - 可以代替使用者打電話給店家：查某件商品有沒有貨、問服務的價格、預約，再回報摘要。這項能力來自 Google 新發布的語音模型。
  - 新的 Google Messages 連接器（美國的 Android）：agent 可以讀簡訊裡的資訊、摘要對話、協助草擬並送出回覆。
  - 使用者鎖上手機之後 agent 會繼續工作，有進展再通知。
  - Gemini Live 同時新增功能，支援超過 70 種語言：可以讓它看即時影像並問畫面裡的東西。
  - 提供範圍：美國、加拿大、澳洲、南韓的所有使用者，平台是 Android、iOS、網頁、macOS、Windows；Google 說明年擴大到更多國家。台灣不在這一波。
- 影響：和我們代理的產品沒有直接關係，台灣也還不能用。可以留意的是方向：AI agent 開始直接讀信、讀簡訊、代打電話與下單。客戶的員工如果用個人的 Google 帳號收公司的信或簡訊驗證碼，這類 agent 普及之後，資料會多一條被處理的路徑。這是媒體報導，Google 的官方公告我沒有打開。
- 來源：https://techcrunch.com/2026/12/14/googles-new-gemini-agent-takes-on-muse-and-instinct/ （December 14, 2026）。讀了報導的主要段落；Google 的官方公告沒有打開。

### Anthropic 公布 490,074 名 Claude 使用者的調查：最多人要的是更安全地發展 AI（32%），其次是更容易取得（27%）

- 發生什麼事：來自 TechCrunch December 13, 2026 的報導。Anthropic 公布一份調查，對象是 490,074 名 Claude 與 Claude Code 的使用者，問 AI 對他們生活的影響，以及他們希望 Anthropic 做什麼。
  - 對 Anthropic 的要求：最多人回答的是更安全地發展 AI（32%），其次是改善 AI 的取得（27%）。
  - 回覆來自 180 個國家。Anthropic 說國家越富裕，越多人要更安全的 AI；國家越不富裕，越多人說 AI 太貴。
  - 對工作與收入的影響：受訪者對 AI 給自己的經濟影響大致是正面的，但描述 AI 對身邊的人的經濟影響時，超過 80% 是負面的。
  - 職業差別很大：軟體與 IT 從業人員裡，說受益的只比說受害的多 5%；媒體、設計與藝術工作者，負面的回答比正面的多 14%。
  - 不希望被 AI 改變的領域，前三名是工作（12%）、友誼與社交生活（12%）、藝術（10%）；希望 AI 改變的是教育與學習（29%）、工作與經濟（29%）、政府與政治（27%）。
  - 限制是 Anthropic 自己寫的：樣本只有自家平台的使用者，不能代表一般大眾；受訪者要自願參加 15 分鐘的訪談，有自我選擇的偏差。
- 影響：和我們代理的產品沒有直接關係。對我們有用的是軟體與 IT 從業人員那一個數字：連每天在用的人，覺得受益的也只略多於覺得受害的。客戶內部推 AI 開發工具時，使用者的疑慮是真實存在的，導入計畫裡要留溝通與訓練的時間。調查是廠商對自家使用者做的，數字只能當參考。
- 來源：https://techcrunch.com/2026/12/13/claude-users-biggest-request-is-ai-safety/ （December 13, 2026）。讀了報導的主要段落；Anthropic 的原始報告沒有打開。

