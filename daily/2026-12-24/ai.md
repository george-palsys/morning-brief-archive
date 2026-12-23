# AI 新聞｜2026-12-24

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 2 則：OpenRouter 的零資料留存驗證機制，以及 OpenAI 給金融業用的 ChatGPT 更新。

### OpenRouter 推出零資料留存的驗證機制：持續檢測 88 家供應商的 1,436 個推論端點

- 發生什麼事：iThome 2026-12-23 的報導。模型轉接平台 OpenRouter 在 12月21日推出 Verified ZDR：不只看供應商自己宣稱「零資料留存」（Zero Data Retention，不保存使用者送進去的內容），而是持續去驗證。
  - 規模：檢測 88 家供應商、1,436 個推論端點；上線第一天有 127 款模型通過驗證。
  - 做法一：第三方每季稽核。
  - 做法二：金絲雀測試。送進帶有記號的內容，之後觀察這些記號有沒有在別的地方出現。
  - 做法三：模型指紋。確認端點背後跑的確實是宣稱的那個模型。
  - 先前的晨報（2026-11-23）寫過 OpenRouter 的相關消息，這一則是後續。
- 影響：「供應商說不留資料」和「有人驗證過不留資料」是兩件事，這一則把差別講得很清楚。
  - 金融業與公部門的客戶評估外部 AI 服務時，資料留存是一定會問的題目。可以用這三個做法當檢查的問題：誰稽核、多久一次、怎麼驗。
  - 我們自己用 AI 工具處理工作內容時，同樣要知道用的端點有沒有留資料；客戶資料不應該送進沒有確認過的端點。
  - 金絲雀測試只能發現「有外洩」，不能證明「沒有留存」；這是方法本身的限制，是我的說明，不是報導的內容。
  - 只讀了 iThome 的報導，OpenRouter 的公告沒有打開。
- 來源：https://www.ithome.com.tw/news/181623 （2026-12-23）。讀了報導；OpenRouter 的公告原文沒有打開。

### OpenAI 更新 ChatGPT for Financial Services：換成 GPT-6.3 Astra，新增公司篩選與 LSEG、Grata 的資料

- 發生什麼事：OpenAI 2026-12-22 的公告。給金融業用的 ChatGPT for Financial Services 更新，底層模型換成 GPT-6.3 Astra。
  - 新功能 Company Screeners：依條件篩選公司。
  - 新資料來源：LSEG 的市場共識預估（consensus estimates），以及 Grata 的未上市公司資料。
  - 評測：OpenAI 用 56 個內部的投資銀行工作任務來評估。這是 OpenAI 自己設計、自己公布的評測。
- 影響：對象是投資銀行與研究分析，不是我們客戶的核心系統，但金融業客戶會聽到。
  - 這是美國的服務，臺灣的金融業能不能用，要看主管機關對委外與資料跨境的規定；我沒有查。
  - 和今天台灣 IT 第一則對照：國內金融業走的是自己訓練產業模型（銀行版、保險版），國外廠商走的是在通用模型上加金融資料與工具，兩條路同時在進行。
  - 讀了 OpenAI 公告的前半；價格與開放地區沒有讀到。
- 來源：https://openai.com/index/chatgpt-financial-services-updates/ （2026-12-22）。讀了公告的前半。
