# 深入主題｜2026-12-31

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

## 2／9 軟體供應鏈與應用安全：一份公告 30 個 CVE、三個 npm 套件：相依套件的漏洞公告怎麼讀

今天是第二輪的第二篇深入主題，接著昨天的主題線 1，輪到主題線 2。上一次寫這條主題線是 2026-12-22（SLSA 的 build provenance）。

### 為什麼現在看

- 本主題線的四個產品今天都沒有新的版本或公告：Black Duck SCA 仍是 2026.11.0，Coverity 仍是 2026.12.0，Seeker 仍是 2026.5.1，Software Risk Manager (SRM) 的 release notes 要登入才看得到，列為無法確認。所以這篇寫原理，例子用今天別的產品的公告。
- 今天剛好有兩份很典型的公告：WebSphere 的 Java SDK 公告（13 個 CVE）與 Bob Premium Package for DevSecOps 的公告（30 個 CVE）。2026-12-28 的 GCM 公告是 36 個。客戶看到這種數字，第一個反應通常是「這個產品漏洞很多」。這篇要講的是這個數字該怎麼讀。
- 先講清楚：以下「怎麼讀」是我整理的讀法，不是 IBM 或 Black Duck 的說法。例子裡的事實都來自公告本身。

### 核心機制

**一、這類公告的結構**

- 公告的標題是產品，但裡面的每一個 CVE 都屬於一個第三方函式庫。Bob 這一份的 30 個 CVE，我用程式從公告文字整理出來是：node-tar 26 個、minimatch 3 個、glob 1 個。
- 三個都是 Node.js 生態系很底層的套件：node-tar 解壓縮 tar 檔，minimatch 把檔名樣式轉成正規表示式，glob 用樣式找檔案。很多工具不是直接用它們，而是透過別的套件間接帶進來。
- 公告的分數來源欄寫的是 GitHub（security-advisories@github.com），不是 IBM。也就是說，分數是替「函式庫本身」評的，不是替「這個函式庫在 Bob 的套件裡」評的。
- 受影響的是產品的三個版本（1.0.0、1.0.1、1.0.2），修正是一個版本（1.0.3）。

**二、CVE 的數量為什麼不等於風險**

- 一個函式庫升一個版本，可能一次關掉很多個 CVE。node-tar 的 26 個，公告的說明大多寫「8.0.0 之前」受影響；對使用者來說這比較接近「一次升級」，不是 26 件事。
- 同一個根本原因常常拆成好幾個編號。node-tar 這一批的類型集中在幾類：惡意壓縮檔耗盡記憶體或 CPU、PAX 標頭解析、符號連結讓檔案解到目的資料夾之外、解壓縮卡住。
- 函式庫有漏洞，不代表產品裡走得到那段程式。要觸發 node-tar 的漏洞，得有人讓工具去解一個惡意的 tar 檔；要觸發 minimatch 的，得讓工具去編譯一個惡意的樣式。產品有沒有這樣的入口，公告沒有寫。
- 所以讀的順序建議是：先數「幾個套件」，再看「幾個修正版本」，最後才看個別的 CVE。Bob 這一份是 3 個套件、1 個修正版本。

**三、分數怎麼看**

- 同一個 CVE，不同來源給的分數可以不一樣。今天查證的 CVE-2026-140008（minimatch）：GitHub 給 CVSS 4.0 的 8.7，Red Hat 給 CVSS 3.1 的 7.5（Important），NVD 還在 Awaiting Analysis、沒有自己的分數。
- CVSS 4.0 與 3.1 是不同版本的算法，數字不能直接比大小。
- 分數講的是「被利用時多嚴重」，不是「多可能被利用」。後者看 EPSS 與 CISA KEV：這一個的 EPSS 是 0.00837，不在 KEV。
- 阻斷服務類的漏洞分數可以很高（這一個是 8.7），但後果是服務停掉，不是資料被拿走。對開發工具來說，影響和對外服務不一樣。這一句是我的判斷。

**四、軟體組成分析（SCA）回答的是哪一個問題**

- 原廠的公告回答：「我這個產品帶到哪些有漏洞的函式庫，升到哪一版會修」。客戶只要照著升版。
- SCA 回答的是另一個方向：「我自己寫的應用程式帶到哪些函式庫，其中哪些有漏洞」。同樣是 node-tar、minimatch、glob，客戶自己的 Node.js 專案很可能也有，而且多半是間接相依。
- 所以今天這份公告對客戶有兩層意思：第一層是 Bob 的套件要升版；第二層是同一批漏洞在客戶自己的程式裡有沒有，那是 SCA 與 SBOM 的事。
- 間接相依是難處：專案的 package.json 裡看不到 minimatch，它是被別的套件帶進來的。要看鎖定檔（lock file）或 SBOM 才查得到。

**五、今天另一份公告的對照**

- WebSphere 的公告（node/7302928）是另一種型態：13 個 CVE 都在同一個元件（IBM Java SDK），修正是換一版 SDK。公告自己寫了「might affect some configurations」，並且提醒在隨附的 Java 上跑自己程式碼的客戶要自行評估。
- 這種「執行環境」的漏洞和「函式庫」的漏洞有一個差別：執行環境的漏洞，客戶的應用程式也會走到，所以公告才會要客戶自己評估。
- 兩份公告的共同點：都沒有暫時措施，修正都是升版。

### 和我們產品線的關係

- 先說限制：以下的對應都是我的理解。Black Duck SCA、Coverity、Seeker、SRM 的文件我今天都沒有查，四個產品對 npm 間接相依的支援細節不在這篇的範圍。
- Black Duck SCA：這條主題線裡和今天例子最直接相關的產品。它做的就是第四點講的事：找出應用程式帶到的開源元件與已知漏洞。客戶 POC 時可以拿今天這三個套件當測試題：專案裡有沒有 node-tar、minimatch、glob，版本是多少，是直接還是間接相依。
- Coverity 與 Seeker：做的是客戶自己寫的程式碼的分析（靜態與互動式），不是第三方元件的已知漏洞清單。今天的例子和它們關係不大，不硬湊。
- SRM：把各種掃描工具的結果彙整在一起排優先順序。「30 個 CVE 其實是 3 個套件、1 次升級」這種歸併，是彙整工具該幫忙做的事；SRM 實際怎麼歸併，我沒有查。
- 我們是代理商：這篇可以用在向客戶說明原廠公告，以及 POC 的測試項目設計。客戶的程式要不要升版、怎麼升，是客戶與開發團隊的決定。

### 原文

- IBM Security Bulletin，Multiple Vulnerabilities in IBM Bob Premium Package for DevSecOps（2026-12-30）：https://www.ibm.com/support/pages/node/7303142
- IBM Security Bulletin，Multiple Vulnerabilities in IBM Java SDK affect IBM WebSphere Application Server and WebSphere Application Server Liberty due to Nov 2026 CPU plus deferred CVE（2026-12-29）：https://www.ibm.com/support/pages/node/7302928

讀了兩份公告。CVE 的套件分類是我用程式從公告文字整理的；逐一查證的只有 CVE-2026-140008 與 WebSphere 公告的五個。node-tar、minimatch、glob 的 GitHub 公告，以及 Black Duck 四個產品的文件都沒有打開。
