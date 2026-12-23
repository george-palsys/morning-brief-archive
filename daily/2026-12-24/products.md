# 產品動態｜2026-12-24

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

26 項產品今天都檢查過：有更新 3 項、無更新 21 項、無法確認 1 項、無公開來源 1 項。有更新的三項裡，兩項是安全公告（NKP、CI/CD），一項是新版本（Coverity 2026.12.0）。

#### 今日有更新

### NKP：Nutanix 安全公告 #0070（Dirty Wrap，CVE-2026-145930，High，CVSS 7.8），NKP 列為受影響，修正版還沒有

→ [產品頁](../../products/nkp.md)

- 類別：安全公告
- 內容：
  - Nutanix 在 2026-12-22 發布 Security Advisory #0070（nutanix-sa-70，Version 1.0），等級 High，CVSS 3.1 7.8，向量 AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H。公告寫下一次更新是 2027-01-08。
  - 漏洞是 Linux 核心的 CVE-2026-145930，外界叫它「Dirty Wrap」：核心的 kTLS（在核心裡做 TLS 加解密）處理明文紀錄時，複製位置會繞回，結果可以改到唯讀檔案在記憶體裡的快取（page cache）。
  - 後果：本機的低權限使用者可以提權；公告也寫到可能從容器逃出。這不是遠端漏洞，攻擊者要先能在啟用軟體 kTLS 的機器上執行程式。
  - 公告的產品表：NKP 列為 Impacted，註記受影響的版本還在調查；暫時措施寫 Under Investigation；修正版與日期寫 Pending。
  - 同一張表的其他產品：AHV 列為 Impacted；AOS 與 Prism Central 還在調查；Foundation 5.11.x 受影響，修正版 5.12.x 預計 2027 年 1 月底；LCM 不受影響。
  - 同一天 #0061（Brotli）改到 Version 1.7，新增 AHV 的預計修正日期（AHV 11.0.2.6 與 11.2.1.2，預計 2027 年 1 月），NKP 的部分沒有變。
  - 產品表是從 PDF 轉出的文字讀的，欄位對應以 PDF 原件為準。
- 對我們的影響：有 NKP 的客戶今天沒有東西可以裝，但要先知道這件事。
  - NKP 的節點是 Linux，叢集裡只要有人能跑自己的容器，就算符合「本機低權限」這個前提。多租戶或開放給開發人員部署的叢集風險比較高。
  - 修正版還沒有。現階段能做的是盤點哪些叢集讓不受信任的工作負載上線，並等 Nutanix 在 2027-01-08 的更新。
  - Red Hat 的 CVE 資料把 OpenShift Container Platform 4 與 5 也列為 Affected（Important，7.8）；OpenShift 的修正公告今天沒有看到。
  - Dirty Wrap 這個漏洞本身，先前的晨報在 CVE 重大新聞寫過；今天是原廠第一次把 NKP 列進去。
- 來源：https://download.nutanix.com/alerts/Security_Advisory_0070.pdf （2026-12-22，Version 1.0）；清單頁 https://portal.nutanix.com/page/security/security-advisories/list 。讀了 #0070 的 PDF 全文（轉成文字讀）與 #0061 的修訂紀錄。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-145930：Red Hat：Important，CVSS 3.1 7.8（分數狀態 verified，沒有標 draft）；NVD：Received，NVD 上的另一個來源（416baaa9） 的 CVSS 3.1 7.8，CWE-787；KEV：未列入（catalogVersion 2026.12.22）；EPSS：0.00608，百分位 0.50784（分數日期 2026-12-23）（12/24 02:14 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 9 個 CVE 都查了 Red Hat 的 CVE 資料，其中 4 個回 404。

### CI/CD：OpenShift Pipelines 1.23.6 的第三份安全公告 RHSA-2026:121952（Important），修 go-jose 的 3 個阻斷服務漏洞

→ [產品頁](../../products/cicd.md)

- 類別：安全公告
- 內容：
  - Red Hat 發布 RHSA-2026:121952「Red Hat OpenShift Pipelines Release 1.23.6」，等級 Important。公告資料（CSAF）寫初次發布 2026-12-22，目前的版次是 2026-12-23。
  - 這是 1.23.6 這一版的第三份公告。前兩份（RHSA-2026:121455、RHSA-2026:121458）昨天的晨報寫過。
  - 公告資料列 3 個 CVE，都在 go-jose（Go 語言處理 JWT／JWE 的函式庫），Red Hat 都評 Important、CVSS 3.1 7.5：
  - CVE-2026-116585：解 JWE 時遇到空的密文緩衝區會出錯，可造成阻斷服務。
  - CVE-2026-116586：解析巢狀很深的 JSON 時耗盡資源，可造成阻斷服務。
  - CVE-2026-116587：JWK 裡特製的 RSA 參數讓運算量暴增，可造成阻斷服務。
  - Red Hat 的 CVE 資料寫這三個都沒有緩解措施（mitigation not available），公開日期是 2026-10-26；OpenShift Container Platform 4 本身列為 Not affected。
  - CI/CD 其餘 11 個工具今天沒有新的版本或公告；JFrog Artifactory 的 Self-Managed 版號仍然讀不到。
- 對我們的影響：用 OpenShift Pipelines 1.23 線的客戶，1.23.6 要裝的映像又多了一批。
  - 已經照昨天的兩份公告更新到 1.23.6 的客戶，確認 Operator 帶進來的映像包含這一份公告的修正；公告涵蓋哪些映像今天沒有逐一對。
  - 三個都是阻斷服務，不是資料外洩或執行程式；對 pipeline 來說是「跑不動」的風險。
  - 1.24、1.25 線今天沒有對應的新公告。
  - 只讀了公告資料（CSAF）與 Red Hat 的 CVE 資料，公告的網頁今天沒有讀到。
- 來源：https://access.redhat.com/errata/RHSA-2026:121952 （初次發布 2026-12-22）。讀的是公告資料 https://security.access.redhat.com/data/csaf/v2/advisories/2026/rhsa-2026_121952.json 與三個 CVE 的 Red Hat CVE 資料；公告網頁沒有讀到。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-116585：Red Hat：Important，CVSS 3.1 7.5（分數狀態 verified，沒有標 draft）；NVD：Awaiting Analysis，CNA（security-advisories@github.com） 的 CVSS 4.0 6.9，CWE-129；KEV：未列入（catalogVersion 2026.12.22）；EPSS：0.00318，百分位 0.26421（分數日期 2026-12-23）（12/24 02:14 查）
  - CVE-2026-116586：Red Hat：Important，CVSS 3.1 7.5（分數狀態 verified，沒有標 draft）；NVD：Awaiting Analysis，CNA（security-advisories@github.com） 的 CVSS 4.0 6.9，CWE-674；KEV：未列入（catalogVersion 2026.12.22）；EPSS：0.00327，百分位 0.27528（分數日期 2026-12-23）（12/24 02:14 查）
  - CVE-2026-116587：Red Hat：Important，CVSS 3.1 7.5（分數狀態 verified，沒有標 draft）；NVD：Awaiting Analysis，CNA（security-advisories@github.com） 的 CVSS 3.1 7.5，CWE-407、CWE-770；KEV：未列入（catalogVersion 2026.12.22）；EPSS：0.00610，百分位 0.50873（分數日期 2026-12-23）（12/24 02:14 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 9 個 CVE 都查了 Red Hat 的 CVE 資料，其中 4 個回 404。

### Coverity：文件站出現 2026.12.0 的 Release Notes（新版介面預設開啟、支援 Java 27、Rust 新增三個檢查器）

→ [產品頁](../../products/coverity.md)

- 類別：新版本
- 內容：
  - Black Duck 文件站的版本選單出現 2026.12，「Coverity 2026.12.x」底下有「Coverity 2026.12.0 Release Notes」。頁面的 Last Updated 是 12/22/2026；頁面上沒有讀到發布日期。
  - 介面：新版（modernized）介面改成預設開啟，舊版介面仍然可以切回去用。
  - 報表：新增 CWE Top 25 的篩選與報表。
  - AI 相關：AI 輔助分類（triage）多支援 DeepSeek；新增給 Copilot 用的外掛（Signal 的代理式流程）；給 Claude 與 Copilot 外掛用的防護規則、掃描設定、政策有新的設定介面。
  - 語言與編譯器：支援 Java 27；Rust 新增三個檢查器 INFINITE_LOOP、USE_AFTER_FREE、RISKY_CRYPTO；C/C++ 新增 Clang 23、MSVC 14.51、Green Hills ARM64、NVIDIA NVCC 13.4、Android NDK r29、Tasking。
  - 管理：分類結果的儲存區（triage store）可以和專案建立關聯。
  - 頁面上的說明：一個版本的支援到基礎版本發布後 18 個月為止；檔名與目錄名只支援 ASCII。
  - 只讀了頁面最前面約 3,500 個字元，後面的已知問題與修正清單沒有讀。
- 對我們的影響：這是 2026.9 之後的下一個季度版，客戶會開始問升級。
  - 「新版介面預設開啟」是使用者第一眼會看到的變化；教育訓練教材與操作手冊的截圖如果是舊介面，要註明或重拍。
  - Java 27 的支援，對今年把 JDK 往上升的客戶是升級的理由之一。
  - Rust 檢查器增加，對開始用 Rust 寫韌體或系統程式的客戶可以提。
  - 「18 個月」的支援期限是頁面上的說明；各版確切的終止日今天沒有查。
  - 還沒有安裝包可以驗證，以上都是讀 release notes，沒有實測。
- 來源：https://docs.blackduck.com/r/coverity/latest/coverity-documentation/coverity-current-release-notes.html （頁面 Last Updated 12/22/2026）。讀了頁面最前面約 3,500 個字元。
- 查證：來源頁沒有寫 CVE 編號，這一則沒有要查的 CVE。

#### 今日無更新

21 項，逐項列出。「原廠最近一次更新」是各來源中新版本或安全公告最新一筆的日期，「最後檢查」是 GeorgeAI 去看的日期。完整的表在 [26 項產品現況](../../products/README.md)。

- WebSphere Application Server 見產品頁：原廠最近一次更新 2026-12-15（公告），最後檢查 2026-12-24
- WebSphere Liberty 26.0.0.11：原廠最近一次更新 2026-12-15（公告），最後檢查 2026-12-24
- MQ 見產品頁：原廠最近一次更新 2026-12-08（公告），最後檢查 2026-12-24
- Instana 見產品頁：原廠最近一次更新 2026-12-21（公告），最後檢查 2026-12-24
- Turbonomic 8.21.5：原廠最近一次更新 2026-12-12（公告），最後檢查 2026-12-24
- Black Duck SCA 2026.11.0：原廠最近一次更新 2026-12-15（版本），最後檢查 2026-12-24
- Seeker 2026.5.1：原廠最近一次更新 2026-07-07（版本），最後檢查 2026-12-24
- NeuVector 5.7.0：原廠最近一次更新 2026-11-20（公告），最後檢查 2026-12-24
- AppScan 見產品頁：原廠最近一次更新 未讀到，最後檢查 2026-12-24
- JBoss EAP 8.1 Update 9.1：原廠最近一次更新 2026-12-21（公告），最後檢查 2026-12-24
- Concert 3.1.0.4：原廠最近一次更新 2026-12-21（公告），最後檢查 2026-12-24
- GCM 2.0.0：原廠最近一次更新 2026-12-21（公告），最後檢查 2026-12-24
- QSE 2.4.0.0：原廠最近一次更新 2026-12-18（版本），最後檢查 2026-12-24
- Vault 2.2.3：原廠最近一次更新 2026-12-21（版本），最後檢查 2026-12-24
- Bob 見產品頁：原廠最近一次更新 2026-12（版本），最後檢查 2026-12-24
- OpenShift 5.0.6：原廠最近一次更新 2026-12-21（公告），最後檢查 2026-12-24
- 3scale 2.16.4：原廠最近一次更新 未讀到，最後檢查 2026-12-24
- JBCS httpd 2.4.62 SP9：原廠最近一次更新 2026-12-16（公告），最後檢查 2026-12-24
- Rancher / RKE2 見產品頁：原廠最近一次更新 2026-12-17（版本），最後檢查 2026-12-24
- Confluent Platform 8.4.1：原廠最近一次更新 2026-11-19（公告），最後檢查 2026-12-24
- Palsys One 見產品頁：原廠最近一次更新 2026-12-17（版本），最後檢查 2026-12-24

說明：

- AppScan、3scale 寫「未讀到」：這兩項的新版本與安全公告來源頁面上都沒有日期。
- NeuVector 的新版本來源只寫到月份（2026-11），這裡用的是安全公告 GHSA-3x2m-c67v-vw77 的日期。
- JBoss EAP 的 2026-12-21 是安全公告來源頁上最新的一筆（RHBA-2026:120616），那一筆是 RHBA（修正公告），不是 RHSA；最新的版本來源日期是 2026-11-11。
- OpenShift、Vault、GCM、Concert、Bob 昨天有更新，今天沒有新的公告或版本，回到無更新。
- OpenShift 今天新看到的 22 份公告都是 RHBA（修正公告），沒有新的 RHSA，各線的叢集版本也沒有變，列為無更新。
- Black Duck SCA 的文件頁 Last Updated 今天是 12/22/2026，版本仍是 2026.11.0，列為無更新。
- NKP、CI/CD、Coverity 今天有更新，不在這一張清單裡。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)（原廠最近一次更新 2026-12-22，版本，srm-k8s v1.92.0；最後檢查 2026-12-24）：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。沒有嘗試登入。srm-k8s（部署用的 Helm chart）最新仍是 2026-12-22 的 v1.92.0；這是 chart 的版本，不是 SRM 的 release notes，不能當成產品更新。

以下是個別來源或個別項目沒能確認，或有變動但不算產品更新，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- NKP：公告 #0070 沒有寫 NKP 受影響的版本、暫時措施與修正版；產品表是從 PDF 轉出的文字讀的。
- CI/CD：JFrog Artifactory 的 Self-Managed 版號仍讀不到（要登入）。RHSA-2026:121952 只讀了公告資料（CSAF），公告網頁沒有讀到。
- Coverity：2026.12.0 的頁面沒有讀到發布日期，只讀了最前面約 3,500 個字元。這一頁的網址是 coverity-current-release-notes.html，來源清單上的網址仍是 2026.9.1 那一頁（還打得開），清單要不要改等 George 決定。
- OpenShift：22 份 RHBA 只看了標題與日期。Red Hat Security Bulletins 頁今天有一筆的狀態從 Ongoing 變成 Resolved，是哪一筆沒有比對出來；最上面仍是 RHSB-2026-024。
- GCM：公告寫的修正版 2.1.0.0（IBM Quantum Safe Cryptography Manager）在文件站仍然沒有對應的文件頁；release notes 的網址仍轉到 2.0.0 的文件。
- JBoss EAP：文件最上面仍是 8.1 Update 9.1。知識庫文章 7149700 今天打得開，頁面上的更新時間沒有重新比對。
- 3scale：文件站的版本選單最上面仍是 2.16；修補版的號碼今天沒有重新讀。
- Vault：HashiCorp 的安全公告清單用一般方式讀回 429，改用瀏覽器開，最上面仍是 HCSEC-2026-64。
- Confluent Platform：安全公告清單用一般方式讀回 403，改用瀏覽器開，最上面和昨天相同。比對紀錄裡先前把最上面一筆的編號記錯，今天照頁面更正（有編號的最新是 CONFSA-2026-37）；這是更正紀錄，不是新的公告。
- NeuVector：舊的 SUSE 文件網址仍回 404，讀的是 https://open-docs.neuvector.com/releasenotes/5x ，最新仍是 5.7.0。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：OpenShift Pipelines；無法確認的：JFrog Artifactory（Self-Managed 的發行說明要登入才看得到）。
