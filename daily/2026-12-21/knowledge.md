# 新知識｜2026-12-21

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 2 則：新標準與規範 1 則、新攻擊手法與防禦技術 1 則，今天沒有選到架構與實務、新工具與開源專案、原廠新功能。第一則是 NIST 的 AI 風險管理框架改版草案，客戶寫 AI 治理文件時會引用到；第二則是一種不靠漏洞、靠使用者自己貼指令的散布手法，我們自己上網查資料時就會遇到。每一則實際讀了原文的哪些部分，寫在該則的最後。

### NIST 發布《超級智慧風險管理框架 2.0》初步公開草案：AI RMF 三年來第一次改版，把 AI 代理的身分與最小權限寫進去

- 類別：新標準與規範
- 這是什麼：iThome 2026-12-18 的報導。美國國家標準暨技術研究院（NIST）發布《超級智慧風險管理框架2.0》（SI RMF 2.0）的初步公開草案，文件編號 NIST SP 2400-101。它的前身是 2023 年的 AI 風險管理框架（AI RMF），很多企業與主管機關拿它當 AI 治理的參考架構。這是 2023 年以來第一次改版。
- 原理：
  - 名稱由 AI 改成超級智慧（SI），報導寫依據是今年 9 月的第 14434 號行政命令。
  - 架構沒有大改：保留 Govern、Map、Measure、Manage 四大功能，以及 72 項子類別與原本的編號。仍然是自願採用。
  - 測試、評估、驗證與確認（TEVV）不再是獨立的一個階段，改成在整個生命週期持續進行。
  - 可信任特性由 7 項增為 8 項：公平性獨立成一項，新增「準確與系統性誤差管理」。
  - 草案建議追蹤人員否決 AI 輸出的情況，當成一種衡量。
  - AI 代理的部分：要明確規範它可以執行的工作，做身分管理與最小權限，並保留紀錄。
  - 報導也寫了批評：雲端安全聯盟（CSA）的研究團隊認為，72 項子類別仍然缺少 AI 代理治理的具體指引，例如哪些操作可以自行執行、哪些要人員核准，憑證能不能撤銷、操作能不能中止，以及工具、權限或上游模型有重大變更時應該觸發重新評估。
  - 意見徵詢到 2027年2月8日。
- 用在哪裡：這是草案，不是定案，現在不能當成客戶要符合的規範；但客戶的 AI 治理文件多半參考 AI RMF，改版方向值得先知道。
  - 金融業客戶寫 AI 治理辦法時引用 AI RMF 的，接下來會遇到名稱與特性項目數（7 變 8）的更動；子類別編號沒有變，既有的對照表多半還能用。這一句是我依報導的內容推論的。
  - 「AI 代理要有身分、最小權限、可撤銷的憑證」這一點和我們的產品線有交集：Vault 發短效憑證、到期自動失效，就是「可撤銷」的一種做法。客戶問 AI 代理的憑證怎麼管時可以帶到。
  - 我們自己用 AI 代理處理文件，CSA 提的三個問題（哪些可以自行做、能不能中止、變更後要不要重新評估）可以拿來檢查自己的做法。
  - 只讀了 iThome 的報導，NIST 的草案原文沒有打開；台灣的主管機關會不會跟進，報導沒有寫。
- 來源：https://www.ithome.com.tw/news/181372 （2026-12-18）。讀了報導全文；NIST 的草案原文與 CSA 的評論原文沒有打開。

### SUOMIRAT：用 Rust 寫的後門，靠「請你自己貼上指令」的假驗證頁散布，誘餌放在被入侵的 WordPress 網站

- 類別：新攻擊手法與防禦技術
- 這是什麼：The Hacker News Dec 18, 2026 的報導，內容來自 Elastic Security Labs 的研究（研究人員 Daniel Stepanic 與 Jia Yu Chan，把這一組活動編號為 REF1732）。SUOMIRAT 是一支用 Rust 寫的後門程式。它的散布方式叫 ClickFix：網頁假裝要做驗證或修正錯誤，請訪客自己把一段指令貼到電腦上執行。
- 原理：
  - 誘餌放在被入侵的 WordPress 網站上，由 KongTuke 這個流量導向系統（TDS）投遞。
  - WordPress 網站怎麼被入侵：報導引用 KKAA Solutions 在 2026 年 10 月的說明，是供應鏈攻擊，一家受信任的 widget 供應商的 JavaScript 被改掉。訪客如果是登入中的網站管理員，就替他裝一個名叫「wmedia-optimizer」的惡意外掛，並複製到 must-use plugin 的目錄。
  - ClickFix 的三個步驟：先從「/ue/c/<identifier>」取一個 batch 檔，再用 curl 從「/ue/x/<identifier>」取一個合法的執行檔、從「/ue/b/<identifier>」取 SUOMIRAT。
  - 載入方式：濫用有合法簽章的 Embarcadero 執行檔做 DLL sideloading（讓合法程式載入放在旁邊的惡意 DLL）；loader DLL 解密、解壓之後，把 Rust 寫的 agent 直接映射進記憶體。
  - 報導寫它是 Unit 42 在 2026 年 8 月記錄過的一支 DLL 的演進版；當時用的是 mozglue.dll 搭配 Firefox 的 plugin-container.exe。
  - 功能：操作瀏覽器的 profile、連 C2、watchdog（會偽造父行程）。新增的有 worming 模組、persistence 管理，以及監看 Node.js 的模組，監看的對象是 NodeSnake 與 Interlock RAT，報導寫這和 IBM X-Force 追蹤的 Hive0163 有關。
  - 可以拿來偵測的特徵：mutex 名稱「suomi_com_guard_」與「suomi_wd_guard_」加上電腦名稱；環境變數 SUOMI_WORKER=1、SUOMI_AGENT=1、SUOMI_BROWSER=1。沒有設定檔時用 DGA（演算法產生網域）找 C2。
  - 報導寫感染之後還會載入 MintsLoader。執行模式清單之後的段落我沒有讀。
- 用在哪裡：和我們代理的產品沒有直接關係。有用的是兩件事：ClickFix 這種手法不靠漏洞、靠人自己貼指令；以及網站被入侵的起點是第三方的 JavaScript。
  - 我們自己：工程師查資料時常開各種技術部落格，很多是 WordPress。任何網頁要求「按 Win+R 貼上這段」或「打開終端機貼上這段」都不要照做，這一條可以直接對組內與實習生講。
  - 客戶端：金融業的端點多半有防護軟體，報導列的 mutex 名稱與環境變數可以交給客戶的資安單位比對。完整的入侵指標在 Elastic 的報告，我沒有打開。
  - 官網用 WordPress 又嵌了第三方 widget 的客戶，這一則是供應鏈風險的實例：被改的是供應商的 JavaScript，網站本身沒有漏洞也會中。
  - 只讀了 The Hacker News 報導的前大半，Elastic Security Labs 的報告沒有打開。
- 來源：https://thehackernews.com/2026/12/new-rust-based-suomirat-backdoor-with.html （Dec 18, 2026）。讀了報導的前大半（散布方式、載入方式、功能、WordPress 入侵方式）；執行模式清單之後沒有讀；Elastic Security Labs、Unit 42 與 KKAA Solutions 的原文沒有打開。

