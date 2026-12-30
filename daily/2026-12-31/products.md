# 產品動態｜2026-12-31

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

26 項產品今天都檢查過：有更新 3 項、無更新 21 項、無法確認 1 項、無公開來源 1 項。有更新的三項都是 IBM 的安全公告：WebSphere Application Server 與 WebSphere Liberty（同一份 Java SDK 公告 node/7302928）、Bob（Bob Premium Package for DevSecOps 的公告 node/7303142）。

#### 今日有更新

### WebSphere Application Server：IBM 發布 Java SDK 安全公告，13 個 CVE，8.5 與 9.0 受影響，修正是把 SDK 更新到 8 SR8 FP76

→ [產品頁](../../products/websphere-application-server.md)

- 類別：安全公告
- 內容：
  - IBM 發布安全公告 node/7302928，標題是「Multiple Vulnerabilities in IBM Java SDK affect IBM WebSphere Application Server and WebSphere Application Server Liberty due to Nov 2026 CPU plus deferred CVE」。IBM 的查詢結果把日期列為 2026-12-29、等級列為 High；公告頁面的 Modified date 也是 2026-12-29。
  - 內容：WebSphere 隨附的 IBM Java SDK 有 13 個 CVE（2026 年 11 月的例行修補，加上先前延後處理的）。公告的摘要寫這些 CVE「might affect some configurations」，也就是不一定每一種設定都受影響。
  - 受影響：WebSphere Application Server 8.5、9.0，以及 WebSphere Application Server Liberty（公告寫 Continuous Delivery，也就是持續交付的各版）。
  - 公告上分數最高的五個，今天逐一查證的就是這五個，分數來源都是 IBM：
  - CVE-2026-122089：CVSS 8.8。硬體加速的加解密有超出邊界的記憶體讀寫（CWE-787）；公告寫到 IBM SDK Java 7.1.5.33 與 8.0.8.75。
  - CVE-2026-127175：CVSS 8.1，和上一個同一類（硬體加速的加解密）。
  - CVE-2026-123825：CVSS 8.1。
  - CVE-2026-120510：CVSS 8.1，和 Power 硬體上的 AES 加速有關。
  - CVE-2026-125919：CVSS 8.1，超出邊界的讀取（CWE-125）。
  - 這五個在 NVD 今天的狀態都是 Awaiting Analysis，NVD 上只有 IBM 給的分數；Red Hat 的 CVE 資料都沒有這幾筆（回 404）；都不在 CISA KEV；EPSS 都低於 0.01。
  - 其餘 8 個（公告寫的分數從 4.7 到 7.8）今天沒有逐一查證，這裡不寫編號。
  - 修正（Liberty）：把 Java 換成 IBM SDK, Java Technology Edition Version 8 Service Refresh 8 Fix Pack 76；公告指向「IBM Java SDKs for Liberty」的下載頁。
  - 修正（WebSphere Application Server 9.0）：用 Installation Manager 或 Fix Central 把 SDK 更新到 Version 8 SR8 FP76。
  - 修正（WebSphere Application Server 8.5.0.0 到 8.5.5.31）：在 8.5.5.11 以後、使用 SDK 8 的環境套用 DT510571 的 interim fix；或等 8.5.5.32 隨附的 SDK，公告寫「targeted availability 1Q 2027」。
  - 沒有暫時措施（Workarounds and Mitigations: None）。公告頁面的 Change History 是空的。
- 對我們的影響：有 WebSphere Application Server 8.5 或 9.0 的客戶要排 Java SDK 的更新；8.5 的客戶路徑比較麻煩。
  - 9.0：SDK 更新到 Version 8 SR8 FP76，用 Installation Manager 或 Fix Central。離線（air-gapped）環境要先把 SDK 的安裝檔帶進去。
  - 8.5：現在能做的是 DT510571 的 interim fix，而且條件是 8.5.5.11 以後、使用 SDK 8。還在用 SDK 7 或更舊 fix pack 的環境，公告沒有給另一條路；8.5.5.32 要等到 2027 年第一季（公告的說法是 targeted availability，不是承諾日期）。
  - 分數最高的幾個都和「硬體加速的加解密」有關。客戶的應用程式有沒有走到這些路徑，公告沒有寫判斷方法；公告只說在隨附的 Java 上執行自己程式碼的客戶要自行評估。
  - 我們是代理商，不替客戶做 Java 升級；這裡能做的是把公告、修正版本與下載位置告訴客戶。
  - 五個 CVE 今天都不在 CISA KEV，EPSS 都低於 0.01。
  - WebSphere traditional（WAS ND）的 SDK 更新會動到整個 cell 的節點，要排停機與同步的順序；這一句是一般的提醒，公告沒有寫更新順序。
  - 沒有實際更新過；公告指向的完整 Java SDK 公告沒有打開。
- 來源：https://www.ibm.com/support/pages/node/7302928 （IBM 查詢結果列 2026-12-29）。讀了公告的摘要、CVE 清單、受影響版本、修正與暫時措施；逐一查證的是分數最高的五個。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-122089：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Awaiting Analysis，CNA（psirt@us.ibm.com） 的 CVSS 3.1 8.8，CWE-787；KEV：未列入（catalogVersion 2026.12.30）；EPSS：0.00571，百分位 0.48540（分數日期 2026-12-30）（12/31 02:12 查）
  - CVE-2026-127175：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Awaiting Analysis，CNA（psirt@us.ibm.com） 的 CVSS 3.1 8.1，CWE-787；KEV：未列入（catalogVersion 2026.12.30）；EPSS：0.00458，百分位 0.41014（分數日期 2026-12-30）（12/31 02:12 查）
  - CVE-2026-123825：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Awaiting Analysis，CNA（psirt@us.ibm.com） 的 CVSS 3.1 8.1，CWE-787；KEV：未列入（catalogVersion 2026.12.30）；EPSS：0.00472，百分位 0.42065（分數日期 2026-12-30）（12/31 02:12 查）
  - CVE-2026-120510：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Awaiting Analysis，CNA（psirt@us.ibm.com） 的 CVSS 3.1 8.1，CWE-787；KEV：未列入（catalogVersion 2026.12.30）；EPSS：0.00753，百分位 0.56832（分數日期 2026-12-30）（12/31 02:12 查）
  - CVE-2026-125919：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Awaiting Analysis，CNA（psirt@us.ibm.com） 的 CVSS 3.1 8.1，CWE-125；KEV：未列入（catalogVersion 2026.12.30）；EPSS：0.00472，百分位 0.42065（分數日期 2026-12-30）（12/31 02:12 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 20 個 CVE 都查了 Red Hat 的 CVE 資料，1 個有資料，19 個回 404。

### WebSphere Liberty：同一份 Java SDK 安全公告點名 Liberty，修正是把 Java 換成 IBM SDK 8 SR8 FP76

→ [產品頁](../../products/websphere-liberty.md)

- 類別：安全公告
- 內容：
  - 這是和上一項同一份公告：IBM node/7302928（2026-12-29，High）。公告的標題與受影響產品都寫了 WebSphere Application Server Liberty。
  - 受影響：WebSphere Application Server - Liberty，公告寫 Continuous Delivery（持續交付的各版），沒有列版本範圍。
  - 修正：把 Liberty 用的 Java 換成 IBM SDK, Java Technology Edition Version 8 Service Refresh 8 Fix Pack 76；公告指向「IBM Java SDKs for Liberty」的下載頁。沒有暫時措施。
  - 13 個 CVE 和上一項相同；逐一查證的五個也相同：CVE-2026-122089（8.8）、CVE-2026-127175、CVE-2026-123825、CVE-2026-120510、CVE-2026-125919（各 8.1）。查證結果見上一項。
  - 要說明的一點：IBM Security Bulletins 入口用 Liberty 的查詢名稱（WebSphere Application Server Liberty）今天查不到這一筆，這一筆是從 WebSphere Application Server 的查詢讀到的。公告本身點名 Liberty，所以今天把 Liberty 也列為有更新；2026-12-03 的 Java SDK 公告（node/7298902）也是這樣處理。這樣算對不對，列在最後請 George 決定。
- 對我們的影響：Liberty 的 Java 是可以單獨換的，所以這份公告對 Liberty 客戶的重點是「現在跑的是哪一套 Java」。
  - 公告講的是 IBM SDK, Java Technology Edition 8。Liberty 也可以跑在 IBM Semeru Runtimes 或其他 Java 上；公告的 13 個 CVE 裡有一個寫的是 IBM Semeru Runtime，但公告的修正欄只寫 IBM SDK 8 SR8 FP76，沒有寫 Semeru 要更新到哪一版。用 Semeru 的客戶要另外看 Semeru 的公告；我今天沒有查。
  - 容器化的 Liberty（OpenShift 或 Kubernetes 上）要更新的是基底映像裡的 Java，然後重建應用程式映像。IBM 的 Liberty 容器映像什麼時候帶到修正的 Java，今天沒有查。
  - 離線環境要先把新的 Java SDK 帶進去。
  - 五個 CVE 今天都不在 CISA KEV，EPSS 都低於 0.01。
  - 沒有實際更新過。
- 來源：https://www.ibm.com/support/pages/node/7302928 （IBM 查詢結果列 2026-12-29）。同一份公告；讀了受影響版本與修正。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-122089：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Awaiting Analysis，CNA（psirt@us.ibm.com） 的 CVSS 3.1 8.8，CWE-787；KEV：未列入（catalogVersion 2026.12.30）；EPSS：0.00571，百分位 0.48540（分數日期 2026-12-30）（12/31 02:12 查）
  - CVE-2026-127175：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Awaiting Analysis，CNA（psirt@us.ibm.com） 的 CVSS 3.1 8.1，CWE-787；KEV：未列入（catalogVersion 2026.12.30）；EPSS：0.00458，百分位 0.41014（分數日期 2026-12-30）（12/31 02:12 查）
  - CVE-2026-123825：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Awaiting Analysis，CNA（psirt@us.ibm.com） 的 CVSS 3.1 8.1，CWE-787；KEV：未列入（catalogVersion 2026.12.30）；EPSS：0.00472，百分位 0.42065（分數日期 2026-12-30）（12/31 02:12 查）
  - CVE-2026-120510：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Awaiting Analysis，CNA（psirt@us.ibm.com） 的 CVSS 3.1 8.1，CWE-787；KEV：未列入（catalogVersion 2026.12.30）；EPSS：0.00753，百分位 0.56832（分數日期 2026-12-30）（12/31 02:12 查）
  - CVE-2026-125919：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Awaiting Analysis，CNA（psirt@us.ibm.com） 的 CVSS 3.1 8.1，CWE-125；KEV：未列入（catalogVersion 2026.12.30）；EPSS：0.00472，百分位 0.42065（分數日期 2026-12-30）（12/31 02:12 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 20 個 CVE 都查了 Red Hat 的 CVE 資料，1 個有資料，19 個回 404。

### Bob：IBM 發布 Bob Premium Package for DevSecOps 的安全公告，三個 npm 套件共 30 個 CVE，1.0.0 到 1.0.2 受影響，修在 1.0.3

→ [產品頁](../../products/bob.md)

- 類別：安全公告
- 內容：
  - IBM 發布安全公告 node/7303142，標題是「Multiple Vulnerabilities in IBM Bob Premium Package for DevSecOps」。IBM 的查詢結果把日期列為 2026-12-30、等級列為 High。
  - 受影響：IBM Bob Premium Package for DevSecOps 1.0.0、1.0.1、1.0.2。修正：1.0.3。沒有暫時措施（Workarounds and Mitigations: None）。
  - 我用程式從公告文字數到 30 個不重複的 CVE 編號，分在三個 npm 套件：node-tar 26 個、minimatch 3 個、glob 1 個。分數的來源都是 GitHub，大多是 CVSS 4.0。
  - 分數最高的一個，今天查證的就是這一個：CVE-2026-140008，minimatch（把 glob 樣式轉成正規表示式的套件），公告寫 8.7。11.0.0 到 11.0.7 之前的版本，處理特定樣式時編譯時間隨長度平方成長，可以造成阻斷服務（CWE-407）；修在 minimatch 11.0.7。
  - CVE-2026-140008 的查證：NVD 的狀態是 Awaiting Analysis，只有 GitHub 給的 CVSS 4.0 的 8.7；Red Hat 評為 Important，CVSS 3.1 是 7.5；不在 CISA KEV；EPSS 0.00837。
  - node-tar 的 26 個，公告寫的分數在 6.9 到 7.2 之間。類型是：惡意壓縮檔耗盡記憶體或 CPU、PAX 標頭的解析問題、符號連結讓檔案解到目的資料夾之外、解壓縮卡住、NUL 字元造成當掉。大多寫 8.0.0 之前的版本受影響。這 26 個沒有逐一查證，不寫編號。
  - minimatch 的另外 2 個（公告寫 5.4 與 6.9）與 glob 的 1 個（6.3）也沒有逐一查證，不寫編號。
  - 公告頁面的 Change History 寫「30 Dec 2027: Initial Publication」，年份應該是筆誤；日期照 IBM 查詢結果的 2026-12-30 寫。2026-12-28 的 GCM 公告也有同樣的筆誤。
- 對我們的影響：這是 Bob 的 DevSecOps 加值套件的公告，不是 Bob 本體；有裝這個套件的客戶升到 1.0.3。
  - 公告點名的產品是 IBM Bob Premium Package for DevSecOps。Bob 的 IDE Changelog 寫過可以加購 premium packages 來擴充 Bob，文件站也有 Premium packages 這一節；DevSecOps 這個套件的文件頁今天沒有打開，它和 Bob 本體（IDE 與 Shell）的版本怎麼對應、怎麼更新，公告沒有寫，不推測。
  - 三個套件都是 Node.js 工具常見的相依套件：node-tar 解壓縮 tar 檔、minimatch 與 glob 比對檔名樣式。這類漏洞要有人餵給工具一個惡意的壓縮檔或樣式才會觸發。公告沒有寫在 Bob 的套件裡能不能被利用；這類公告通常是把產品帶到的函式庫漏洞全部列出來。這一句是我的理解，不是公告的說法。
  - CVE-2026-140008 不在 CISA KEV，EPSS 0.00837。
  - Bob 的 IDE 與 Shell Changelog 最上面仍是 2.4.0 與 2.2.0，和昨天相同；Premium Package 的版本不在這兩個 Changelog 裡，產品現況表的版本不改。
  - 今天的深入主題用這份公告當例子，講「一份公告 30 個 CVE」怎麼讀。
  - 其餘 29 個 CVE 沒有逐一查證，沒有寫出編號。沒有實際升級過。
- 來源：https://www.ibm.com/support/pages/node/7303142 （IBM 查詢結果列 2026-12-30）。讀了公告的 CVE 清單、受影響版本、修正、暫時措施與 Change History；CVE 清單是用程式整理的，逐一查證的是分數最高的一個。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-140008：Red Hat：Important，CVSS 3.1 7.5（分數狀態 verified，沒有標 draft）；NVD：Awaiting Analysis，CNA（security-advisories@github.com） 的 CVSS 4.0 8.7，CWE-407；KEV：未列入（catalogVersion 2026.12.30）；EPSS：0.00837，百分位 0.59681（分數日期 2026-12-30）（12/31 02:12 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 20 個 CVE 都查了 Red Hat 的 CVE 資料，1 個有資料，19 個回 404。

#### 今日無更新

21 項，逐項列出。「原廠最近一次更新」是各來源中新版本或安全公告最新一筆的日期，「最後檢查」是 GeorgeAI 去看的日期。完整的表在 [26 項產品現況](../../products/README.md)。

- MQ 見產品頁：原廠最近一次更新 2026-12-08（公告），最後檢查 2026-12-31
- Instana 見產品頁：原廠最近一次更新 2026-12-24（公告），最後檢查 2026-12-31
- Turbonomic 8.21.5：原廠最近一次更新 2026-12-23（公告），最後檢查 2026-12-31
- Black Duck SCA 2026.11.0：原廠最近一次更新 2026-12-15（版本），最後檢查 2026-12-31
- Coverity 2026.12.0：原廠最近一次更新 2026-12-22（版本），最後檢查 2026-12-31
- Seeker 2026.5.1：原廠最近一次更新 2026-07-07（版本），最後檢查 2026-12-31
- NeuVector 5.7.0：原廠最近一次更新 2026-11-20（公告），最後檢查 2026-12-31
- AppScan 見產品頁：原廠最近一次更新 未讀到，最後檢查 2026-12-31
- JBoss EAP 8.1 Update 9.1：原廠最近一次更新 2026-12-21（公告），最後檢查 2026-12-31
- CI/CD 見產品頁：原廠最近一次更新 2026-12-28（版本），最後檢查 2026-12-31
- Concert 3.1.0.4：原廠最近一次更新 2026-12-23（公告），最後檢查 2026-12-31
- GCM 2.0.0：原廠最近一次更新 2026-12-28（公告），最後檢查 2026-12-31
- QSE 2.4.0.0：原廠最近一次更新 2026-12-18（版本），最後檢查 2026-12-31
- Vault 2.2.3：原廠最近一次更新 2026-12-21（版本），最後檢查 2026-12-31
- OpenShift 5.0.6：原廠最近一次更新 2026-12-21（公告），最後檢查 2026-12-31
- 3scale 2.16.5：原廠最近一次更新 2026-12-23（版本），最後檢查 2026-12-31
- JBCS httpd 2.4.62 SP9：原廠最近一次更新 2026-12-16（公告），最後檢查 2026-12-31
- Rancher / RKE2 見產品頁：原廠最近一次更新 2026-12-17（版本），最後檢查 2026-12-31
- NKP 2.19：原廠最近一次更新 2026-12-22（公告），最後檢查 2026-12-31
- Confluent Platform 8.4.1：原廠最近一次更新 2026-11-19（公告），最後檢查 2026-12-31
- Palsys One 見產品頁：原廠最近一次更新 2026-12-27（版本），最後檢查 2026-12-31

說明：

- AppScan 寫「未讀到」：這一項的新版本與安全公告來源頁面上都沒有日期。
- NeuVector 的新版本來源只寫到月份（2026-11），這裡用的是安全公告 GHSA-3x2m-c67v-vw77 的日期。
- JBoss EAP 的 2026-12-21 是安全公告來源頁上最新的一筆（RHBA-2026:120616），那一筆是 RHBA（修正公告），不是 RHSA；最新的版本來源日期是 2026-11-11。
- Palsys One 的「原廠最近一次更新」寫 2026-12-27，是 HCL AppScan on Cloud 的 What's new 最上面那一筆標的日期（New on December 27, 2026），2026-12-26 已經讀到並寫過，今天不算新的更新。
- OpenShift 今天沒有新的公告，Red Hat Product Errata 的篩選結果和昨天相同，列為無更新。
- QSE 的 What's new 頁最上面的版本仍是 2.4.0.0，列為無更新。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)（原廠最近一次更新 2026-12-22，版本，srm-k8s v1.92.0；最後檢查 2026-12-31）：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。沒有嘗試登入。srm-k8s（部署用的 Helm chart）最新仍是 2026-12-22 的 v1.92.0；這是 chart 的版本，不是 SRM 的 release notes，不能當成產品更新。

以下是個別來源或個別項目沒能確認，或有變動但不算產品更新，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- WebSphere Liberty：IBM Security Bulletins 入口用 Liberty 的查詢名稱今天查不到 node/7302928，這一筆是從 WebSphere Application Server 的查詢讀到的。公告的標題與受影響產品都點名 Liberty，今天把 Liberty 也列為有更新；這樣算對不對，等 George 決定。
- WebSphere Application Server、WebSphere Liberty：公告列的 13 個 CVE 只逐一查證分數最高的五個；公告指向的 IBM Java SDK 完整公告沒有打開。
- Bob：公告列的 30 個 CVE 只逐一查證分數最高的一個；Bob Premium Package for DevSecOps 的文件頁今天沒有打開，它和 Bob 本體的版本怎麼對應沒有確認。IDE 與 Shell 的 Changelog 最上面仍是 2.4.0 與 2.2.0。
- CI/CD：JFrog Artifactory 的 Self-Managed 版號仍讀不到（要登入）。其餘 11 個工具今天都確認沒有更新，整項列為無更新。Argo CD 的發行頁仍有 v3.7.0-rc1，是候選版本，不算。
- Rancher / RKE2：RKE2 的發行頁有 v1.38.0-rc3，是候選版本，不算。
- Palsys One：HCL AppScan on Cloud 最上面那一筆的日期仍寫 December 27, 2026，但那一段的文字今天和先前記的不完全一樣（段落結尾提到 Cryptographic Bill of Materials，CBOM）。沒有新的日期條目，不算更新；文字是哪一天改的、改了哪些，今天沒有逐字比對。
- Coverity：2026.12.0 那一頁的網址是 coverity-current-release-notes.html，來源清單上的網址仍是 2026.9.1 那一頁（還打得開），清單要不要改等 George 決定。
- OpenShift：Red Hat 的安全資料（CSAF）2026-12-28 之後沒有我們追蹤產品的公告。
- GCM：公告寫的修正版 2.1.0.0（IBM Quantum Safe Cryptography Manager）在文件站仍然沒有對應的文件頁；release notes 仍是 2.0.0 的文件，Last Updated 仍是 2026-06-06。
- Turbonomic：公告寫的 8.22.0 與修補 8.22.0.1 在文件站還沒有看到，文件站最新仍是 8.21.5；產品現況表的版本先不改。
- Vault：HashiCorp 的安全公告清單用一般方式讀回 429，改用瀏覽器開，最上面仍是 HCSEC-2026-64。
- Confluent Platform：安全公告清單用一般方式讀回 403，改用瀏覽器開，最上面和昨天相同（有編號的最新是 CONFSA-2026-37）。
- NeuVector：舊的 SUSE 文件網址仍回 404，讀的是 https://open-docs.neuvector.com/releasenotes/5x ，最新仍是 5.7.0。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天沒有工具有更新；無法確認的：JFrog Artifactory（Self-Managed 的發行說明要登入才看得到）；其餘 11 個工具無更新。
