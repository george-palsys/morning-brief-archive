# AI 新聞｜2026-12-09

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 5 則，都和我們的產品線沒有直接關係。第一則是 OpenAI、微軟、Nvidia、Notion 發起讓不同 AI 代理共用知識與技能的標準計畫；第二則是英國就業及退休金部遭入侵，大臣說攻擊者用了 AI 工具；第三則是 Google 的影像模型 Nano Banana 3；第四則是美國起訴三人把 Nvidia GPU 轉賣到中國；第五則是紐約時報控告 SpaceXAI。

### OpenAI、微軟、Nvidia、Notion 發起 Interoperable Context 計畫：讓不同 AI 代理共用知識庫、文件、指令與技能

- 發生什麼事：來自 iThome 2026-12-08 的報導。OpenAI、微軟、Nvidia 與 Notion 在 12 月 7 日共同發表 Interoperable Context 計畫。
  - 做法：擴充既有的標準（MCP、AGENTS.md、Agent Skills），並制定新的標準，讓不同廠商的 AI 代理可以共用知識庫、文件、指令與技能。
  - 不一定互通的部分：對話紀錄、記憶與個人化設定。
  - 進度：還沒有公布具體的規格與時程，邀請其他業者加入工作小組。
- 影響：和我們的產品線沒有直接關係。對我們有用的是方向：企業替某一個 AI 工具整理的規則檔、技能與知識庫，以後有機會搬到別的工具用，不必每換一個工具重寫一次。現在替客戶或自己團隊整理這類內容時，用純文字、放在版本控管裡，是最不會被綁住的做法。規格出來之前，這只是一個宣告，不要當成已經可以用的東西向客戶說明。
- 來源：https://www.ithome.com.tw/news/181098 （2026-12-08）。報導全文讀完；四家公司的公告沒有打開。

### 英國就業及退休金部遭未經授權存取、部分線上服務關閉，大臣在國會表示攻擊者利用 AI 工具協助

- 發生什麼事：來自 iThome 2026-12-08 的報導。英國就業及退休金部（DWP）在 11 月 26 日偵測到可疑活動，關閉部分對外服務，11 月 27 日對外公布，11 月 29 日表示尚無個資遭竊的證據。大臣 Pat McFadden 在 11 月 30 日向國會表示，研判是未經授權的存取，攻擊者利用 AI 工具協助。
  - 受影響的服務：線上帳戶、申請與更新福利等線上功能無法使用。
  - 沒有受影響的：福利與退休金照常發放。
  - 應變：調派 1,400 名員工支援電話服務。
- 影響：和我們的產品線沒有直接關係。這是政府機關把「攻擊者用了 AI」寫進正式說明的例子，可以和今天 [新知識](knowledge.md) 的 Apereo CAS 那一則一起看：AI 讓攻擊者摸清陌生系統的時間變短，防守方可以用來反應的時間也跟著變短。對公部門客戶的啟示是服務切換的準備：線上服務關掉之後，1,400 人去接電話，這種人力備援是事前就要規劃好的。攻擊者具體怎麼用 AI，報導沒有寫。
- 來源：https://www.ithome.com.tw/news/181135 （2026-12-08）。報導全文讀完；英國政府的聲明與國會紀錄沒有打開。

### Google 發表影像模型 Nano Banana 3：圖片可以拆成圖層做非破壞性編輯，能輸出 SVG

- 發生什麼事：來自 TechCrunch 與 Google 官方部落格 2026-12-08 的文章。Google 發表新的影像模型 Nano Banana 3。
  - 功能：把圖片拆成圖層、產生透明背景、多輪連續修改；用點選、手繪或文字指定圖片裡的物件來編輯；改物件顏色與字型樣式；輸出 SVG；動態陰影。
  - 哪裡可以用：Gemini app、Google Search（全球陸續推出，對象是有提供 AI Mode 的地區、已登入的 18 歲以上使用者）、Google Antigravity、Gemini Notebook；Ultra 與 Pro 訂閱者可以在 Google Pics、Docs、Slides 裡使用；另外也在 Flow、Google AI Studio 的 Gemini API，以及 Adobe、Figma、Comfy、Unreal Engine 提供。
  - 數字：Google 表示 Nano Banana 系列模型已經產生超過 50 billion 張圖片；第一版在 2025 年 8 月推出。
- 影響：和我們的產品線沒有直接關係。對做文件與簡報的人有實際用處：圖層與 SVG 輸出代表產生的圖可以再進設計工具修改，不必整張重生。但要提醒同事，客戶的架構圖、畫面截圖不要丟進外部的影像模型去修，遮蔽敏感資訊還是要在自己的機器上做。
- 來源：https://techcrunch.com/2026/12/08/googles-new-image-model-nano-banana-3-brings-non-destructive-editing-chops-with-support-for-layers/ （2026-12-08）；https://blog.google/products-and-platforms/products/search/nano-banana-3-search/ （2026-12-08）。兩篇都讀了大部分。

### 美國檢方起訴三人：買進約 25 億美元的伺服器設備（含 Nvidia B200 與 H200 GPU），轉賣給 Megaspeed 供中國使用

- 發生什麼事：來自 TechCrunch 2026-12-08 的報導。紐約的聯邦檢察官公開一份追加起訴書，被告是 Shuwei "Sam" Shao、Yih-Shyan "Wally" Liaw、Ruei-Tsang "Steven" Chang 三人。
  - 指控內容：三人買進大約 $2.5 billion 的伺服器設備，包含 Nvidia 的 B200 與 H200 GPU，轉賣給 Megaspeed，供中國境內使用，違反出口管制。
  - 時間：Nvidia 在 2025 年 2 月把 Megaspeed 列為暫停供貨之後，這個安排才開始。
  - 罪名：違反 Export Control Reform Act、共謀走私、共謀詐欺美國政府。
  - Nvidia 與 Megaspeed 沒有人被起訴。報導另外提到國會對 Nvidia 執行長黃仁勳的關注，以及星期四的一場不公開簡報。
- 影響：和我們的產品線沒有直接關係。對我們的意義在供應鏈：GPU 伺服器的出貨會被查得更嚴，最終使用者與最終使用地點的證明文件會更受重視。客戶規劃自建 AI 推論環境、採購 GPU 伺服器時，交期與文件要求可能受影響；實際會怎麼變，報導沒有寫。
- 來源：https://techcrunch.com/2026/12/08/us-charges-three-men-with-diverting-nvidia-gpus-to-sell-to-megaspeed/ （2026-12-08）。報導全文讀完；起訴書沒有打開。

### 紐約時報控告 SpaceXAI：指 Grok 用它受著作權保護的內容訓練

- 發生什麼事：來自 TechCrunch 2026-12-08 的報導。紐約時報在星期一晚間提告 SpaceXAI，主張 Grok 的訓練用了紐約時報受著作權保護的作品。
  - 紐約時報之前已經告過 OpenAI、Microsoft 與 Perplexity。
  - 報導提到的背景：Anthropic 的合理使用判決，以及它因盜版書籍達成的 $1.5 billion 和解。
- 影響：和我們的產品線沒有直接關係。客戶導入生成式 AI 時法務常問「模型的訓練資料有沒有著作權爭議」，這類訴訟還在增加，答案仍然是看各家供應商的合約怎麼寫保障條款，不是看模型本身。案件結果還要很久。
- 來源：https://techcrunch.com/2026/12/08/the-new-york-times-sues-spacexai-for-allegedly-training-grok-on-its-copyrighted-work/ （2026-12-08）。報導讀了前段；訴狀沒有打開。
