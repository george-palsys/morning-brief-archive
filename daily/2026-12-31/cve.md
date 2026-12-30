# CVE 重大新聞｜2026-12-31

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 3 則，都沒有標【與我們的產品線相關】：CISA KEV 兩天新增 12 筆、Citrix NetScaler 的漏洞被大規模掃描利用（台灣在有漏洞端點最多的地區之列）、Apache 軟體基金會經 Apache Syncope 的示範站被入侵。這三則寫出編號的 14 個 CVE 都查了 Red Hat、NVD、CISA KEV、EPSS（12/31 02:12 查）。

我們產品自己的安全公告今天有兩份：WebSphere 的 Java SDK 公告 node/7302928 與 Bob Premium Package for DevSecOps 的公告 node/7303142，寫在[產品動態](products.md)，那裡寫出編號的 6 個 CVE 也都查了同樣四個來源。

CISA KEV 今天讀到的是 catalogVersion 2026.12.30，共 1882 筆，比昨天（2026.12.28，1870 筆）多 12 筆：4 筆 2026-12-29 加入，8 筆 2026-12-30 加入。

### CISA KEV 兩天新增 12 筆：Trellix HX、VMware vCenter、PaperCut、GLPI、Nu Html Checker、CAREL，多數 1月1日或 1月2日到期

- 發生什麼事：CISA 的已知遭利用漏洞清單（KEV）今天讀到 catalogVersion 2026.12.30，共 1882 筆，比昨天（2026.12.28，1870 筆）多 12 筆。4 筆是 2026-12-29 加入，8 筆是 2026-12-30 加入。
  - 2026-12-29 加入的 4 筆（期限 2027-01-01）：
  - CVE-2026-161211：Nu.Validator（W3C 的 HTML 檢查器用的程式）。不用登入的遠端攻擊者送一份惡意的 schema 給檢查服務，可以用執行服務的帳號執行任意指令。
  - CVE-2026-52728：GLPI 的外掛 GenericObject。有權限修改物件類型的已登入使用者，可以把 PHP 程式碼注入產生出來的語系檔，在網頁伺服器上執行。
  - CVE-2020-15175：GLPI 本體（Teclib）。不用登入的遠端攻擊者可以讓保護 files 資料夾的 .htaccess 被移除，紀錄檔與使用者的 session 等敏感檔案可能因此外露。這是 2020 年的編號。
  - CVE-2026-149358：CAREL 的 boss 系列監控主機（管理冷凍空調設備用的）。內建的特權帳號用的是猜得到的密碼，連得到網頁管理介面的人可以拿到管理權限。
  - 2026-12-30 加入的 8 筆：
  - CVE-2026-107105、CVE-2026-13403、CVE-2026-107101：Trellix HX Console（端點安全產品的管理主控臺），期限 2027-01-02。三個分別是：繞過授權把任意檔案上傳到安全內容的更新目錄；不用登入的 PDF 產生端點有伺服器端請求偽造、可以執行任意指令；偽造 Host 標頭繞過身分驗證。清單寫這三個可以串在一起用。
  - CVE-2026-149566：Broadcom VMware vCenter，期限 2027-01-02。sendmail 流程有作業系統指令注入，有管理權限的已登入攻擊者可以在 vCenter 上執行任意指令。2026-12-30 的晨報在新知識寫過 vCenter 的漏洞被利用，當時沒有寫編號。
  - CVE-2026-94182、CVE-2026-160619：PaperCut NG/MF 與 PaperCut MF（列印管理軟體），期限 2027-01-02。前一個是 Release Station 的 XML-RPC 功能驗證太弱，不用登入就能拿到有效的驗證權杖；後一個是反序列化，能把檔案放到特定位置的攻擊者可以用應用程式伺服器的權限執行程式碼。
  - CVE-2026-160616、CVE-2026-160618：PaperCut NG/MF 與 PaperCut MF，期限 2027-01-13。前一個是外部 API 的權限控管太粗，一般使用者可以改受限制的設定；後一個是檔名或路徑可被控制，有特權的攻擊者可以寫檔到應用程式伺服器帳號寫得到的位置。
  - 以上是 KEV 清單上的說明。
- 受影響版本：KEV 清單不寫版本。各家原廠的公告今天都沒有打開，受影響的版本不寫。
- 嚴重度：12 筆的分數見下面的查證。幾個要注意的：
  - Trellix 的三筆：原廠給 CVSS 4.0 的 9.2、10.0、9.2。
  - CVE-2026-161211（Nu.Validator）：GitHub 給 9.8，NVD 的狀態是 Analyzed。
  - CVE-2020-15175（GLPI）：GitHub 給 7.4，NVD 給 9.1，兩邊不一致。The Hacker News 與 SecurityWeek 引用的數字也不同，照來源各自寫。
  - CVE-2026-149566（vCenter）：VMware 給 CVSS 3.1 的 7.2。分數不算最高，因為要先有管理權限。
  - CVE-2026-149358（CAREL）：NVD 今天查不到這一筆，也沒有 EPSS 分數；只有 KEV 清單上的說明。
- 是否已有修補：KEV 的要求是依原廠指示套用緩解措施。各家的修補版本，原廠公告今天沒有打開，不寫。
- 攻擊現況：12 筆都在 KEV 上，代表 CISA 有證據顯示已被利用。12 筆的「已知用於勒索軟體」欄位都是 Unknown。
  - The Hacker News 的報導提到：W3C 在 12月19日到 20日遭入侵，入口是 Nu Html Checker。
  - CVE-2020-15175 今天的 EPSS 是 0.69753，是 12 筆裡最高的。
- 影響：12 筆都不是我們代理的產品，所以沒有標【與我們的產品線相關】。
  - VMware vCenter 是客戶環境裡最常見的一項：我們代理的 OpenShift、Rancher、NKP 之外，很多客戶的虛擬化平台還是 vSphere。這一筆要有管理權限才能利用，重點是 vCenter 管理帳號的保護與修補。
  - Trellix HX 是端點安全產品。資安產品的管理主控臺被打穿，攻擊者可以動到安全內容的更新；金融業客戶有用的要優先處理。台灣有沒有客戶在用，我不知道。
  - PaperCut 是辦公室常見的列印管理軟體，2026-12-26 的晨報寫過它的漏洞；今天是進了 KEV。
  - GLPI 是開源的 IT 資產與服務臺系統。CVE-2020-15175 是六年前的編號，現在才被列入，代表還有沒修的在被打。
  - 期限是對美國聯邦機關的要求，對台灣的客戶沒有約束力，可以當成修補優先順序的參考。
  - 另外提醒：KEV 上有三筆的期限是今天 2026-12-31（SonicWall SMA1000、Movable Type、Rocket Terminal Emulator，2026-12-30 寫過），兩筆是明天 2027-01-01（Acronis Backup，2026-12-20 寫過）。今天只提名稱。
- 來源：https://www.cisa.gov/known-exploited-vulnerabilities-catalog （catalogVersion 2026.12.30；4 筆 2026-12-29 加入，8 筆 2026-12-30 加入）；https://thehackernews.com/2026/12/cisa-flags-4-actively-exploited-flaws.html （2026-12-30）；https://www.securityweek.com/cisa-urges-immediate-patching-of-seven-exploited-vulnerabilities/ （2026-12-30）。讀的是 KEV 的 JSON 清單與兩篇報導；各家原廠的公告沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-161211：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Analyzed，CNA（security-advisories@github.com） 的 CVSS 3.1 9.8，CWE-73、CWE-94；KEV：已列入（加入 2026-12-29，到期 2027-01-01，catalogVersion 2026.12.30）；EPSS：0.06258，百分位 0.93960（分數日期 2026-12-30）（12/31 02:12 查）
  - CVE-2026-52728：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Analyzed，CNA（security-advisories@github.com） 的 CVSS 4.0 8.9、NVD 的 CVSS 3.1 7.2，CWE-78、CWE-94；KEV：已列入（加入 2026-12-29，到期 2027-01-01，catalogVersion 2026.12.30）；EPSS：0.02113，百分位 0.82953（分數日期 2026-12-30）（12/31 02:12 查）
  - CVE-2020-15175：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Analyzed，CNA（security-advisories@github.com） 的 CVSS 3.1 7.4、NVD 的 CVSS 3.1 9.1，CWE-552；KEV：已列入（加入 2026-12-29，到期 2027-01-01，catalogVersion 2026.12.30）；EPSS：0.69753，百分位 0.99400（分數日期 2026-12-30）（12/31 02:12 查）
  - CVE-2026-149358：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：查無這一筆（API 回 totalResults 0）；KEV：已列入（加入 2026-12-29，到期 2027-01-01，catalogVersion 2026.12.30）；EPSS：尚無分數（12/31 02:12 查）
  - CVE-2026-107105：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Undergoing Analysis，CNA（trellixpsirt@trellix.com） 的 CVSS 4.0 9.2，CWE-288；KEV：已列入（加入 2026-12-30，到期 2027-01-02，catalogVersion 2026.12.30）；EPSS：0.00798，百分位 0.58412（分數日期 2026-12-30）（12/31 02:12 查）
  - CVE-2026-13403：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Undergoing Analysis，CNA（trellixpsirt@trellix.com） 的 CVSS 4.0 10.0，CWE-918；KEV：已列入（加入 2026-12-30，到期 2027-01-02，catalogVersion 2026.12.30）；EPSS：0.00679，百分位 0.54019（分數日期 2026-12-30）（12/31 02:12 查）
  - CVE-2026-107101：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Undergoing Analysis，CNA（trellixpsirt@trellix.com） 的 CVSS 4.0 9.2，CWE-290；KEV：已列入（加入 2026-12-30，到期 2027-01-02，catalogVersion 2026.12.30）；EPSS：0.00808，百分位 0.58717（分數日期 2026-12-30）（12/31 02:12 查）
  - CVE-2026-149566：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Awaiting Analysis，CNA（security@vmware.com） 的 CVSS 3.1 7.2，CWE-78；KEV：已列入（加入 2026-12-30，到期 2027-01-02，catalogVersion 2026.12.30）；EPSS：0.01263，百分位 0.71444（分數日期 2026-12-30）（12/31 02:12 查）
  - CVE-2026-94182：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Undergoing Analysis，NVD 上的另一個來源（eb41dac7） 的 CVSS 4.0 9.3，CWE-1390；KEV：已列入（加入 2026-12-30，到期 2027-01-02，catalogVersion 2026.12.30）；EPSS：0.00760，百分位 0.57110（分數日期 2026-12-30）（12/31 02:12 查）
  - CVE-2026-160619：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Undergoing Analysis，NVD 上的另一個來源（eb41dac7） 的 CVSS 4.0 9.2，CWE-502；KEV：已列入（加入 2026-12-30，到期 2027-01-02，catalogVersion 2026.12.30）；EPSS：0.01479，百分位 0.75516（分數日期 2026-12-30）（12/31 02:12 查）
  - CVE-2026-160616：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Undergoing Analysis，NVD 上的另一個來源（eb41dac7） 的 CVSS 4.0 7.1，CWE-1220；KEV：已列入（加入 2026-12-30，到期 2027-01-13，catalogVersion 2026.12.30）；EPSS：0.00540，百分位 0.46749（分數日期 2026-12-30）（12/31 02:12 查）
  - CVE-2026-160618：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Undergoing Analysis，NVD 上的另一個來源（eb41dac7） 的 CVSS 4.0 5.9，CWE-73；KEV：已列入（加入 2026-12-30，到期 2027-01-13，catalogVersion 2026.12.30）；EPSS：0.00613，百分位 0.50770（分數日期 2026-12-30）（12/31 02:12 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 20 個 CVE 都查了 Red Hat 的 CVE 資料，1 個有資料，19 個回 404。

### Citrix NetScaler 的身分驗證繞過漏洞被大規模掃描利用：9,337 個端點裡 98 個有漏洞，台灣在最多的幾個地區之列

- 發生什麼事：The Hacker News 2026-12-30 報導 SOCRadar 的發現：有人在 12月24日對 69 個國家的 9,337 個 Citrix NetScaler 端點做大規模掃描，利用的是 CVE-2026-19490。
  - 結果：98 個端點有漏洞；其中 94 個在一輪八秒的執行裡回傳了有效的 session cookie，也就是攻擊者不用帳號密碼就拿到登入後的身分。
  - 時間：第一次掃描在 06:45（UTC），07:03 完成。攻擊者的工作目錄對外開著，SOCRadar 從裡面看到用俄文寫的報告。
  - 有漏洞的端點主要在：德國、台灣、香港、奧地利、法國、西班牙、瑞士、南韓、阿拉伯聯合大公國。這是報導列的順序。
  - 後續：攻擊者挑了六臺閘道往下做，想用另一個漏洞拿 root，報導說沒有成功。另有兩臺閘道被用來轉送對外的請求（測試不用用戶端的 VPN 功能）。
  - 另一家的感測器記到 19 個 IP 的 67 次嘗試。
  - 報導另外提到的幾個漏洞編號，今天沒有查證，不寫。
- 受影響版本：報導沒有列版本，只寫這個漏洞在 2026 年 8 月已經修補。Citrix 的公告今天沒有打開，版本不寫。
- 嚴重度：報導寫 CVSS 9.3。NVD 的狀態是 Analyzed：原廠給 CVSS 4.0 的 9.3，NVD 給 CVSS 3.1 的 9.8。
- 是否已有修補：有，報導寫 2026 年 8 月修補。
  - 只更新還不夠的情況：設備在修補之前如果已經被拿走 session，更新之後舊的 session 要不要另外清掉，報導我讀到的部分沒有寫；Citrix 的公告沒有打開，不推測。
- 攻擊現況：已經被利用。CISA KEV 已列入；今天的 EPSS 是 0.74238。
  - 這一次是修補出來四個月後的掃描，98 個端點還沒有更新。
- 影響：Citrix NetScaler 不是我們代理的產品，所以沒有標【與我們的產品線相關】。但台灣在有漏洞端點最多的地區之列，值得提醒客戶。
  - NetScaler 在台灣的金融業與公部門很常見，用在負載平衡與遠端存取（VPN 閘道）。客戶有的話，先確認 8 月的修補有沒有上。
  - 報導沒有列台灣有幾個端點，也沒有列是哪些單位。
  - 閘道類的設備被拿到 session，等於攻擊者以員工的身分進到內網。這和 F5、SonicWall 這類設備的風險是同一類。
  - 只讀了 The Hacker News 的報導，SOCRadar 的原文與 Citrix 的公告沒有打開。
- 來源：https://thehackernews.com/2026/12/hacker-exploits-critical-citrix.html （2026-12-30）。讀了報導；SOCRadar 的原文與 Citrix 的公告沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-19490：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Analyzed，NVD 上的另一個來源（50a63c94） 的 CVSS 4.0 9.3、NVD 的 CVSS 3.1 9.8，CWE-288；KEV：已列入（加入 2026-09-09，到期 2026-09-12，catalogVersion 2026.12.30）；EPSS：0.74238，百分位 0.99508（分數日期 2026-12-30）（12/31 02:12 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 20 個 CVE 都查了 Red Hat 的 CVE 資料，1 個有資料，19 個回 404。

### Apache 軟體基金會被入侵：入口是公開的 Apache Syncope 示範站，預設附帶的連接器讓管理員可以執行指令

- 發生什麼事：The Hacker News 2026-12-30 報導：Apache 軟體基金會（ASF）在 12月8日發現入侵，入口是 Apache Syncope（開源的身分管理系統）的公開示範站。
  - 示範站本來就把管理員的帳密給試用的人。問題是 Syncope 預設附帶一個 ConnId CMD 連接器，管理員可以透過它在主機上執行指令。這個問題的編號是 CVE-2026-149407。
  - 處理：示範站已經下線，相關的憑證已經更換。
  - ASF 的說法：「We do not believe any ASF project's source code or releases were affected」，也就是不認為有任何專案的原始碼或發行版本受影響。
- 受影響版本：Apache Syncope 3.0.0-M0 到 3.0.16、4.0.0-M0 到 4.0.9、4.1.0-M0 到 4.1.4。
  - 3.0 與 4.0 這兩條分支沒有修正版本，要移到 4.1.5 或 4.2.0。
- 嚴重度：Apache 專案評為 important。NVD 頁面上是 CISA-ADP 給的 7.2；NVD 的狀態是 Deferred。
  - 分數不高的原因是要先有管理員的身分。示範站的情況是管理員帳密本來就公開。
- 是否已有修補：有。4.1.5 與 4.2.0，在 12月18日發布。
  - 升級之後還要做一件事：確認 ConnId CMD 連接器的 JAR 檔不在 bundles 資料夾裡，然後重啟 Core。
  - 報導說同一批版本一共關掉 24 個漏洞；其他的編號沒有查，不寫。
- 攻擊現況：ASF 自己的示範站已經被入侵。CISA KEV 沒有列入；今天的 EPSS 是 0.14625。
- 影響：Apache Syncope 不是我們代理的產品，我們代理的產品有沒有內含它，今天沒有查，所以沒有標【與我們的產品線相關】。
  - 比較值得記的是兩個教訓。第一：示範環境、POC 環境也是攻擊面。我們常替客戶架 POC，用預設帳密、對外開放的示範站，風險和這一件一樣。
  - 第二：「預設就附帶、能執行指令的擴充元件」是一類常見的問題。產品裝好之後，沒有用到的連接器與外掛要移除。
  - ASF 說原始碼與發行版本沒有受影響。Apache 的專案很多產品都在用（Tomcat、Kafka、ActiveMQ 等），如果之後說法有變，影響會很大；目前照 ASF 的說法寫。
  - 只讀了 The Hacker News 的報導，ASF 與 Syncope 的公告沒有打開。
- 來源：https://thehackernews.com/2026/12/apache-software-foundation-breached-via.html （2026-12-30）。讀了報導；ASF 的聲明與 Apache Syncope 的公告沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-149407：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Deferred，CISA-ADP 的 CVSS 3.1 7.2，CWE-653；KEV：未列入（catalogVersion 2026.12.30）；EPSS：0.14625，百分位 0.96864（分數日期 2026-12-30）（12/31 02:12 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 20 個 CVE 都查了 Red Hat 的 CVE 資料，1 個有資料，19 個回 404。
