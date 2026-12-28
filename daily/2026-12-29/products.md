# 產品動態｜2026-12-29

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

26 項產品今天都檢查過：有更新 2 項、無更新 22 項、無法確認 1 項、無公開來源 1 項。有更新的兩項：GCM（IBM 安全公告，修正要升級到改名後的 2.1.0.0）、CI/CD（Sonatype Nexus Repository 3.99.3 修補版）。

#### 今日有更新

### GCM：IBM 發布安全公告，隨附的 Python 套件有 36 個 CVE，2.0.0.0 到 2.0.3.0 受影響，修正是升級到 IBM Quantum Safe Cryptography Manager 2.1.0.0

→ [產品頁](../../products/gcm.md)

- 類別：安全公告
- 內容：
  - IBM 發布安全公告 node/7302797，標題是「Multiple security vulnerabilities have been identified in Python packages shipped with IBM Guardium Cryptography Manager (GCM)」。IBM 的查詢結果把日期列為 2026-12-28、等級列為 High。
  - 受影響：IBM Guardium Cryptography Manager 2.0.0.0 到 2.0.3.0。
  - 修正：公告寫升級到 IBM Quantum Safe Cryptography Manager 2.1.0.0，檔案是 qscm-2.1.0.0.tgz，從 Passport Advantage 下載。沒有暫時措施（Workarounds and Mitigations: None）。
  - 我用程式從公告文字數到 36 個不重複的 CVE 編號，分在五個 Python 套件：filelock 8 個、urllib3 3 個、Authlib 8 個、LiteLLM 2 個、PyJWT 15 個。
  - 公告上分數最高的七個，今天逐一查證的就是這七個：
  - CVE-2026-96760、CVE-2026-104056：Authlib（Python 的 OAuth 與 JWT 函式庫）。公告寫 CVSS 9.8，分數來源是 CISA ADP。這兩個在 2026-12-26 晨報寫的 Instana 公告裡也出現過。
  - CVE-2026-114615、CVE-2026-114616：Authlib。公告寫 CVSS 9.1。
  - CVE-2026-102266、CVE-2026-102267、CVE-2026-102268：PyJWT（Python 的 JWT 函式庫）。公告寫 CVSS 9.1。
  - Red Hat 對這七個的評分大多比較低：CVE-2026-96760 是 7.5（Important）、CVE-2026-104056 是 5.9（Moderate，draft）、CVE-2026-114615、CVE-2026-114616、CVE-2026-102266、CVE-2026-102267 都是 7.4（Important），只有 CVE-2026-102268 是 9.1（Critical）。兩邊不一致，照來源各自寫。
  - LiteLLM 的兩個 CVE，公告寫的分數是 6.5 與 7.7，不在最高的七個裡，編號沒有另外查證，這裡不寫。今天「新知識」第一則寫的是 LiteLLM 被攻擊的實例。
  - 公告頁面的 Change History 寫「28 Dec 2027: Initial Publication」，年份應該是筆誤；日期照 IBM 查詢結果的 2026-12-28 寫。
- 對我們的影響：有 GCM 2.0.x 的客戶要知道兩件事：有一份高分的安全公告，而且修正版本換了產品名稱。
  - 修正只有升級一條路，沒有暫時措施。升級的目標是 2.1.0.0，名稱是 IBM Quantum Safe Cryptography Manager。
  - 2.1.0.0 的文件今天還是找不到：IBM 文件站的 quantum-safe-cm/2.1.0 頁面打不開，GCM 的 release notes 仍然導到 2.0.0。所以升級步驟、前置條件我都還沒有讀到，不能寫。
  - 離線（air-gapped）環境要先從 Passport Advantage 取得 qscm-2.1.0.0.tgz 再帶進去。
  - 公告沒有寫這些套件用在 GCM 的哪一個元件，也沒有寫在 GCM 裡能不能被利用；這類公告通常是把產品帶到的函式庫漏洞全部列出來。這一句是我的理解，不是公告的說法。
  - 七個 CVE 今天都不在 CISA KEV，EPSS 都低於 0.005。
  - 這份公告又用新名稱寫修正版本；2026-12-21 的 GCM 公告（node/7301840）已經出現過 2.1.0.0 與新名稱。產品清單上的名稱要不要改，列在最後請 George 決定。
  - 其餘 29 個 CVE 沒有逐一查證，沒有寫出編號。沒有實際升級過。
- 來源：https://www.ibm.com/support/pages/node/7302797 （IBM 查詢結果列 2026-12-28）。讀了公告的受影響版本、修正、暫時措施與 Change History；CVE 清單是用程式整理的，逐一查證的是分數最高的七個。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-96760：Red Hat：Important，CVSS 3.1 7.5（分數狀態 verified，沒有標 draft）；NVD：Awaiting Analysis，CISA-ADP 的 CVSS 3.1 9.8，CWE-20、CWE-347、CWE-358、CWE-670；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.00467，百分位 0.41759（分數日期 2026-12-28）（12/29 02:18 查）
  - CVE-2026-104056：Red Hat：Moderate，CVSS 3.1 5.9（分數狀態 draft）；NVD：Awaiting Analysis，CISA-ADP 的 CVSS 3.1 9.8，CWE-345、CWE-346、CWE-829；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.00168，百分位 0.05783（分數日期 2026-12-28）（12/29 02:18 查）
  - CVE-2026-114615：Red Hat：Important，CVSS 3.1 7.4（分數狀態 verified，沒有標 draft）；NVD：Analyzed，CNA（security-advisories@github.com） 的 CVSS 3.1 7.4、NVD 的 CVSS 3.1 9.1，CWE-184、CWE-347；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.00213，百分位 0.11651（分數日期 2026-12-28）（12/29 02:18 查）
  - CVE-2026-114616：Red Hat：Important，CVSS 3.1 7.4（分數狀態 verified，沒有標 draft）；NVD：Analyzed，CNA（security-advisories@github.com） 的 CVSS 3.1 7.4、NVD 的 CVSS 3.1 9.1，CWE-287、CWE-326、CWE-1391；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.00277，百分位 0.20784（分數日期 2026-12-28）（12/29 02:18 查）
  - CVE-2026-102266：Red Hat：Important，CVSS 3.1 7.4（分數狀態 verified，沒有標 draft）；NVD：Analyzed，CNA（security-advisories@github.com） 的 CVSS 3.1 7.4、NVD 的 CVSS 3.1 9.1，CWE-347；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.00225，百分位 0.13313（分數日期 2026-12-28）（12/29 02:18 查）
  - CVE-2026-102267：Red Hat：Important，CVSS 3.1 7.4（分數狀態 verified，沒有標 draft）；NVD：Analyzed，CNA（security-advisories@github.com） 的 CVSS 3.1 7.4、NVD 的 CVSS 3.1 9.1，CWE-200、CWE-345、CWE-918；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.00159，百分位 0.04868（分數日期 2026-12-28）（12/29 02:18 查）
  - CVE-2026-102268：Red Hat：Critical，CVSS 3.1 9.1（分數狀態 verified，沒有標 draft）；NVD：Analyzed，CNA（security-advisories@github.com） 的 CVSS 3.1 9.1，CWE-347；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.00266，百分位 0.19271（分數日期 2026-12-28）（12/29 02:18 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 9 個 CVE 都查了 Red Hat 的 CVE 資料，8 個有資料，1 個回 404。

### CI/CD（Nexus Repository）：Sonatype Nexus Repository 3.99.3 發布，修補版，修三個問題，其中兩個是高可用（HA）部署的死結

→ [產品頁](../../products/cicd.md)

- 類別：新版本
- 內容：
  - Sonatype 在 3.99.0 的 release notes 頁加了「3.99.3 – December 28, 2026」，頁面的最後修改日期也是 2026-12-28。上一版 3.99.2 是 2026-12-10。
  - 3.99.3 只有 Bug Fixes 三項，沒有新功能：
  - NEXUS-55262：高可用（HA）部署裡，同時有多個請求要同一個 Maven 構件時，更新資產與元件紀錄不再發生死結；說明寫可以減少代理下載失敗。
  - NEXUS-56653：HA 的資料庫結構升級不再和執行中的排程工作互相鎖死，遇到鎖衝突會重試；說明寫可以避免升級在系統正常運作時失敗。
  - NEXUS-56591：在 Nexus One 介面產生 Support ZIP 時，支援超過 30 秒的請求，比較大的壓縮檔不會逾時。
  - 3.99.3 這一段沒有列 CVE。
  - CI/CD 其餘工具今天沒有更新：OpenShift Pipelines 仍是 1.25、OpenShift GitOps 仍是 1.23，Tekton Pipelines 仍是 v1.20.0，Argo CD v3.7.0-rc1 還是候選版，不算。JFrog Artifactory 的版號讀不到（要登入）。
- 對我們的影響：這是修補版；用 HA 部署的客戶比較需要看，單機部署的影響小。
  - 兩個死結修正都寫明是 HA 部署。HA 是 Nexus Repository Pro 的功能；用社群版或單機的環境，這兩項碰不到。這一句的前半是我對產品版別的理解，今天沒有打開 Sonatype 的版別說明確認。
  - NEXUS-56653 是「升級時」的問題：準備從 3.99.x 之前的版本升上來的 HA 環境，直接升到 3.99.3 比較保險。
  - 離線環境的 Maven 代理倉庫如果常看到下載失敗又查不出原因，可以對照 NEXUS-55262 的描述。
  - 沒有安全性修正，不用為了資安趕著升。
  - 只讀了 release notes 的 3.99.3 這一段；沒有實際安裝。
- 來源：https://help.sonatype.com/en/sonatype-nexus-repository-3-99-0-release-notes.html （3.99.3，2026-12-28）；入口是 https://help.sonatype.com/en/release-notes.html 。讀了 3.99.3 的 Bug Fixes 三項；各 issue 的細節沒有打開。
- 查證：來源頁沒有寫 CVE 編號，這一則沒有要查的 CVE。

#### 今日無更新

22 項，逐項列出。「原廠最近一次更新」是各來源中新版本或安全公告最新一筆的日期，「最後檢查」是 GeorgeAI 去看的日期。完整的表在 [26 項產品現況](../../products/README.md)。

- WebSphere Application Server 見產品頁：原廠最近一次更新 2026-12-15（公告），最後檢查 2026-12-29
- WebSphere Liberty 26.0.0.11：原廠最近一次更新 2026-12-15（公告），最後檢查 2026-12-29
- MQ 見產品頁：原廠最近一次更新 2026-12-08（公告），最後檢查 2026-12-29
- Instana 見產品頁：原廠最近一次更新 2026-12-24（公告），最後檢查 2026-12-29
- Turbonomic 8.21.5：原廠最近一次更新 2026-12-23（公告），最後檢查 2026-12-29
- Black Duck SCA 2026.11.0：原廠最近一次更新 2026-12-15（版本），最後檢查 2026-12-29
- Coverity 2026.12.0：原廠最近一次更新 2026-12-22（版本），最後檢查 2026-12-29
- Seeker 2026.5.1：原廠最近一次更新 2026-07-07（版本），最後檢查 2026-12-29
- NeuVector 5.7.0：原廠最近一次更新 2026-11-20（公告），最後檢查 2026-12-29
- AppScan 見產品頁：原廠最近一次更新 未讀到，最後檢查 2026-12-29
- JBoss EAP 8.1 Update 9.1：原廠最近一次更新 2026-12-21（公告），最後檢查 2026-12-29
- Concert 3.1.0.4：原廠最近一次更新 2026-12-23（公告），最後檢查 2026-12-29
- QSE 2.4.0.0：原廠最近一次更新 2026-12-18（版本），最後檢查 2026-12-29
- Vault 2.2.3：原廠最近一次更新 2026-12-21（版本），最後檢查 2026-12-29
- Bob 見產品頁：原廠最近一次更新 2026-12（版本），最後檢查 2026-12-29
- OpenShift 5.0.6：原廠最近一次更新 2026-12-21（公告），最後檢查 2026-12-29
- 3scale 2.16.5：原廠最近一次更新 2026-12-23（版本），最後檢查 2026-12-29
- JBCS httpd 2.4.62 SP9：原廠最近一次更新 2026-12-16（公告），最後檢查 2026-12-29
- Rancher / RKE2 見產品頁：原廠最近一次更新 2026-12-17（版本），最後檢查 2026-12-29
- NKP 2.19：原廠最近一次更新 2026-12-22（公告），最後檢查 2026-12-29
- Confluent Platform 8.4.1：原廠最近一次更新 2026-11-19（公告），最後檢查 2026-12-29
- Palsys One 見產品頁：原廠最近一次更新 2026-12-27（版本），最後檢查 2026-12-29

說明：

- AppScan 寫「未讀到」：這一項的新版本與安全公告來源頁面上都沒有日期。
- NeuVector 的新版本來源只寫到月份（2026-11），這裡用的是安全公告 GHSA-3x2m-c67v-vw77 的日期。
- JBoss EAP 的 2026-12-21 是安全公告來源頁上最新的一筆（RHBA-2026:120616），那一筆是 RHBA（修正公告），不是 RHSA；最新的版本來源日期是 2026-11-11。
- Palsys One 的「原廠最近一次更新」寫 2026-12-27，是 HCL AppScan on Cloud 的 What's new 最上面那一筆標的日期（New on December 27, 2026），2026-12-26 已經讀到並寫過，今天不算新的更新。
- OpenShift 今天沒有新的公告，Red Hat Product Errata 的篩選最上面仍是 RHBA-2026:122173（2026-12-23），列為無更新。
- QSE 的 What's new 頁 Last Updated 仍是 2026-12-24，最上面的版本仍是 2.4.0.0，列為無更新。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)（原廠最近一次更新 2026-12-22，版本，srm-k8s v1.92.0；最後檢查 2026-12-29）：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。沒有嘗試登入。srm-k8s（部署用的 Helm chart）最新仍是 2026-12-22 的 v1.92.0；這是 chart 的版本，不是 SRM 的 release notes，不能當成產品更新。

以下是個別來源或個別項目沒能確認，或有變動但不算產品更新，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- CI/CD：JFrog Artifactory 的 Self-Managed 版號仍讀不到（要登入）。Sonatype Nexus Repository 有更新，整項列為有更新；其餘 10 個工具今天都確認沒有更新。Argo CD 的發行頁仍有 v3.7.0-rc1，是候選版本，不算。
- GCM：公告寫的修正版 2.1.0.0（IBM Quantum Safe Cryptography Manager）在文件站仍然沒有對應的文件頁；release notes 的網址仍轉到 2.0.0 的文件。產品現況表的版本先維持 2.0.0。公告列的 36 個 CVE 只逐一查證分數最高的七個。
- Rancher / RKE2：rke2 的發行頁有 v1.38.0-rc3，是預先發行版本，不算。
- Palsys One：HCL AppScan on Cloud 最上面那一筆的日期仍寫 December 27, 2026；功能是不是已經上線無法從頁面確認。
- Coverity：2026.12.0 那一頁的網址是 coverity-current-release-notes.html，來源清單上的網址仍是 2026.9.1 那一頁（還打得開），清單要不要改等 George 決定。
- OpenShift：Red Hat 的安全資料（CSAF）2026-12-26 之後有 0 筆公告。
- Turbonomic：公告寫的 8.22.0 與修補 8.22.0.1 在文件站還沒有看到，文件站最新仍是 8.21.5；產品現況表的版本先不改。
- Vault：HashiCorp 的安全公告清單用一般方式讀回 429，改用瀏覽器開，最上面仍是 HCSEC-2026-64。
- Confluent Platform：安全公告清單用一般方式讀回 403，改用瀏覽器開，最上面和昨天相同（有編號的最新是 CONFSA-2026-37）。
- NeuVector：舊的 SUSE 文件網址仍回 404，讀的是 https://open-docs.neuvector.com/releasenotes/5x ，最新仍是 5.7.0。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：Sonatype Nexus Repository；無法確認的：JFrog Artifactory（Self-Managed 的發行說明要登入才看得到）；其餘 10 個工具無更新。
