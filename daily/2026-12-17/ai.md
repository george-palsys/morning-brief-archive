# AI 新聞｜2026-12-17

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 4 則，都和我們的產品線沒有直接關係。依序是 Google 的資安專用模型 Gemini Titanium、Anthropic 的 Model Hardware Standard、Google 的決策模型 Gemini Decision 2、Nvidia 的開放權重決策模型。第一、二則讀的是原廠自己的公告，第三、四則只讀了媒體報導。

### Google 發表資安專用模型 Gemini Titanium：只給通過審核的夥伴用，在 Chromium 上找到 140 個先前不知道的漏洞

- 發生什麼事：來自 Google 官方部落格 Dec 16, 2026 的文章。Gemini Titanium 是 Google 定位在資安防禦的 frontier 模型。Google 寫的背景是 AI 輔助的網路攻擊大量增加，攻擊者開始用 agent 把攻擊自動化。
  - 取得方式：只開放給通過審核的夥伴，放在新的 Fairwind Beacon 層級。這是 Google 的資安防禦計畫 Fairwind Program 裡管得更嚴的一層，要另外審核，並套用最嚴格的安全管控。
  - Chrome 的例子：Chrome 資安團隊用 Google 自己的漏洞發現與修補 agent「CodeMender」，在 Chromium 的 C++ 程式碼上測試 Titanium。Google 寫它找到的已驗證漏洞是同級競爭模型的 5 倍，包含 140 個先前不知道的漏洞；在修補方面，超過 97% 的案例裡它產生的修補品質比其他受測的領先模型好。
  - Google 另外寫，Chrome 團隊找漏洞與修補的流程在 2026 年已經合入超過 2,000 個安全修正。
  - 文章提到 Wiz 用 Titanium 做實際環境的 AI 滲透測試，那一段沒有讀。
- 影響：和我們的產品線沒有直接關係，Titanium 也不是一般客戶買得到的東西。值得知道的是趨勢：Google 把「最會找漏洞的模型」放在要審核的管道裡，不對一般客戶開放。對客戶說明時可以講的是：漏洞被找到的速度會變快，修補的節奏要跟著變快；這也是今天產品動態裡一口氣有五項安全公告的背景之一，不過後面這句是我的看法，沒有來源。數字都是 Google 自己提供的，沒有第三方驗證。
- 來源：https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/ （Dec 16, 2026）。讀了文章的前六分之一（到 Chrome 的例子為止），Wiz 的例子與後面的內容沒有讀。

### Anthropic 與 Arm、HHMI Janelia 擴大 Model Hardware Standard：讓 AI agent 用同一個介面操作感測器到機器人等實體設備

- 發生什麼事：來自 Anthropic 官網 2026-12-16 的公告。Model Hardware Standard（MHS）是一份讓 AI agent 安全操作實體設備的規格，目前是 research preview。Anthropic 說過去一年和 HHMI Janelia Research Campus、Arm 合作，把它推到更多種設備上。
  - MHS 做的事：讓 agent 用同一個介面控制不同的設備，每一台設備各自設定安全限制。
  - Arm 的貢獻：把 MHS 從單一設備擴大到大量設備，讓經過授權的 agent 可以在網路上找到並操作多台設備，例如在工廠裡協調不同廠牌的機器人與攝影機；也讓它能跑在記憶體與電力有限的設備上，例如溫度感測器裡的晶片。
  - 晶片：Infineon 正在讓它的晶片相容 MHS；NXP Semiconductors 在評估怎麼把這個標準放進它提供給設備廠商的 AI 軟體。
  - 機器人：Universal Robots（協作型機器手臂的廠商）已經用 MHS 讓 AI agent 替它的機器人寫程式，每台機器人自己的安全限制照樣生效。
  - 雲端：AWS 要在它的開源 agent 工具組 Strands Agents 加入 MHS 支援；Oracle 在評估用 MHS 讓雲端上的 agent 協調資料中心與自動化實驗室裡的機器人。
- 影響：和我們的產品線沒有直接關係。會碰到的是製造業客戶：agent 開始能操作產線設備之後，「哪個 agent 有權操作哪台設備」會變成身分與權限的問題，和我們在 IT 這一側談的機器身分、憑證管理是同一類題目。目前是 research preview，公告沒有寫正式發布的時間，也沒有寫授權與安全限制的技術細節。
- 來源：https://www.anthropic.com/news/model-hardware-standard-arm （2026-12-16）。讀了公告的大部分（最後一段「Going forward」沒有讀完）；Arm 的公告與個案研究沒有打開。

### Google 推出決策模型 Gemini Decision 2：一次請求最多問 1,000 道問題，直接回傳判斷與機率，用來替 AI agent 做分流與工具選擇

- 發生什麼事：來自 iThome 2026-12-16 的報導。決策模型不像生成式模型要一個一個詞元產生文字，而是依輸入的資料與事先設定的問題，直接回傳判斷結果與機率。Gemini Decision 2 是 Google 的第二代。
  - 用法：開發者用一次 API 請求，對同一份資料提出最多 1,000 道是非題、選擇題，或依指定準則評分的問題；應用程式再依判斷結果與信心分數決定下一步。
  - 給 agent 用：判斷什麼時候該呼叫工具，以及請求該交給比較快的模型、還是推理能力比較強的模型。新版也改善了影像與影片的理解，讓 agent 在點擊操作之前可以確認畫面狀態。
  - 輸入：支援文字、圖片、音訊、影片與 PDF，單次請求的輸入資料加問題最多 256K 詞元。報導舉的用途有合約審查、客服通話錄音的品質評估與案件分流（不用先轉成文字）、替 RAG 重新排序檢索到的文件。
  - Google 公布的數字：Artificial Analysis 決策指數 79 分，比前一代高 13 分；API 端到端延遲 120 至 170 毫秒；Gemini Decisions API 從今年 11 月推出以來已完成逾 300 億次判斷。
  - 價格：每百萬輸入詞元 0.1 美元，不收輸出詞元的費用。已在 Google AI Studio 提供，Google Cloud 上是公開預覽。
- 影響：和我們的產品線沒有直接關係。值得知道的是「決策模型」這個類別今年成形了：TechCrunch 同一週報導 Nvidia 也推出開放權重的決策模型（下一則）。客戶在做 AI agent 時，「每一步都叫大模型」又慢又貴，這一類小模型是拿來做前面的分流與檢查。金融業客戶會關心的客服錄音合規檢查，是報導裡點名的用途之一。
- 來源：https://www.ithome.com.tw/news/181393 （2026-12-16）。讀了 iThome 的報導全文；Google 的原始公告沒有打開。

### Nvidia 推出開放權重的決策模型 Nemotron 3.5 Decision：80 億參數，可以用自己的資料再訓練

- 發生什麼事：來自 TechCrunch December 15, 2026 的報導。Nvidia 在星期二（12 月 15 日）發表 Nemotron 3.5 Decision，是一個開放權重、可以客製的 80 億參數模型。
  - 報導對決策模型的說明：用在簡單、重複的工作上，取代 LLM 的高速、便宜的模型，例如評估某個決定的機率，常常和 AI agent 搭配。
  - 這個類別的來歷：報導寫，新創公司 TypeSafe AI 在 9 月發表 Jev 模型之後，決策模型才紅起來；到 11 月，決策模型（大部分是 Jev）占了 Vercel AI gateway 上所有模型請求的四分之一。
  - Nvidia 這個模型和 Jev 的差別：開放權重，可以從 Hugging Face 取得；可以客製，使用者能用自己的資料再訓練。報導也寫它針對 Nvidia 自己的硬體調校過。
  - 其他家：報導寫 Amazon 也推出了小型的開放權重決策模型，Microsoft 與 Google 各有封閉的，Cloudflare 與 Perplexity 也有。
  - Nvidia 的說法：會在 agent 行動之前做安全檢查，把機率低的決定交給更大的模型或人來處理。
- 影響：和我們的產品線沒有直接關係。對金融業與公部門客戶來說，開放權重的意義是可以放在自己的機房跑，資料不用送出去；這一類客戶談 AI 時最常卡在這一點。80 億參數的模型需要多少 GPU，報導沒有寫。
- 來源：https://techcrunch.com/2026/12/15/nvidia-is-latest-to-challenge-jev-with-its-first-open-weight-decision-model/ （December 15, 2026）。讀了報導的中間大部分（約六成）；Nvidia 的公告沒有打開。

