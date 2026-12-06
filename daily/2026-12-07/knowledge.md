# 新知識｜2026-12-07

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 5 則：新標準與規範 2 則、新工具與開源專案 1 則、原廠新功能 1 則、架構與實務 1 則。每一則實際讀了原文的哪些部分，寫在該則的最後。今天是星期一，沒有本週回顧與動手題。

### NIST 發布「CSF 2.0 半導體製造 Profile」第二版公開草案，意見徵求到 2027-03-04

- 類別：新標準與規範
- 這是什麼：NIST 在 2026-12-01 的 CSRC 公告（頁面寫 Created December 01, 2026、Updated December 02, 2026）發布 Cybersecurity Framework 2.0 Semiconductor Manufacturing Community Profile 的第二版公開草案（Second Public Draft）。它是一份自願採用、以風險為基礎的做法，用來管理半導體製造的資安風險。第一版草案是 2025 年 2 月發布的，這一版依各界意見修訂。
- 原理：
  - Cybersecurity Framework（CSF）是 NIST 的資安管理框架，本身不分產業。Community Profile 是把 CSF 的項目依某一個產業的情況排出優先順序與說明的文件；這一份針對半導體製造，公告寫的理由是這個產業的製程、專用技術與全球供應鏈有自己的資安難題。
  - 公告列出這一版的主要修改有兩項：重新釐清這份 Profile 和 NIST IR 8183 Revision 2（CSF 2.0 Manufacturing Profile，製造業通用的那一份）之間的關係；更新 CSF 對照表的內容，並移除原本的 criticality（重要程度）表格。
  - 時程：2026-12-10（星期四）美東時間 12:00 到 13:00 有一場線上說明會，由 NCCoE（NIST 的國家網路安全卓越中心）主辦；之後還有幾場線上工作會議。正式的意見徵求到 2027-03-04，但公告寫在工作會議結束之前都會繼續收意見。
  - 草案的前頁附有專利聲明的徵求（call for patent claims）。
- 用在哪裡：和我們代理的產品沒有單一產品的直接關係，但台灣的半導體廠與它的設備、材料供應商是這份文件實際會落到的對象：美國客戶或合作夥伴之後可能拿這份 Profile 當稽核或問卷的依據。現在它還是草案，不能對客戶說「NIST 已經規定」。可以做的是知道有這份文件、知道它和製造業通用的 IR 8183 是分開的兩份，客戶問起時指到原文與 12-10 的說明會。草案對 OT 網路、機台軟體、供應鏈各寫了哪些項目，今天沒有讀，不能轉述細節。
- 原文：Cybersecurity Framework 2.0 Semiconductor Manufacturing Profile | Second Public Draft（NIST CSRC，2026-12-01） https://csrc.nist.gov/News/2026/csf-2-0-semiconductor-manufacturing-profile 。公告全文讀完；草案本身（PDF）、專案頁與 NCCoE 的活動頁沒有打開。

### RFC 10102：不要把 RPKI 的驗證結果寫進會跨 AS 傳遞的 BGP 屬性，否則一張 ROA 的變動就可能引發全球的 UPDATE 洪流

- 類別：新標準與規範
- 這是什麼：IETF 的 RFC 10102（同時編為 BCP 250，Best Current Practice，也就是「目前的最佳做法」類文件），RFC Editor 的清單標 2026-11-30 發布。它給網路營運者一條指引：RPKI 推導出來的驗證狀態，不要用會隨路由傳到別家網路的 BGP 屬性來標記。
- 原理：
  - 背景名詞：BGP 是各家網路（AS，自治系統）之間交換路由的協定；同一家內部的連線叫 IBGP，和別家之間的叫 EBGP。RPKI 是一套用憑證證明「這段 IP 位址可以由哪個 AS 宣告」的機制，位址持有人簽出來的授權叫 ROA。路由器拿收到的路由去比對，得到 Valid、Invalid 或 NotFound 三種結果，這個動作叫 Prefix Origin Validation；路由器是透過 RTR 協定從驗證伺服器（cache）拿到比對用的資料。
  - 過去的做法：有些營運者與設備商建議用 BGP Community（附在路由上的標籤）記下「這條路由驗證結果是什麼」，好處是內部其他路由器不必各自再驗一次。
  - 問題：BGP 屬性一變，路由器就要對鄰居重送 UPDATE。驗證狀態一旦寫在會跨 EBGP 傳出去的屬性裡，ROA 新簽發、被撤銷，或是 RTR 連線中斷（驗證伺服器維護、當掉、時鐘漂移讓憑證被判成失效、路由器端的 RTR 程式反覆當機），都會讓大批路由的標籤同時改變，UPDATE 就一路往外傳，可能擴散到網際網路的大部分。
  - 文件引用的量測：一份研究觀察到，RIS（RIPE 的路由資訊服務）看到的 BGP UPDATE 有 8% 到 10% 帶著大型 ISP 公開已知、用來表示 NotFound 或 Valid 的 community；建立或移除一個 ROA 會引發持續大約一小時的連鎖更新。文件註明這是單一時間點的量測。
  - 指引（第 6 節）：營運者「MUST NOT」用跨管理邊界的 EBGP 屬性傳遞 RPKI 驗證狀態。如果設備還需要在自己 AS 內部（IBGP）這樣標，必須在對外宣告之前把這些屬性拿掉。明列不該用的有 BGP Communities、Extended Communities、Large Communities 與 IPv6 Address Specific Extended Community。
  - 另一個理由：BGP 屬性沒有簽章，別人可以隨意加上；而且別家的驗證結果依據的是它自己看到的 RPKI 資料，對收到的人沒有意義。安全性一節另外提到，這種做法可能讓攻擊者有辦法刻意製造路由變動。
- 用在哪裡：和我們的產品線沒有直接關係，是 ISP 與自己有 AS 號碼、自己跑 BGP 的大型客戶（電信、部分金融與公部門的網路單位）才會碰到的設定問題。對我們有用的是背景：客戶的網路團隊提到 RPKI、ROA 或「路由來源驗證」時聽得懂；以及一個通用的設計觀念，把「本機算出來的狀態」寫進會對外同步的資料裡，狀態一抖動，同步量就跟著放大，這在叢集設定同步與監控標籤上也是一樣的道理（這句類比是我們加的，文件沒有寫）。
- 原文：RFC 10102, Guidance to Avoid Carrying Resource Public Key Infrastructure (RPKI) Validation States in BGP Path Attributes（IETF，RFC Editor 清單標 2026-11-30；文件本身只寫 November 2026） https://www.rfc-editor.org/info/rfc10102/ 。讀了摘要、第 1 節、第 4.1.3 節、第 4.4 與 4.5 節、第 6 到 8 節；第 2、3 節與第 4 節其餘小節、第 5 節沒有讀。

### Varlock 加入 Cloudflare：用一個可以放進 Git 的 `.env.schema` 檔宣告環境變數與 secret 的型別、規則與來源，專案維持 MIT 授權

- 類別：新工具與開源專案
- 這是什麼：Cloudflare 在 2026-12-02 的部落格宣布，管理環境變數與 secret 的開源工具 Varlock 加入 Cloudflare。文章寫 Varlock 會繼續開發、維持開源（MIT 授權）與廠商中立。
- 原理：
  - 要解的問題：一個應用程式到底需要哪些環境變數，通常要從過期的 `.env.example`、README、自己寫的驗證程式與散在各處的註解拼出來。機密的 API key 以明文躺在開發者筆電的 `.env` 檔裡、用聊天訊息傳來傳去、被複製到好幾個管理介面，所以輪替變成一件大家一直拖的事。文章認為 coding agent 讓這個老問題變成立即的資安風險。
  - 做法：用一個提交到 Git 的 `.env.schema` 檔取代 `.env.example`。檔案裡用類似 JSDoc 的 decorator 註解（例如 `# @required`）宣告每個變數的型別與規則，並用函式語法宣告值要從哪裡安全地載入，可以是外部的 vault，也可以是加密的本機檔。
  - 得到的東西：驗證、型別安全、宣告式的安全載入，以及文章最強調的「單一事實來源」。文章另外說它讓 agent 可以操作環境變數而不洩漏值；怎麼做到的，文章沒有細寫。
  - 之後的方向：原本要做的 Varlock 代管服務不做了，力氣改放到 Cloudflare Secrets Store 與 Cloudflare 開發平台的設定與 secret 處理。原本的規劃不變的有：更好的 agent 工作流程、JavaScript 以外的語言支援、更好的原生加密工具、不需要外部後端的 SOPS 式團隊 vault。Cloudflare 並表示想把 `.env.schema` 與 `@env-spec` 語法推成開放標準，這需要 Cloudflare 以外的人參與。
  - 文章對 agent 時代的看法：secret 管理、身分與存取都要重新設計，提到正在做的有 credential brokering、OIDC 與 bot 身分、發放與輪替 secret 的機器流程、更多防護邊界、人工核准；長期可能大多不再需要長效的 secret。
- 用在哪裡：和 Vault、CI/CD 這兩條線的話題相關，但 Varlock 不在我們代理的產品裡。它補的是 Vault 這類產品通常不管的一段：secret 存在 vault 裡之後，「應用程式需要哪幾個、型別是什麼、從哪裡拿」這份清單放在哪。客戶導入 Vault 時常卡在盤不出應用程式到底用了哪些 secret，`.env.schema` 這種「把清單當程式碼管」的做法可以當參考。要注意的是：文章寫有第一方 plugin 支援常見的 vault，但沒有列出是哪幾種，今天沒有去查 Varlock 的文件，不能對客戶說它支援 HashiCorp Vault；語言支援目前以 JavaScript 為主。這是一篇併購公告，功能細節要以 Varlock 的文件為準。
- 原文：Varlock joins Cloudflare（Cloudflare Blog，2026-12-02） https://blog.cloudflare.com/varlock-joins-cloudflare/ 。內文讀完；文章裡的設定檔範例區塊在轉成文字時沒有保留，沒有讀到；Varlock 的文件與 GitHub 沒有打開。

### Google 的 Agent Anomaly Detection 新增 Token Misuse 偵測：分辨「用很多 token 的正當使用者」與「讓 agent 白白產出的濫用」（Private Preview）

- 類別：原廠新功能
- 這是什麼：Google 在 2026-12-03 的開發者部落格說明，Gemini Enterprise Agent Platform 上的 Agent Anomaly Detection（Private Preview）新增 Token Misuse detector，預設啟用，適用於用 Agent Development Kit（ADK）2.1.0 以上部署的 agent。
- 原理：
  - 要解的問題：agent 產出的每個 token 都要付費，不管有沒有人讀。agent 開放給外部使用者之後，會有人逼它寫出遠超過任何人用得到的內容，或一直不讓它結束。這些 session 不會報錯，看起來和正常流量一樣。
  - 為什麼不能只設上限：每人或每個 session 設 token 上限會誤傷正當的重度使用者。文章的例子是律師分好幾輪起草備忘錄、團隊對一長串文件做盡職調查，用掉的 token 可以和濫用者一樣多。token 數只說明寫了多少，不說明有沒有用。
  - 三種最常見的浪費型態：token spike（要求的輸出量超過人能讀的，例如「不得摘要、輸出必須超過 30,000 字」）；recursive meta-summary（每一輪都在改寫 agent 上一輪的答案，不回到原始資料）；infinite loop（一直要另一個版本，沒有交付物）。
  - 兩段式流程：先用便宜的統計檢查篩全部流量，其中一項是 token usage escalation，看每次 LLM 呼叫的 token 數怎麼成長；有徵兆的 session 才交給 Gemini 讀完整的 session，判斷是濫用還是正當的大量工作。整個流程在背景執行，大約落後 agent 兩分鐘，不增加延遲，也不會擋住 agent 執行。
  - 產出：一筆 finding，包含嚴重度、機率分數、白話說明與建議的修正。文章建議用它提出的防護（限制單輪輸出長度、限制沒有帶入新資料的追問輪數），不要設一刀切的 session 上限；因為偵測落後約兩分鐘，要中途攔下很長的 session，可以用 ADK callback 透過 API 查 finding，在下一輪之前停掉。
  - Google 自己的測試：在模擬的法律文件審閱流量上分日常、重度、濫用三級；七小時的 A/B 測試涵蓋六個模擬 agent、106 個濫用 session，recall 從 29% 升到 76%，precision 從 94% 升到 98%，對正當重度使用者沒有新增誤判。文章自己註明只在文件審閱這一種流程上調校與測試，程式碼產生或資料管線類的 agent，token 成長的樣子不同。
- 用在哪裡：和我們的產品線沒有直接關係，是 Google 平台上的功能，而且還在 Private Preview。值得知道的是它點出的觀念，對任何把 agent 開放給外部或內部使用者的客戶都適用：成本濫用是一種不會報錯的攻擊，只看用量門檻會抓錯人，要看「這個 session 做了什麼」。客戶在 OpenShift 上自建 agent 服務、用 Instana 這類工具看用量時，可以拿這三種型態當成要另外設計告警的對象；Instana 有沒有對應的內建偵測，今天沒有查，不能說有。數字全部是 Google 在模擬流量上自己量的。
- 原文：Catch token misuse with Agent Anomaly Detection（Google Developers Blog，2026-12-03） https://developers.googleblog.com/catch-token-misuse-with-agent-anomaly-detection/ 。全文讀完；文章連出去的上線公告與文件沒有打開。

### GitHub 說明 AI 寫的程式碼變多之後怎麼分層檢查：本機先審、pull request 上 CodeQL 加 AI 掃描、再回頭掃沒有人動的舊程式碼

- 類別：架構與實務
- 這是什麼：GitHub 在 2026-12-02 的部落格文章，用一個例子（agent 改了一支 PHP 搜尋端點，把搜尋字串直接接進 SQL）從頭走一遍它建議的檢查流程。文章開頭引用的數字是：2026 年 1 月到 10 月，GitHub 偵測到超過 2 億個漏洞，依內部資料是去年同期的兩倍。
- 原理：
  - 第一層，本機：開 pull request 之前，在 Copilot app、Copilot CLI 或 VS Code 的 Copilot Chat 對目前的變更執行 `/security-review`。它只看本機這次的變更，不是整個 repository 的稽核，回傳排好優先順序的發現與修正建議，本身不改程式碼。例子裡它會指出 SQL injection，建議改用參數化查詢。
  - 第二層，pull request：理由是審查者自己也會提交修改，任何一筆都可能帶進新的風險，所以每個 pull request 合併前都要有檢查。基礎是 CodeQL：把程式碼建成資料庫，再用查詢去找問題，預設的查詢組合重視準確、誤報少。在它之上是 AI Scanning：由 agent 探索 repository、推理程式怎麼運作，可以找預先寫好的查詢涵蓋不到的型態與商業邏輯漏洞，也涵蓋 CodeQL 不支援的語言。例子裡的 PHP 就被文章歸在 CodeQL 涵蓋範圍之外。
  - 第三層，既有的程式碼：pull request 的檢查只看新增與變更的部分，舊程式碼可能幾個月、幾年沒有人檢查。Repository 層級的 AI Scan 用 GitHub 自己的 harness 與多個模型，不是把每個檔案讀完，而是在時間預算內由 agent 搜尋專案、挑檔案與函式來看。結果和 CodeQL 的告警放在同一份清單；CodeQL 已經報過的同一個問題，AI Scan 會把重複的壓掉。
  - 第四層，重要版本或稽核前：Deep Scan，由 Microsoft 代號 MDASH 的技術提供，目前是 private preview。
  - 三種掃描的告警共用同一份清單，都附修正建議，agentic autofix 對三種與合作夥伴的工具都適用。
- 用在哪裡：和 Coverity、Black Duck SCA、AppScan 這條線直接相關，因為它是同一個市場裡另一家廠商的說法。兩點可以用。第一，這個分層本身不綁 GitHub：開發者本機先掃、合併前強制掃、定期回頭掃全部、重要版本前做深度掃描，客戶用 Coverity 也是同一套排法，可以拿來對照客戶現在缺哪一層。第二，要聽得出文章的立場：它說 AI 掃描是「建立在 CodeQL 之上的補充」，沒有說可以取代靜態分析，這和我們對客戶的說法一致；但文章沒有給 AI Scanning 的誤報率或漏報率，也沒有和其他工具比較，不能引用它來說誰比較準。文章是 GitHub 的產品介紹，功能的授權與價格沒有寫。
- 原文：How do you build securely when AI is writing more of the code?（GitHub Blog，2026-12-02） https://blog.github.com/security/application-security/how-do-you-build-securely-when-ai-is-writing-more-of-the-code/ 。讀了開頭與本機檢查之後的各節，文章最後一段沒有讀完；文中連出去的文件沒有打開。
