# AI 新聞｜2026-12-19

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 2 則。第一則是 OpenAI 的 GPT-Live-1.2，語音對話加上即時視訊與螢幕分享，讀的是 OpenAI 的公告。第二則是 Mistral 的兩個開放權重模型，只讀了 TechCrunch 的報導。

### OpenAI 推出 GPT-Live-1.2：語音對話加上即時視訊與螢幕分享，付費方案預設使用，API 同步開放

- 發生什麼事：OpenAI December 18, 2026 的公告。GPT-Live-1.2 是 OpenAI 的即時對話模型，這一版讓使用者一邊講話，一邊把手機鏡頭的畫面或螢幕分享給模型看。
  - 誰用得到：Plus、Pro、Business、Enterprise 方案預設就是這個模型。Free 與 Go 方案用的是較小的 GPT-Live-1.2 Quip。
  - 平台：即時視訊與螢幕分享在 iOS 與 Android 上提供。
  - 聲音：新增 15 種聲音，合計 41 種聲音、11 種語言。
  - API：同步開放，API 新增 10 種聲音，合計 40 種。
  - 價格、延遲時間的數字、支援的 11 種語言裡有沒有中文，我沒有讀到。
- 影響：和我們代理的產品沒有直接關係，對我們是使用端與客戶規範兩件事。
  - 螢幕分享代表使用者可以把正在看的畫面直接給模型。同事在客戶端或連著客戶環境時，畫面上會有主機名稱、IP、設定檔，不能開這個功能對著客戶的畫面問問題。
  - 金融業客戶的內部規範多半已經管到「不得把資料貼給外部 AI」，但螢幕分享與鏡頭是新的管道，客戶的資安單位接下來可能會補規定。
  - Enterprise 方案預設啟用；管理者能不能關掉視訊與螢幕分享，公告我讀到的部分沒有寫。
  - 只讀了 OpenAI 的公告，沒有實際使用。
- 來源：https://openai.com/index/introducing-gpt-live-1-2 （December 18, 2026）。讀了公告裡的方案、平台與聲音數量；價格與技術細節沒有讀到。

### Mistral 發表兩個開放權重的模型 Mistral Nano 與 Mistral Flash 5，Flash 5 有 422B 個參數

- 發生什麼事：TechCrunch December 17, 2026 的報導。法國的 Mistral 發表兩個開放權重（open-weight，模型檔可以下載、自己架設）的模型：Mistral Nano 與 Mistral Flash 5。報導的角度是歐洲業者要和中國的開放模型競爭。
  - Mistral Flash 5：422B 個參數。
  - 報導寫 Flash 5 的表現和 DeepSeek V4.1 Flash 差不多，體積是 Kimi K3.1 的七分之一。這兩個比較是報導轉述 Mistral 的說法，我沒有看到獨立的評測。
  - 報導寫模型是和 Nvidia 合作做預訓練的。
  - Mistral Nano 的參數量、兩個模型的授權條款、需要什麼硬體，我沒有讀到。
- 影響：金融業與公部門客戶要在自己的機房裡跑模型時，可以選的開放模型多半來自美國或中國。多一個歐洲來源的選擇，對有來源國顧慮的客戶有意義。
  - 和我們有關的場景是 IBM Bob 與 OpenShift AI：昨天新知識第一則寫過 Bob 可以改接客戶自己在 OpenShift AI 上跑的模型。Mistral 的這兩個模型能不能這樣接、Bob 的效果如何，都沒有人驗證過，不要對客戶說可以。
  - 422B 個參數的模型需要的 GPU 不是一般 POC 環境有的；授權條款能不能商用也還沒有查。客戶問到時先講這兩點。
  - 只讀了 TechCrunch 的報導，Mistral 的公告與模型頁沒有打開。
- 來源：https://techcrunch.com/2026/12/17/mistral-takes-aim-at-chinas-open-ai-dominance-with-two-new-models/ （December 17, 2026）。讀了報導全文；Mistral 的公告與模型頁沒有打開。

