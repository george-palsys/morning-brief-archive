# AI 新聞｜2026-12-11

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 5 則，都和我們的產品線沒有直接關係。第一則是 OpenAI 公布 ChatGPT 每次請求用多少電與水；第二則是 OpenRouter 的年度報告，agent 用掉近八成的 token、開放權重模型的占比從 31% 升到 78%；第三則是 Google 讓 AI Ultra 訂閱可以用在第三方的 coding agent；第四則是 Google 的 SynthID Detector 開始同時檢查 C2PA 與多家廠商的浮水印；第五則是 Meta 的 Muse AI 在臺灣上線。

### OpenAI 公布 ChatGPT 的用電與用水：每次請求平均 2.9 Wh，中位數 0.33 Wh，九成的請求在 2.7 Wh 以下

- 發生什麼事：OpenAI 在 2026-12-09 發表研究，iThome 在 2026-12-10 報導。
  - 用電：每次請求平均 2.9 Wh，中位數 0.33 Wh，90% 的請求在 2.7 Wh 以下。平均值被少數很耗電的請求拉高。
  - 用水：資料中心直接用水平均 0.97 mL、中位數 0.002 mL；加上發電用水是 11 mL。
  - 碳排：每次請求 1.5 g CO2e。
  - 趨勢：3 月到 7 月，每次請求的用電減少 27%，用水減少 49%。
  - 不包含的範圍：模型訓練、API 的用量、晶片製造。
- 影響：和我們代理的產品沒有直接關係。金融業客戶寫永續報告書或評估 AI 服務的碳排時，這是第一份由 OpenAI 自己公布、有平均值也有中位數的數字。引用時要注意三點：是廠商自己的數字，不含訓練，也不含 API，企業透過 API 的用量不能直接套這組數字。
- 來源：https://openai.com/index/how-much-water-and-electricity-does-ai-use （2026-12-09）；https://www.ithome.com.tw/news/181193 （2026-12-10）。兩篇都讀了主要段落；研究的完整方法沒有讀。

### OpenRouter 2026 年度報告：agent 用掉 79% 的 token，開放權重模型的占比從 31% 升到 78%，每百萬 token 的價格降 84%

- 發生什麼事：iThome 2026-12-10 報導 OpenRouter 的 2026 年度報告。OpenRouter 是一個把多家模型供應商集中在同一個 API 的平台，報導寫它已被 Stripe 收購。
  - 規模：全年 3,130 兆個 token、2,090 億次請求，832 個模型、131 家供應商。
  - agent：11 月時，agent 占 79% 的 token、21% 的請求、54% 的花費。
  - 開放權重模型的占比從 31% 升到 78%。前十大開放權重模型廠商有 7 家是中國廠商，合計占 83%；DeepSeek 占 65%。
  - 價格：付費 token 每百萬個的價格從 0.88 美元降到 0.14 美元，下降 84%。
  - 快取：用到快取的比例從 28% 升到 85%。
  - 用途：軟體開發占 46%。
- 影響：和我們代理的產品沒有直接關係，但有兩點可以當成和客戶談 AI 平台時的背景。第一，用量已經被 agent 主導，計價與容量規劃要用 token 而不是請求次數來算。第二，開放權重模型的用量大多來自中國廠商的模型；金融業與公部門的客戶對模型來源有限制，自建推論平台時要先確認可用的模型清單。這些是 OpenRouter 一個平台的數字，不代表整個市場。
- 來源：https://www.ithome.com.tw/news/181173 （2026-12-10）。讀了報導的主要段落；OpenRouter 的報告原文沒有打開。

### Google AI Ultra 訂閱可以用在七個第三方 coding agent：試行到 2027-01-09，額度另外計算

- 發生什麼事：Google 在 2026-12-09 的部落格宣布試行，讓 Google AI Ultra 的訂閱者在第三方的 coding agent 裡使用 Gemini。
  - 可以用的七個 agent：Amp、Vercel 的 fx、Hermes Agent、omp、OpenClaw、OpenCode、Pi。
  - 試行到 2027 年 1 月 9 日。
  - 這部分的用量有另外的每月額度，和原本的額度分開。
  - 可以用四個 Gemini 4 模型，包含 Neon。
- 影響：和我們代理的產品沒有直接關係。對有在用 coding agent 的團隊，這代表個人訂閱可以接到開源的 agent 上，不一定要另外買 API。企業客戶要注意的是管理面：員工用個人訂閱把公司的程式碼送進第三方 agent，不在公司的管控範圍內，資安政策要不要允許，得先講清楚。
- 來源：https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/ （2026-12-09）。讀了全文。

### Google 的 SynthID Detector 更新：同時檢查 C2PA 內容憑證與多家廠商的浮水印，Verify AI API 的圖片功能正式推出

- 發生什麼事：Google 在 2026-12-10 的部落格宣布 SynthID Detector 的更新。
  - 除了 SynthID 浮水印，現在也會檢查 C2PA 的 Content Credentials。
  - 可以辨識 Google 與合作夥伴的 SynthID 浮水印，夥伴包含 OpenAI、NVIDIA、Kakao、Apple，以及新加入的 HeyGen。
  - Verify AI API 針對圖片的功能正式推出（GA）。
- 影響：和我們代理的產品沒有直接關係。金融業在做線上開戶與身分驗證時，會遇到 AI 生成的證件照與自拍照；這一類檢查 API 可以當成多一道輔助的判斷。限制要講清楚：只能驗出有加浮水印或內容憑證的圖片，沒有浮水印不代表不是 AI 生成的。
- 來源：https://blog.google/innovation-and-ai/technology/ai/new-updates-to-synthid-detector/ （2026-12-10）。讀了全文。

### Meta 的 Muse AI 在臺灣上線：整合進 Facebook 與 Messenger，代理操作要經過 Sentinel 核准

- 發生什麼事：iThome 2026-12-10 的報導。Meta 的 Muse AI 在臺灣上線。
  - 整合在 Facebook 與 Messenger 裡。
  - 安全設計：Muse Secure VM，以及在 agent 執行動作前做核准的 Sentinel。
  - 報導另外提到 Amazon 已經封鎖 Muse。
- 影響：和我們代理的產品沒有直接關係。對客戶的提醒是：一般使用者手上的社群 App 開始內建可以代為操作的 AI agent，網路銀行與電商網站會遇到「不是本人、而是 agent 在操作」的流量。要不要像 Amazon 一樣封鎖、或是另外辨識，是金融業的數位通路之後要面對的題目。
- 來源：https://www.ithome.com.tw/news/181196 （2026-12-10）。讀了報導的主要段落；Meta 的官方公告沒有打開。
