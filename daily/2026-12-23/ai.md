# AI 新聞｜2026-12-23

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 2 則，都是新模型，也都和資安有關：OpenAI 的 GPT-6.2 Cyber，以及 Anthropic 的 Claude Opus 5.6 與 Sonnet 5.6。

### OpenAI 推出資安模型 GPT-6.2 Cyber：自主找漏洞、修補並驗證，同時放寬三款通用模型的資安任務限制

- 發生什麼事：iThome 2026-12-22 的報導。OpenAI 在 12月21日宣布 GPT-6.2 Cyber，是 GPT-6 Cyber 的後繼版本，強化自主的漏洞探索、修補與驗證。
  - 評測：在測「能不能利用已知漏洞在 Chrome 的渲染程序裡執行任意程式碼」的 ExploitBench Plus，成功率 82.7%；Google Gemini Titanium 是 63.5%，Anthropic Claude Mythos 5.2 是 36.5%。這是 OpenAI 自己公布的數字。
  - 自主研究：部分情況下只要給研究目標，模型就自己分析軟體與韌體、找出可利用的漏洞、開發修補程式，並用紅隊測試驗證。
  - 二進位分析：可以直接分析與修補已編譯的軟體與韌體，甚至自己建模擬器重現漏洞；對封閉原始碼的軟體與停止維護的舊系統有用。
  - OpenAI 說在幾週的內部測試裡，已在作業系統、手機、路由器、企業防火牆等產品找到多個重大漏洞。
  - 開放對象：先給部分 Daybreak Red 的客戶，用於經授權的攻擊性資安測試；也可以透過 Amazon Bedrock 使用。
  - 同時放寬 GPT-6.3 Astra、GPT-6 Astra、GPT-6.1 Sol 三款通用模型的資安任務限制；並強化帳號安全與濫用監控，獲授權的使用者也不能做特定的高風險任務。
- 影響：對我們的影響在兩邊：漏洞會被找得更快，修補的時間壓力也更大。
  - 「幾週內在防火牆、路由器找到多個重大漏洞」代表接下來這類設備的安全公告可能變多。這是我的推論，不是報導的說法。
  - 應用安全產品線（Coverity、Black Duck SCA、Seeker）的客戶會問「AI 能找漏洞了，還需要掃描工具嗎」。目前這個模型只開放給少數客戶做授權的測試，不是一般開發流程裡的工具；兩者的定位差異要能講清楚。
  - 評測數字是廠商自己公布的，沒有第三方驗證。
  - 只讀了 iThome 的報導，OpenAI 的公告原文沒有打開。
- 來源：https://www.ithome.com.tw/news/181555 （2026-12-22）。讀了報導全文；OpenAI 的公告原文沒有打開。

### Anthropic 發布 Claude Opus 5.6 與 Sonnet 5.6：沿用阻擋寫漏洞利用程式的分類器，另外新增阻擋 LLM 預訓練研究的分類器

- 發生什麼事：The Hacker News 2026-12-22 的報導。Anthropic 發布 Claude Opus 5.6 與 Sonnet 5.6，稱兩款都比前一代 Opus 5.5、Sonnet 5.5 有大幅進步；時間點在 Google 發布資安模型 Gemini Titanium 的幾天後，和 OpenAI 的 GPT-6.2 Cyber 同時。
  - 資安能力：Anthropic 說兩款模型都有很強的資安能力，所以套用和先前模型相同的分類器，防止模型做「寫漏洞利用程式」這類事。
  - Cyber Verification Program 的 Defense Access 等級：資安分類器的誤判（false positive）至少減少 60%。
  - 排名：依 Artificial Analysis 的 Intelligence Index，Claude Opus 5.6 以 65 分領先，超過 OpenAI GPT-6.3 Astra 與 Gemini 4 Neon。
  - 行為準則：Anthropic 更新了 Claude 的 constitution，加上防止濫用的規範，包括要向相關的負責方回報異常行為，以及做可能有破壞性的動作前先請人確認。
  - Anthropic 的自動化行為稽核：兩款模型在 11 項不當行為的量測中，有 10 項持平或比近期的模型更好。
  - 爭議：新增一個分類器，擋下和大型語言模型預訓練有關的研究（預訓練資料、tokenizer、架構、optimizer、scaling），這類請求會改由 Opus 5.5 處理。Hugging Face 的執行長 Clément Delangue 批評這是很糟的決定，會讓能力更集中在少數人手上。
- 影響：我們日常在用 Claude，這一則有兩件事和工作有關。
  - 資安相關的工作（讀 CVE、寫防禦面的檢查腳本、整理弱點報告）可能碰到分類器。報導說 Defense Access 等級的誤判減少了；我們的帳號是不是這個等級、實際影響多大，我沒有查。
  - 「做有破壞性的動作前先請人確認」和我們對 AI 代理的要求一致；對客戶介紹 Bob 或其他 AI 開發工具時，可以當成業界方向的例子。
  - 預訓練研究被擋的爭議和我們的工作沒有直接關係。
  - 只讀了報導的前五分之一，Anthropic 的公告原文沒有打開；模型的價格與上線的平台報導前段沒有寫到。
- 來源：https://thehackernews.com/2026/12/anthropic-and-openai-launch-new-ai.html （2026-12-22）。讀了報導的前五分之一；Anthropic 的公告原文沒有打開。
