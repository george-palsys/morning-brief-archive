# AI 新聞｜2026-12-21

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 2 則。第一則是 Anthropic 擴大限制用 Claude 做 AI 研究，讀的是 Anthropic 自己的公告。第二則是美國 FAA 航管員對 AI 工具導入方式的吹哨揭露，讀的是 TechCrunch 的短篇報導。

### Anthropic 擴大防護：從下一個 Opus 模型起，Claude 不協助 LLM 預訓練的研究；一般的機器學習與日常寫程式不受影響

- 發生什麼事：Anthropic 2026-12-18 的公告，署名是共同創辦人暨 Responsible Scaling Officer Sam McCandlish。公告說明 Anthropic 要擴大對「用 Claude 做 AI 研究」的限制。預訓練（pretraining）是訓練大型語言模型的第一個、也最花算力的階段。
  - 擋什麼：從下一個 Opus 模型起，封鎖 LLM 預訓練的研究協助。公告列的範圍是 pretraining data、tokenizers、model architectures、optimizers、scaling，不分模型大小。
  - 暫時不擋什麼：多數強化學習（RL）與 kernel 的工作，下一個 Opus 不擋，公告寫未來可能加進來。
  - 不擋什麼：不是 LLM 的機器學習，公告舉的例子有金融模型、推薦系統、防詐。
  - 使用者會看到什麼：被擋時會明白顯示；在 app 裡會自動退回較早的 Claude 模型繼續回答；API 的開發者可以選擇加入這個退回機制。預設對所有使用者生效。
  - 另一層：公告寫，從 Fable 5.2 起訓練上另有調整，限制新模型在預訓練方法、AI 架構、kernels 這幾項的進步，目標是不明顯超過 Claude Opus 5.5 在這方面的能力。
  - 公告承認一件事：6 月曾經上線一項沒有告知使用者的防護，公告寫那是錯的。
  - 理由：公告列的有提高算力效率的方法擴散、危險的模型、失控，以及中國追上。Anthropic 自己內部的研究用模型沒有這些限制。
  - Anthropic 對自己的承諾：把下一次主要的預訓練延後至少六週；測試 14 天的等待期；外部評估者會有接近員工的存取權。公告也表態支持立法，內容是 60 到 90 天的等待期。
  - 公告的結尾我沒有讀完。TechCrunch 在 12-19 有一篇評論性的報導，沒有讀。
- 影響：對我們日常的用法沒有影響：寫安裝文件、SOP、腳本、YAML、查原廠文件，都不在限制範圍內。
  - 會被擋的是「研究怎麼訓練大型語言模型」這一類。我們的客戶裡如果有單位在做自己的 LLM 預訓練研究（學研單位比較可能），用 Claude 協助時會遇到拒絕或退回舊模型。
  - 客戶在 OpenShift AI 上做的事多半是拿現成的模型來用或微調。微調算不算在限制範圍，公告我讀到的部分沒有明寫，不能替客戶下結論。
  - 這是「AI 供應商會依用途限制模型能力」的實例。客戶評估要把哪些工作交給雲端的 AI 服務時，供應商的使用限制會變動，是要列進去的一項。
  - 我們的晨報也是用 Claude 寫的；這一則的內容讀自 Anthropic 自己的公告，是當事人的說法，沒有對照其他來源。
- 來源：https://www.anthropic.com/news/expanding-safeguards-ai-research （2026-12-18）。讀了公告的大部分；結尾沒有讀完；TechCrunch 12-19 的評論報導沒有讀。

### 美國 FAA 航管員向國會提出吹哨揭露：AI 工具 SMART 導入太急，讓航管員「confused and frustrated」

- 發生什麼事：TechCrunch 2026-12-19 的短篇報導。美國聯邦航空總署（FAA）的航管員 Michael Rejent 向國會提出吹哨揭露，指 FAA 導入的 AI 工具 SMART system 是「hasty integration」（倉促整合）。
  - 揭露的內容：這套工具讓同事「confused and frustrated」；今年秋天有多起 SMART 給的建議和現場專家的判斷相反。
  - 他的律師的說法：不否認這類工具可能有好處，但倉促導入增加了工作量與風險。
  - 背景：報導引用 New York Times 的報導，FAA 署長 Bryan Bedford 正在推動讓 AI 接手一部分航管工作，指的是高空的監管。
  - 報導也提到上個月 FAA 的全國性停飛（ground stop）。官方的說法是例行維護，並稱「zero evidence of anything AI-related」。
  - SMART system 是哪一家做的、用的是什麼模型，報導沒有寫。
- 影響：和我們代理的產品沒有直接關係。這是「把 AI 放進不能出錯的作業流程」的實例，客戶（金融業、公部門）談 AI 導入時用得上。
  - 重點不在 AI 準不準，在導入的方式：建議和現場人員的判斷相反時，誰說了算、有沒有紀錄、有沒有回報的管道。今天新知識第一則 NIST 的草案也建議追蹤「人員否決 AI 輸出」的情況，是同一件事。
  - 這是單方面的揭露，FAA 對這份揭露的回應，報導沒有寫。引用時要說明是吹哨者的說法。
  - 只讀了 TechCrunch 的短篇報導，New York Times 的報導與揭露文件沒有打開。
- 來源：https://techcrunch.com/2026/12/19/faa-whistleblower-says-ai-rollout-is-leaving-air-traffic-controllers-confused-and-frustrated/ （2026-12-19）。讀了報導全文（短篇）；New York Times 的報導與吹哨揭露的文件沒有打開。

