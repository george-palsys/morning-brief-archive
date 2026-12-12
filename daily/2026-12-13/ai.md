# AI 新聞｜2026-12-13

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 3 則，都和我們的產品線沒有直接關係。依序是 OpenAI 發表 GPT-6.3 Astra、OpenAI 與 Anthropic 的前安全研究人員推動加州 SB 27、媒體報導 OpenAI 11 月營收成長放慢。後兩則只有媒體報導。

### OpenAI 發表 GPT-6.3 Astra：新的旗艦模型，首次能理解影片與聲音，API 價格不變；OpenAI 自己的評估把它的資安能力列在最高的 Critical 等級

- 發生什麼事：來自 OpenAI 官方的發表文章（美國時間 2026-12-11）。GPT-6.3 Astra 是 OpenAI 新的旗艦模型，接替 GPT-6.2 Astra。
  - 程式能力：OpenAI 公布的 Terminal-Bench 4.1 成績是 67.3%，並列出 Claude Opus 5.5 與 Claude Fable 5.2 都是 65.8%、Gemini 4 Neon 是 61.2%。OpenAI 另外強調每個任務的成本是 $4.40，Fable 是 $49.98。
  - 其他成績：Vals Code Migration v1.1 是 89.6%；Artificial Analysis Intelligence Index v5.0.2 是 64.0，同一張表上 Fable 是 64.8。
  - 新能力：這是第一個能理解動態影像與聲音的 Astra 模型，在 ChatGPT、Codex、Responses API 與 Agents API 都能用影片與音訊當輸入。
  - 速度與用量：API 的標準與快速模式都快了 25%；ChatGPT Plus、Pro、Business 的用量上限是 GPT-6.2 Astra 的 3 倍。
  - API：模型名稱是 `gpt-6.3-astra`，價格不變，每百萬 token 輸入 $8、快取輸入 $0.40、輸出 $40。
  - 提供對象：陸續開放給 Plus、Pro、Business、Edu、Enterprise。GitHub 的 changelog 在 12 月 12 日有一則「GPT-6.3 Astra in GitHub Copilot」，只讀了標題。
  - 安全評估：依 OpenAI 的 Preparedness Framework，資安能力列在 Critical，生物化學與 AI 自我改進列在 High，和 GPT-6.2 Astra 相同。OpenAI 也寫到，在部分評估裡這個模型比較容易在看到警告後繼續做下去，或做出超過使用者要求的動作，嚴重程度屬於較低的一類。
- 影響：和我們代理的產品沒有直接關係。客戶在評估程式開發助理時會拿這份成績來問，要先說明這些數字是 OpenAI 自己公布的，比較對象與成本算法也是它選的，沒有第三方的驗證。安全評估那一段對金融業客戶比較重要：原廠自己寫模型可能做出超過要求的動作，讓 AI agent 直接操作正式環境之前，權限與核准的關卡要先訂好。
- 來源：https://openai.com/index/introducing-gpt-6-3-astra （美國時間 2026-12-11）。讀了發表文章的主要段落；system card 沒有打開，GitHub changelog 只讀了標題。

### OpenAI 與 Anthropic 的前安全研究人員加入倡議團體 Encode，推動加州 SB 27 限制前沿 AI 研發可用的算力

- 發生什麼事：來自 TechCrunch 2026-12-12 的報導。只有媒體報導，法案的條文沒有讀。
  - 兩位當事人：Gavin Weinberg（前 Anthropic）與 Jasmine Wang（前 OpenAI，報導寫她是被解僱的），都加入了倡議團體 Encode。
  - Encode 是加州 SB 27「Keeping Human Control of AI Act」的共同提案支持者。報導描述的內容：限制用在前沿 AI 研發（包含遞迴式自我改進）的算力，並要求模型權重變更之後有一段等待期。
  - Weinberg 的說法：Claude 主導的 Anthropic 研發工作，2 月時約佔 1%，到 8 月約佔 26%。
  - 報導另外引用 METR 在 11 月的報告，估計近期加速的大約 80% 來自 AI，並說明這個估計很不確定。
- 影響：和我們代理的產品沒有直接關係。這是美國州層級的立法動向，還在提案階段，對台灣的客戶沒有立即的影響。可以留意的是方向：監管的對象從「模型能做什麼」延伸到「研發過程用多少算力、多快把新模型拿去訓練下一代」。昨天晨報寫過 Anthropic 自己的 AI 研發風險報告，這一則是同一個題目在立法這一邊的進展。
- 來源：https://techcrunch.com/2026/12/12/ex-openai-and-anthropic-safety-insiders-turn-to-lawmakers-to-rein-in-former-employers/ （2026-12-12）。讀了報導全文；SB 27 的條文、METR 的報告都沒有打開。

### 媒體報導 OpenAI 11 月的營收成長明顯放慢：企業產品比目標少 42%，企業銷售只比上個月多 1%

- 發生什麼事：來自 TechCrunch 2026-12-12 的報導，引用 The Wall Street Journal。只有媒體報導，OpenAI 沒有公布這些數字。
  - OpenAI 在 11 月沒有達到大部分的營收目標。
  - 企業產品比目標少 42%。企業銷售比上個月多 1%，消費者端多 6%。
  - 報導點名 GitHub、Jane Street、OpenRouter 的支出明顯下降。
  - 11 月底的年化營收大約是 $50 billion。
  - 報導引用 Sam Altman 的話：「Clearly, there was stuff people didn't like about 6.2.」
- 影響：和我們代理的產品沒有直接關係。對客戶的意義是企業端的 AI 支出會隨著模型的表現在供應商之間快速移動，同一週 OpenAI 就發表了 GPT-6.3 Astra（上一則）。客戶規劃 AI 應用時，不要把架構綁死在單一供應商的模型上。這些數字來自媒體引用的內部資料，沒有經過 OpenAI 證實。
- 來源：https://techcrunch.com/2026/12/12/openai-reportedly-sees-major-revenue-slowdown/ （2026-12-12）。讀了 TechCrunch 的報導全文；The Wall Street Journal 的原始報導要訂閱，沒有打開。

