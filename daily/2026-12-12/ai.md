# AI 新聞｜2026-12-12

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 5 則，都和我們的產品線沒有直接關係。依序是 Anthropic 的 AI 研發風險更新報告、Mozilla 用 GPT-6 Cyber 找 Firefox 漏洞的案例、Microsoft MAI Code 2.1 的第三方評測、Gemini in Chrome 自動套用 skill、AWS 開源 NeptuneMemory。

### Anthropic 的 AI 研發風險更新報告：內部模型 Model 7 首次觸發「自動化 AI 研發」門檻，進步速度估計是 2025 年 10 月以前的 2.17 倍，下一代模型的預訓練延到明年 1 月

- 發生什麼事：Anthropic 在 2026-12-10 發布 AI 研發風險的更新報告，iThome 在 2026-12-11 報導。
  - Anthropic 最新的內部模型 Model 7，是第一個觸發該公司負責任擴展政策（Responsible Scaling Policy）裡「自動化 AI 研發」安全門檻的模型。
  - 門檻有兩個條件：AI 能以有競爭力的成本完全取代公司的研究科學家與研究工程師；或 AI 整體能力的進步速度倍增，而且自動化 AI 研發很可能是重要原因。Anthropic 認為現在符合第二個。
  - 估計值：目前的進步速度是 2025 年 10 月以前的 2.17 倍。Anthropic 也說很難精確量化 AI 自己對這個加速的貢獻。
  - 觀察到的變化：最近幾個月 AI 已經能自己提出研發構想、執行實驗並驗證成果，人只需要給大方向或審查結果。Anthropic 沒有公開具體案例。
  - 風險評估：自動化 AI 研發的災難性風險，從今年 8 月評的「低」改成「不確定」。顧慮之一是很難防止高階駭客偷走模型權重。
  - 因應：原定今年 11 月開始的下一代前沿模型預訓練延到明年 1 月；調派超過 100 名技術人員做安全相關研究。
  - 試行的新規定：每個突破既有能力上限的新模型，完成訓練後 14 天內不得用在提升下一代模型能力的研發，但可以用在資安與對齊這類安全研究。
- 影響：和我們代理的產品沒有直接關係。對客戶的意義是模型能力的進步在加快，而且供應商自己把風險評估往上調。金融業客戶訂 AI 使用規範時，「模型每幾個月就明顯變強」要當成前提，資安上要假設攻擊方的工具也以同樣的速度進步。這些數字是 Anthropic 自己的估計。
- 來源：https://www.ithome.com.tw/news/181232 （2026-12-11）。讀了 iThome 的報導全文；Anthropic 的新聞頁有列出 Dec 10, 2026 的這份風險報告，報告原文沒有打開。

### Mozilla 用 OpenAI 的 GPT-6 Cyber 在約三週內找到 146 個 Firefox 的 bug，其中 17 個是高嚴重度

- 發生什麼事：OpenAI 在 2026-12-11 刊出的客戶案例。Mozilla 用 GPT-6 Cyber 建了一套 agent 流程，在目前的 Firefox 程式碼上找新的漏洞。
  - 結果：約三週的實測找到 146 個 bug，其中 17 個是高嚴重度。
  - 流程：agent 檢查 Firefox 的程式碼，用 Mozilla 既有的 fuzzing 工具測試可疑的地方，產出可以重現的測試案例與建議的修正。
  - 驗證過的發現進入 Mozilla 的工程審查：瀏覽器工程師評估證據、寫最後的修補，再由另一位工程師審查後才合併。
  - 實作：圍繞著 Mozilla 資安研究人員原本就在用的測試工具，外面包一層很薄的 Python，透過 Codex SDK 做協調。
  - 案例頁另外寫：Mozilla 的資安計畫在 2026 年找到並修掉的 bug，大約是 2025 年的 8 倍（Mozilla 10 月公布的數字）。
- 影響：和我們代理的產品沒有直接關係，但和 Coverity、Black Duck 這條 AppSec 產品線的定位有關。值得注意的是做法：模型找到的東西要經過既有的 fuzzing 工具重現，再由工程師審查才合併，不是模型說有就算。客戶問「AI 找漏洞會不會取代靜態分析工具」時，這個案例顯示的是兩者接在一起用。這是廠商自己的案例頁，數字沒有第三方驗證。
- 來源：https://openai.com/business/customer-stories/mozilla-firefox-security （2026-12-11）。讀了案例頁的開頭與流程說明的第一段；後面的細節沒有讀完；Mozilla 自己的說明沒有找。

### Microsoft 自研的程式開發模型 MAI Code 2.1：Artificial Analysis 的 Coding Agent Index 拿到 53 分，和最高推理強度的 GPT-6.2 Astra 同分，每項任務的費用約十分之一

- 發生什麼事：第三方評測機構 Artificial Analysis 在 2026-12-10 公布 MAI Code 2.1 的評測結果，iThome 在 2026-12-11 報導。
  - Coding Agent Index 綜合三項基準：軟體工程、終端機操作、程式碼庫問答。MAI Code 2.1 拿到 53 分，前一版是 39 分。
  - 同分的 GPT-6.2 Astra 用的是最高推理強度。測試工具分別是 GitHub Copilot CLI 與 Codex。
  - 分項：終端機操作從 27% 升到 54%，仍低於 GPT-6.2 Astra 的 64%；軟體工程從 34% 升到 39%；程式碼庫問答從 56% 升到 68%，高於 GPT-6.2 Astra 的 55%。
  - 成本：MAI Code 2.1 每項任務平均 37.2 分鐘、用 1,040 萬個 token；GPT-6.2 Astra 是 25.1 分鐘、467 萬個 token。換算的平均任務費用是 0.52 美元與 5.12 美元。
  - GPT-6.2 Astra 用次高推理強度也是 53 分，平均任務費用 3.20 美元。
  - 費用的前提：Artificial Analysis 用的是前一版 MAI Code 2 目前的優惠價；GitHub 公布的定價寫 MAI Code 2 的收費從 2027 年 5 月 17 日起加倍。
- 影響：和我們代理的產品沒有直接關係，和 IBM Bob 是同一類工具，客戶比較 coding agent 時會拿這類數字來問。要提醒的是三點：這是單一評測機構的結果；便宜是用優惠價算的，而且明年 5 月會加倍；MAI Code 2.1 比較慢、用的 token 比較多。IBM Bob 在這個指數上的分數今天沒有查。
- 來源：https://www.ithome.com.tw/news/181250 （2026-12-11）。讀了 iThome 報導的主要段落；Artificial Analysis 的原始頁面沒有打開。

### Gemini in Chrome 會自動套用使用者存好的 skill：判斷和目前的網頁與工作有關就直接用，不用每次下指令

- 發生什麼事：Google 在 2026-12-10（星期四）宣布，TechCrunch 同一天報導。skill 是可以重複使用的一組指示，用來教 Gemini 用一致的方式做某件事。
  - 自動套用：Gemini in Chrome 判斷某個存好的 skill 和目前的網頁與手上的工作有關時，會自動用它。
  - Google 舉的例子：存了一個「照我的寫作範本起草內容」的 skill，之後請 Gemini 起草 email 就會自動套用；存了家人的飲食限制，規劃晚餐時 Gemini 會自動提醒哪個食譜不適合。
  - 每個 skill 可以個別開關自動套用；也仍然可以自己輸入來執行任何一個 skill。
  - 另外兩項：可以直接和 Gemini 對話來建立 skill，Gemini 會反問釐清；可以在指示旁邊附上參考檔案。
- 影響：和我們代理的產品沒有直接關係。對企業客戶的提醒：瀏覽器裡的 AI 開始在使用者沒有明確下指令的情況下自己決定做事，而且會讀當下的網頁內容。員工用 Chrome 開內部系統或網路銀行後台時，頁面內容會不會被送去判斷，是資安單位要先問清楚的；企業版 Chrome 能不能用政策關掉這個功能，報導沒有寫，今天沒有查。
- 來源：https://techcrunch.com/2026/12/10/gemini-in-chrome-can-now-automatically-apply-saved-ai-skills/ （2026-12-10）。讀了報導的前半段；Google 的官方部落格沒有打開。

### AWS 開源 NeptuneMemory：給 AI agent 的長期記憶，用圖形資料庫存專案的決策與規則，透過 MCP 讓不同的開發工具共用

- 發生什麼事：AWS 在 2026-12-10 開源 NeptuneMemory，iThome 在 2026-12-11 報導。
  - 要解決的問題：團隊用 Markdown 檔保存專案背景與開發規則，成員用不同的 AI 工具時要各自同步這些檔案。
  - 做法：用 Amazon Neptune Analytics 圖形資料庫存專案知識，把決策、理由、佐證資料與衍生的規則建立關聯。agent 用語意搜尋找到和目前任務有關的知識，再沿著關聯看當初決策的依據。
  - 支援的工具：Kiro CLI、Claude Code、Codex、Cursor 等相容 MCP 的工具。Kiro CLI 與 Claude Code 整合後會自動保存每輪對話與工具呼叫紀錄；Codex 目前要手動設定 MCP 連線。
  - agent 可以把解決問題的方法整理成可重複使用的作業程序，系統保存版本；用過之後可以記錄結果並評分，評分高的在搜尋結果裡排前面。
  - AWS 內部測試：和載入記載相同知識的 Markdown 檔相比，提供給模型的 token 數量最低可以降到八十分之一。
  - 授權是 Apache 2.0，部署在使用者自己的 AWS 帳號。間歇使用的可以選 Neptune Graph Sessions，閒置 15 分鐘後自動停止運算，只收儲存費用。
- 影響：和我們代理的產品沒有直接關係。和 IBM Bob 這類 coding agent 的使用方式有關：團隊的規則與決策要怎麼讓 agent 記得，目前多半靠 Markdown 檔，這是另一種做法。限制是它要用 AWS 的 Neptune，離線環境與不能上公有雲的金融業客戶用不了；八十分之一是 AWS 自己的測試數字。
- 來源：https://www.ithome.com.tw/news/181226 （2026-12-11）。讀了 iThome 的報導全文；AWS 的公告與 GitHub 上的原始碼沒有打開。

