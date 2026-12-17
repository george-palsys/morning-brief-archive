# AI 新聞｜2026-12-18

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 3 則，都只讀了 iThome 的報導，原廠的公告沒有打開。第一則是 IBM 的量子業務目標，裡面後量子密碼的部分和我們代理的 GCM、QSE 有關；第二則是 Anthropic 的 Sign in with Claude；第三則是 Google 的全雙工語音模型。

### IBM 公布量子業務的財務目標：未來 5 年投入 100 億美元；後量子密碼已經整合進 z17、LinuxONE 5、Power11、RHEL 與 OpenShift

- 發生什麼事：來自 iThome 2026-12-17 的報導。IBM 在 12 月 10 日說明量子業務的策略與財務目標。
  - 財務目標：報導寫 IBM 估計量子業務在 10 年內有年營收 300 億美元的潛力，2030 年接近 50 億美元。
  - 投資：未來 5 年在量子運算投入 100 億美元，涵蓋研發、製造、合作與併購。
  - 後量子密碼（PQC）：IBM 參與了 NIST 首批 4 項 PQC 標準裡 3 項的開發；已經把抗量子的防護機制整合進 z17 大型主機、LinuxONE 5、Power11 伺服器、IBM Storage 系列，以及 Red Hat Enterprise Linux 與 OpenShift。
  - 報導提到 IBM 近期發布了量子安全遷移藍圖，那一份沒有打開。
- 影響：這一則和我們的產品線有關的是 PQC 那一段。Guardium Cryptography Manager（GCM）與 Quantum Safe Explorer（QSE）就是 IBM 量子安全遷移的工具，客戶問「IBM 在這件事上是不是玩真的」時，100 億美元的投資與產品整合清單可以當背景。要小心的是「已整合進 OpenShift」這句話的範圍：哪個版本、哪些元件、預設有沒有開，報導沒有寫，回答客戶前要查 Red Hat 的文件。
- 來源：https://www.ithome.com.tw/news/181424 （2026-12-17）。讀了 iThome 的報導全文；IBM 的原始說明與量子安全遷移藍圖沒有打開。

### Anthropic 推出「Sign in with Claude」測試版：用 Claude 帳號登入第三方應用程式，採 OpenID Connect，首批 22 款外掛

- 發生什麼事：來自 iThome 2026-12-17 的報導。Anthropic 推出 Sign in with Claude 測試版，使用者可以用 Claude 帳號註冊或登入第三方服務，不用另外設密碼。
  - 首批支援 22 款外掛程式，報導點名的有 Vercel、Supabase、Sentry、Airtable、Evernote、WordPress.com、Zapier；HubSpot 與 Plaud 會陸續加入。
  - 技術：採 OpenID Connect（OIDC），由 Anthropic 當身分提供者。使用者核准後，第三方應用程式拿到使用者識別碼，以及使用者同意提供的姓名與電子郵件。
  - 界線：單純授權登入不會讓第三方應用程式拿到 Claude 的對話紀錄、專案、檔案與記憶；也不能藉此使用 Claude 訂閱方案裡的模型額度。
  - 新註冊的應用程式只有測試人員可以登入，通過 Anthropic 審查後才能對外開放。
  - 測試版開放給 Free、Pro、Max、Ultra 與 Team 方案的使用者。
- 影響：和我們的產品線沒有直接關係。值得知道的是 AI 廠商開始當身分提供者，和「用 Google 登入」是同一種角色。企業客戶會關心的是員工用個人的 Claude 帳號去登入工作上的第三方服務，帳號的生命週期公司管不到。報導列的方案沒有 Enterprise，企業方案能不能用、管理員能不能關掉，報導沒有寫。
- 來源：https://www.ithome.com.tw/news/181426 （2026-12-17）。讀了 iThome 的報導全文；Anthropic 的公告與技術文件沒有打開。

### Google 發布第一款全雙工模型 Gemini Live Duplex 1：可以同時看、聽、說；Gemini Live 1 推向全球，支援 70 多種語言

- 發生什麼事：來自 iThome 2026-12-17 的報導。Google 在 12 月 16 日發布兩個即時對話模型：Gemini Live Duplex 1 與 Gemini Live 1。
  - Gemini Live Duplex 1 是 Google 第一款全雙工的多模態模型，可以同時看、聽、說，不用像傳統的 AI 語音對話那樣輪流發言；可以主動加入討論，並即時回應使用者展示的內容。主要針對英文最佳化。
  - Gemini Live 1 是最新一代的即時對話模型，推向全球市場，支援 70 多種語言與 2,000 多種聲音，可以一邊思考、執行多步驟的工具呼叫，一邊流暢說話。
  - 兩個模型都支援隱式的上下文快取，報導寫快取的輸入 token 可以省 95% 的成本。
  - 報導提到兩個模型在幾個語音評測排行榜名列前茅，排行榜的細節我沒有記。
- 影響：和我們的產品線沒有直接關係。客服與語音機器人是金融業客戶會問的應用，可以知道的是「可以插話、可以同時看畫面」的語音模型已經是商用產品。這是雲端服務，資料會送到 Google；對資料不能出境的客戶，目前沒有讀到可以地端部署的說法。
- 來源：https://www.ithome.com.tw/news/181422 （2026-12-17）。讀了 iThome 的報導全文；Google 的公告沒有打開。

