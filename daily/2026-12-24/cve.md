# CVE 重大新聞｜2026-12-24

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 4 則，都沒有標【與我們的產品線相關】：CISA KEV 新增的兩筆（ServiceNow、Apple）、MongoDB Ops Manager、Grafana、Apache Tomcat。每一個寫出編號的 CVE 都查了 Red Hat、NVD、CISA KEV、EPSS（12/24 02:14 查）。

我們產品自己的 CVE（NKP、CI/CD 今天的安全公告）寫在 [產品動態](products.md)，不在這裡重複。

CISA KEV 今天讀到的是 catalogVersion 2026.12.22，共 1863 筆；版本號和昨天相同，筆數比昨天的 1861 多 2 筆，寫在第一則。

### CISA KEV 新增兩筆，期限都是 12-25：ServiceNow AI Platform 的 CVE-2026-138442 與 Apple 的 CVE-2026-145459

- 發生什麼事：CISA KEV（已知遭利用漏洞清單）今天讀到的仍是 catalogVersion 2026.12.22，但筆數從 1861 變成 1863，多了兩筆，都是 2026-12-22 加入、2026-12-25 到期。
  - CVE-2026-138442：ServiceNow AI Platform 的沙箱逃逸（清單上的名稱是 Unsafe Reflection）。SecurityWeek 2026-12-23 的報導寫，沒有登入的人可以遠端執行程式；ServiceNow 表示在修補之前已經看到少量的利用。
  - CVE-2026-145459：Apple iOS 與 iPadOS 的 MobileBackup，昨天的晨報寫過（Apple 27.3.1 修補，已有針對性攻擊的通報）。昨天寫「KEV 還沒有列入」，今天列入了。
- 受影響版本：ServiceNow：報導寫修補已經發給 Zurich、Australia、Brazil 等版本線，ServiceNow 代管的執行個體已經修好；自己管的要自己更新。確切的修補版本號報導沒有逐一列。Apple：iOS 與 iPadOS 27.3.1 之前的版本。
- 嚴重度：CVE-2026-138442：報導寫 CVSS 9.3（ServiceNow 給的 CVSS 4.0 分數），NVD 自己評的 CVSS 3.1 是 10.0。CVE-2026-145459：CISA 評 7.0。見下面的查證。
- 是否已有修補：兩個都有。
- 攻擊現況：兩個都在 CISA KEV 上，已有人實際利用。ServiceNow 這一筆，CISA 給聯邦機關的期限只有三天，並要求做鑑識檢查。
- 影響：都不是我們代理的產品。
  - ServiceNow 在金融業與公部門很常見（IT 服務管理、工單）。自己管執行個體的客戶要確認已經更新；代管的由 ServiceNow 處理。
  - Apple 那一筆：團隊與客戶的 iPhone、iPad 更新到 27.3.1。
  - 到期日是美國聯邦機關的期限，對我們的客戶沒有強制力，可以當成排修補順序的參考。
  - ServiceNow 的原廠公告沒有打開，讀的是 SecurityWeek 的報導與 KEV 的清單資料。
- 來源：https://www.securityweek.com/cisa-calls-for-urgent-patching-of-servicenow-flaw-exploited-as-zero-day/ （2026-12-23）；https://www.cisa.gov/known-exploited-vulnerabilities-catalog （catalogVersion 2026.12.22）。讀了報導與清單的 JSON 資料；ServiceNow 的原廠公告沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-138442：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Analyzed，CNA（psirt@servicenow.com） 的 CVSS 4.0 9.3、NVD 的 CVSS 3.1 10.0，CWE-470；KEV：已列入（加入 2026-12-22，到期 2026-12-25，catalogVersion 2026.12.22）；EPSS：0.02836，百分位 0.87443（分數日期 2026-12-23）（12/24 02:14 查）
  - CVE-2026-145459：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Analyzed，CISA-ADP 的 CVSS 3.1 7.0，CWE-89；KEV：已列入（加入 2026-12-22，到期 2026-12-25，catalogVersion 2026.12.22）；EPSS：0.00574，百分位 0.48994（分數日期 2026-12-23）（12/24 02:14 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 9 個 CVE 都查了 Red Hat 的 CVE 資料，其中 4 個回 404。

### MongoDB Ops Manager 的 CVE-2026-155101：不用登入就能重設本機帳號的密碼，包含最高權限的 Global Owner

- 發生什麼事：The Hacker News 2026-12-23 的報導。MongoDB Ops Manager（自架的 MongoDB 管理平台）的密碼重設功能，處理 Unicode 大小寫的方式前後不一致，沒有登入的人可以重設本機使用者的密碼，包含 Global Owner。
- 受影響版本：報導寫穩定版 8.0.29 與 9.0.3 受影響；前提是安裝允許自行註冊（self-registration），而這是預設值。
- 嚴重度：MongoDB 給的分數：CVSS 4.0 是 9.3，CVSS 3.1 是 9.8。
- 是否已有修補：報導沒有寫出修正的版本號，我沒有查 MongoDB 的公告。
- 攻擊現況：報導沒有提到實際攻擊；不在 CISA KEV。
- 影響：不是我們代理的產品。
  - 客戶自架 MongoDB 並用 Ops Manager 管理的，拿到 Global Owner 等於拿到它管的所有資料庫部署。
  - 還沒確認修正版之前，可以先檢查 Ops Manager 有沒有對不該連的網段開放、是不是還開著自行註冊。這是我的建議，不是報導的內容。
  - 只讀了 The Hacker News 的報導，MongoDB 的公告沒有打開。
- 來源：https://thehackernews.com/2026/12/critical-mongodb-ops-manager-flaw-lets.html （2026-12-23）。讀了報導；MongoDB 的公告沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-155101：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Awaiting Analysis，CNA（cna@mongodb.com） 的 CVSS 4.0 9.3、CNA（cna@mongodb.com） 的 CVSS 3.1 9.8，CWE-178；KEV：未列入（catalogVersion 2026.12.22）；EPSS：0.00496，百分位 0.44138（分數日期 2026-12-23）（12/24 02:14 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 9 個 CVE 都查了 Red Hat 的 CVE 資料，其中 4 個回 404。

### Grafana 的 CVE-2026-142621：Viewer 角色或匿名訪客可能讓伺服器當掉甚至執行程式，13.1.0 預設就受影響

- 發生什麼事：The Hacker News 2026-12-23 的報導。Grafana 的 SQL Expressions 功能有競爭條件（race condition），會弄壞伺服器的記憶體。只有 Viewer 角色的使用者，或開了匿名存取時的匿名訪客，就可以讓 Grafana 當掉，並且有機會執行程式。
- 受影響版本：13.1.0 預設開啟 SQL Expressions，所以預設就受影響；更早的版本要開了 sqlExpressions 這個功能開關才受影響。
- 嚴重度：Grafana 給的 CVSS 4.0 分數是 9.2。
- 是否已有修補：有。報導寫 Grafana 替六條版本線發了修正版；版本號我沒有逐一記下來，不寫。
- 攻擊現況：報導沒有提到實際攻擊；不在 CISA KEV。這個漏洞是 OpenAI 通報的。
- 影響：不是我們代理的產品，但客戶的監控環境裡很常見。
  - Grafana 常和 Prometheus 一起出現在 OpenShift、Rancher 以外的自建監控裡；有對內部大量使用者開放唯讀儀表板、或開匿名存取的，風險最高。
  - OpenShift 內建的監控不提供使用者自己用的 Grafana；Rancher 的 Monitoring 會帶 Grafana，SUSE 有沒有發對應的更新，今天沒有查。
  - 只讀了 The Hacker News 的報導，Grafana 的公告沒有打開。
- 來源：https://thehackernews.com/2026/12/grafana-patches-critical-sql.html （2026-12-23）。讀了報導；Grafana 的公告沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-142621：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Awaiting Analysis，CNA（security@grafana.com） 的 CVSS 4.0 9.2，CWE-362；KEV：未列入（catalogVersion 2026.12.22）；EPSS：0.00410，百分位 0.37159（分數日期 2026-12-23）（12/24 02:14 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 9 個 CVE 都查了 Red Hat 的 CVE 資料，其中 4 個回 404。

### Apache Tomcat 修補 17 個漏洞：CVE-2026-140028 是叢集訊息沒有驗證完整性，報導寫 CVSS 9.1，Red Hat 評 7.5

- 發生什麼事：iThome 2026-12-23 的報導。Apache Tomcat 在 12月15日公開 17 個漏洞，其中最受注意的是 CVE-2026-140028：Tomcat 叢集節點之間傳的訊息沒有確實驗證完整性，沒有加密的叢集訊息可能被接受。
- 受影響版本：報導寫只有 11.0.28 到 11.0.29、10.1.62、9.0.124 受影響，而且要同時用了 TLS 與多播（multicast）的叢集成員機制。
- 嚴重度：報導寫 CVSS 9.1（NVD 上是 CISA-ADP 給的 9.1）；Red Hat 評 Important、7.5。兩邊不一致，照來源各自寫。
- 是否已有修補：有。修正版是 11.0.30、10.1.63、9.0.125。
- 攻擊現況：報導沒有提到實際攻擊；不在 CISA KEV。
- 影響：不是我們代理的產品。和我們的 Java 中介軟體的關係要分清楚：
  - JBoss EAP 的網頁容器是 Undertow，WebSphere Liberty 有自己的網頁容器，兩者都不是 Tomcat，不受這一批漏洞影響。這是依產品架構的說明，我今天沒有查原廠對這個 CVE 的聲明。
  - Red Hat 的 CVE 資料寫 JBoss Web Server 6 與 7 是 Will not fix，JBoss Web Server 5 不在支援範圍；JBoss Web Server 不在我們的 26 項產品裡。
  - 客戶環境裡直接用 Tomcat、而且有開叢集的要更新；受影響的版本範圍很窄，先確認版本。
  - 只讀了 iThome 的報導與 Red Hat 的 CVE 資料，Apache 的公告沒有打開；其餘 16 個漏洞沒有逐一查證，沒有寫出編號。
- 來源：https://www.ithome.com.tw/news/181602 （2026-12-23）；Red Hat 的 CVE 資料 https://access.redhat.com/security/cve/CVE-2026-140028 。讀了報導與 CVE 資料；Apache 的公告沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-140028：Red Hat：Important，CVSS 3.1 7.5（分數狀態 verified，沒有標 draft）；NVD：Awaiting Analysis，CISA-ADP 的 CVSS 3.1 9.1，CWE-924；KEV：未列入（catalogVersion 2026.12.22）；EPSS：0.00300，百分位 0.24035（分數日期 2026-12-23）（12/24 02:14 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 9 個 CVE 都查了 Red Hat 的 CVE 資料，其中 4 個回 404。
