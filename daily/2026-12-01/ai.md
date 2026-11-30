# 全世界 AI 新功能及重大事件｜2026-12-01

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 2 則。

### IBM 發布三款開源 Granite 文件模型：Granite Docling V2、Granite Vision 5.0 4B、Granite Embedding 748M Vision R2，全部採 Apache 2.0 授權

- 發生什麼事：IBM Research 在 2026-11-30 的文章宣布釋出三款直接讀頁面影像的開源模型，都採 Apache 2.0 授權，已放上 Hugging Face。Granite Docling V2 有 500M 與 2B 兩種大小，一次把頁面影像轉成 DocLang 標記（每個元素帶類型、頁面位置與閱讀順序，可以無損轉成 Markdown、HTML 或 JSON）；IBM 寫在九個 benchmark、超過 16,000 頁上，2B 模型得 96.5 分、在一張 H100 上每秒 3.8 頁，500M 模型得 94.9 分、每秒 6 頁，可以用 Hugging Face Transformers、vLLM、mlx-vlm 與 Docling 函式庫執行。Granite Vision 5.0 4B 負責從圖表、複雜表格與表單擷取資料，依使用者給的 schema 回傳 JSON。Granite Embedding 748M Vision R2 直接用頁面影像做檢索，不經 OCR 與切塊，IBM 寫在一張 H200 上每秒 35.3 頁，一百萬頁約八小時編碼完。Hugging Face 上 Docling 團隊的文章寫，DocLang 是 IBM、NVIDIA、Red Hat、ABBYY 與 HumanSignal 在 LF AI & Data 底下成立的工作小組所訂的開放格式；速度更快的 Flash 版本在 Docling for IBM watsonx 與 Docling for IBM watsonx Software 提供。
- 影響：金融與公部門客戶的知識大多在掃描表單、財報、簡報與手冊裡，而且常常不能把文件送到外部雲端。這三款模型小（500M 到 4B）、授權寬鬆、可以自己架，適合地端的文件轉換與 RAG 前處理。分數全部是 IBM 自己測的；Hugging Face 那篇寫的是十個 benchmark、500M 模型每秒 18.49 頁，和 IBM Research 那篇的數字不同（兩篇的測試條件今天沒有比對）。兩篇都沒有提到繁體中文文件的表現，評估時要用客戶自己的文件實測。
- 來源：https://research.ibm.com/blog/new-granite-models-help-agents-put-enterprise-documents-to-work ；https://huggingface.co/blog/ibm-granite/granite-docling-v2-compact-vision-language-models

### GitHub 重做 Copilot code review：Lite 與 Balanced 兩級改成多個小型審查者並行，另外新增 Max 級

- 發生什麼事：GitHub Blog 在 2026-11-30 的文章說明 Copilot code review 的新做法。GitHub 寫，在固定價格下，幾個較小、彼此獨立、使用互補模型的審查者，常常勝過一個用較強模型的審查者；他們用這個想法重做了 Lite 與 Balanced 兩級，並推出新的 Max 級，給風險最高的 pull request 用。文章用機率說明：單一審查者有 60% 機會抓到某個 bug 時，獨立跑兩次，至少一次抓到的機率是 84%，三次是 94%，成本也跟著變成兩倍、三倍；同一個審查者重跑到第三次之後效益遞減，而每個模型有自己的盲點。代價是要等最慢的那個審查者，審查時間會略增。這篇文章今天只讀了前半（原理的部分），各級用哪些模型、怎麼計費沒有讀到。
- 影響：和我們 CI/CD 產品線裡的 GitHub 有關。用 GitHub Copilot 的客戶，pull request 的 AI 審查多了分級可以選。AI 審查抓的是一般程式錯誤，不能取代 Coverity、Black Duck SCA 這類針對安全弱點與相依元件的掃描。
- 來源：https://github.blog/ai-and-ml/github-copilot/more-agents-fewer-blind-spots-inside-github-copilot-code-review/
