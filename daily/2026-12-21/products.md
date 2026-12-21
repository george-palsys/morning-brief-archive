# 產品動態｜2026-12-21

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

上一份晨報是 2026-12-20，這一份是那之後的變化。26 項：有更新 1、無更新 23、無法確認 1、無公開來源 1。有更新的 1 項是 OpenShift，寫一則。

這一則是 OpenShift 4.16、4.14、4.12 的 Topology Aware Lifecycle Manager（TALM）安全更新（2026-12-20，Important），修 CVE-2026-155150（CVSS 9.9）。TALM 是裝在 ACM hub 上、用來分批升級一大群叢集的 Operator，沒有裝的客戶不受影響。5.0 到 4.19 今天沒有新的修補版。

今天是星期一，週末期間原廠的更新少，其餘 23 項都和昨天相同。JFrog Artifactory 仍然讀不到 Self-Managed 的版號，寫在最下面的各工具狀態裡。

### OpenShift：4.16、4.14、4.12 的 Topology Aware Lifecycle Manager（TALM）安全更新（2026-12-20，Important），修 CVE-2026-155150（CVSS 9.9）

→ [產品頁](../../products/openshift.md)

- 類別：安全公告
- 內容：
  - Red Hat Product Errata 在昨天晨報之後多了三份 OpenShift Container Platform 的安全公告，日期都是 2026-12-20，等級都是 Important。
  - RHSA-2026:119742「OpenShift Container Platform 4.16 CNF vRAN extras topology aware lifecycle manager update」。
  - RHSA-2026:119604「OpenShift Container Platform 4.14 CNF vRAN extras topology aware lifecycle manager update」。
  - RHSA-2026:119603「OpenShift Container Platform 4.12 CNF vRAN extras topology aware lifecycle manager update」。
  - 三份的公告資料各只列一個 CVE：CVE-2026-155150。Red Hat 的 CVE 頁寫：等級 Important，CVSS 3.1 是 9.9（CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:H），弱點類型 CWE-269（Improper Privilege Management），公開日期 2026-12-09。Red Hat 的資料把這個分數標成 draft（還沒定案）。這是 02:10 讀到的狀態；14:36 用 Red Hat Security Data API 再查，分數狀態已是 verified，見這一則最下面的「查證」。
  - Topology Aware Lifecycle Manager（TALM）是什麼：裝在 Red Hat Advanced Cluster Management（ACM）hub 叢集上的 Operator，用來分批升級與設定它管的一大群叢集，主要是電信業的 RAN 站點。不是 OpenShift 預設就有的元件，要另外安裝。
  - 漏洞內容，照 Red Hat 的說明：檢視原始碼時發現，租戶可以控制的升級資源有可能被用來入侵被管理的叢集。ImageBasedGroupUpgrade 可以指定一個 seed image，當成選定節點的作業系統；其他升級用的輸入可以把政策修正或 manifest 套用導到被管理的叢集；跨 namespace 的設定參照可能洩漏資料。根本原因是 Operator 用自己在 hub 上的權限做事，不是用提出要求的租戶的權限。
  - Red Hat 的聲明寫：上游的原始碼稽核把它判定為可以利用（信心高），但沒有實際對叢集執行程式碼驗證。攻擊者要先有在 ACM hub 上建立這類自訂資源的權限、一個會被 Operator 處理的 namespace，以及連得到的被管理叢集；要讓 seed image 被執行，被管理的叢集上還要有 image-based upgrade 的元件。
  - 修正的映像：4.16 是 topology-aware-lifecycle-manager-rhel9-operator；4.14 與 4.12 是 topology-aware-lifecycle-manager-rhel8-operator。4.16 那一份另外有幾個映像（aztp、operator-bundle、precache、recovery）標示為不含有問題的程式碼。
  - 緩解方法一欄寫「See the security bulletin for a detailed mitigation procedure.」，參考資料列了 RHSB-2026-022 與知識庫文章 https://access.redhat.com/kb/7151260 。這兩份今天都沒有打開。
  - CVE 的標題同時提到 openshift5 的 Operator 映像，但今天沒有看到 4.18 到 5.0 各線的對應公告。14:36 用 Red Hat Security Data API 再查：OpenShift Container Platform 5 的 openshift5/topology-aware-lifecycle-manager-rhel9-operator 列為 Affected（受影響），沒有列修正的公告；4.18 到 4.22 這幾條線在 API 的資料裡沒有出現，受不受影響仍然沒有查到。
  - 2026-12-20 另有四份 RHBA（RHBA-2026:119766、RHBA-2026:119764、RHBA-2026:119763、RHBA-2026:119599），標題是 4.20、4.22、4.21 的 latency tests extras 與 4.22 的 dpdk-base extras，不是安全公告，只看了標題。
  - 5.0、4.22、4.21、4.20、4.19 這五條線今天沒有新的修補版，最新仍是 5.0.6、4.22.27、4.21.47、4.20.51、4.19.60。
- 對我們的影響：只和有裝 TALM 的客戶有關，也就是用 ACM hub 管一大群叢集（電信、邊緣站點）的環境。只有單一叢集或幾個叢集、沒有裝這個 Operator 的客戶，今天不用動。
  - 先確認客戶有沒有裝：在 hub 叢集的 OperatorHub 已安裝清單裡找 Topology Aware Lifecycle Manager。我們的金融業與公部門客戶多半沒有裝，但要看過才能說沒有。
  - 有裝、而且在 4.16、4.14、4.12 的客戶：把 TALM Operator 更新到這三份公告的映像。這是 Operator 的更新，不是整個叢集升版。
  - 有裝、而且在 5.0 的客戶：Red Hat 的資料寫受影響、還沒有列修正的公告（14:36 查），先照 RHSB-2026-022 的緩解方法處理，並留意後續公告。
  - 有裝、但在 4.18 到 4.22 的客戶：今天沒有看到對應的公告，不要回答「不受影響」，請對方到 CVE 頁按版本查。
  - 分數 9.9 但等級是 Important，原因在前提：攻擊者要先在 hub 上有建立升級資源的權限。hub 上有多個團隊或租戶共用的環境風險才高；只有平台管理員能進 hub 的環境，風險低得多。這一句是我依 Red Hat 的聲明整理的。
  - 緩解方法在 RHSB-2026-022。12-16 晨報提過這份公告的 OLMConfig 緩解設定，離線安裝的客戶本來就要套；今天沒有重讀這份公告，它和這個 CVE 的對應細節沒有核對。
  - 離線環境的客戶要先把新的 Operator 映像同步進私有 registry。
  - 今天沒有實際安裝這些更新。
- 來源：https://access.redhat.com/errata/RHSA-2026:119742 、https://access.redhat.com/errata/RHSA-2026:119604 、https://access.redhat.com/errata/RHSA-2026:119603 （都是 2026-12-20）；https://access.redhat.com/security/cve/CVE-2026-155150 （公開日期 2026-12-09）。讀了 Red Hat Product Errata 的清單、三份 RHSA 的公告資料（標題、等級、CVE、映像清單），以及 CVE-2026-155150 的 Red Hat 資料（說明、聲明、分數、緩解方法一欄）。RHSB-2026-022 與知識庫文章 7151260 今天沒有打開；四份 RHBA 只看了標題。
- 查證：Red Hat：Important，CVSS 3.1 9.9（分數狀態 verified，沒有標 draft）；NVD：查無這一筆（API 回 totalResults 0）；KEV：未列入（catalogVersion 2026.12.18）；EPSS：尚無分數（12/21 14:44 查）
  - 查證用的連結：https://access.redhat.com/security/cve/CVE-2026-155150 、https://nvd.nist.gov/vuln/detail/CVE-2026-155150 、https://www.cisa.gov/known-exploited-vulnerabilities-catalog 、https://api.first.org/data/v1/epss?cve=CVE-2026-155150 。Red Hat 與 KEV 是 14:36 查的，NVD 與 EPSS 是 14:44 查的。

#### 今日無更新

23 項，逐項列出。「原廠最近一次更新」是各來源中新版本或安全公告最新一筆的日期，「最後檢查」是 GeorgeAI 去看的日期。完整的表在 [26 項產品現況](../../products/README.md)。

- WebSphere Application Server 見產品頁：原廠最近一次更新 2026-12-15（公告），最後檢查 2026-12-21
- WebSphere Liberty 26.0.0.11：原廠最近一次更新 2026-12-15（公告），最後檢查 2026-12-21
- MQ 見產品頁：原廠最近一次更新 2026-12-08（公告），最後檢查 2026-12-21
- Instana 見產品頁：原廠最近一次更新 2026-12-17（版本），最後檢查 2026-12-21
- Turbonomic 8.21.5：原廠最近一次更新 2026-12-12（公告），最後檢查 2026-12-21
- Black Duck SCA 2026.11.0：原廠最近一次更新 2026-12-15（版本），最後檢查 2026-12-21
- Coverity 2026.9.1：原廠最近一次更新 2026-11-24（版本），最後檢查 2026-12-21
- Seeker 2026.5.1：原廠最近一次更新 2026-07-07（版本），最後檢查 2026-12-21
- NeuVector 5.7.0：原廠最近一次更新 2026-11-20（公告），最後檢查 2026-12-21
- AppScan 見產品頁：原廠最近一次更新 未讀到，最後檢查 2026-12-21
- JBoss EAP 8.1 Update 9.1：原廠最近一次更新 2026-12-16（公告），最後檢查 2026-12-21
- CI/CD 見產品頁：原廠最近一次更新 2026-12-17（版本，OpenShift Pipelines），最後檢查 2026-12-21
- Concert 3.1.0.3：原廠最近一次更新 2026-12-18（公告），最後檢查 2026-12-21
- GCM 2.0.0：原廠最近一次更新 2026-10-29（公告），最後檢查 2026-12-21
- QSE 2.4.0.0：原廠最近一次更新 2026-12-18（版本），最後檢查 2026-12-21
- Vault 2.2.2：原廠最近一次更新 2026-12-17（公告），最後檢查 2026-12-21
- Bob 見產品頁：原廠最近一次更新 2026-11-12（公告），最後檢查 2026-12-21
- 3scale 2.16.4：原廠最近一次更新 未讀到，最後檢查 2026-12-21
- JBCS httpd 2.4.62 SP9：原廠最近一次更新 2026-12-16（公告），最後檢查 2026-12-21
- Rancher / RKE2 見產品頁：原廠最近一次更新 2026-12-17（版本），最後檢查 2026-12-21
- NKP 2.19：原廠最近一次更新 2026-12-18（公告），最後檢查 2026-12-21
- Confluent Platform 8.4.1：原廠最近一次更新 2026-11-19（公告），最後檢查 2026-12-21
- Palsys One 見產品頁：原廠最近一次更新 2026-12-17（版本），最後檢查 2026-12-21

說明：

- AppScan、3scale 寫「未讀到」：這兩項的新版本與安全公告來源頁面上都沒有日期。
- NeuVector 的新版本來源只寫到月份（2026-11），這裡用的是安全公告 GHSA-3x2m-c67v-vw77 的日期。
- JBoss EAP 的 2026-12-16 是安全公告來源頁上最新的一筆，那一筆是 RHBA（修正公告），不是 RHSA；最新的版本來源日期是 2026-11-11。
- Coverity 用的是 2026.9.1 的日期；Polaris 頁面的 12/18/2026 是頁面日期，不是 Coverity 的正式版，不算。
- Instana 用的是 Standard Edition 1.16.1 的日期（2026-12-17）；發行說明頁的 Last Updated 2026-12-18 是頁面修改日期，不算。
- 這些日期取自 02:10 那次檢查留下的各來源紀錄，下午改寫成 v5 時沒有重新打開原廠頁面。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)（原廠最近一次更新 2026-11-17，版本，srm-k8s v1.91.0；最後檢查 2026-12-21）：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。沒有嘗試登入。

以下是個別來源或個別項目沒能確認，或有變動但不算產品更新，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- OpenShift：4.18 到 5.0 各線的 TALM 受不受 CVE-2026-155150 影響、修了沒有，沒有查到；RHSB-2026-022 與知識庫文章 7151260 今天沒有打開；四份 RHBA 只看了標題。
- Coverity：Polaris 的 release notes 頁面日期仍是 12/18/2026，和昨天相同；地端的 Coverity 仍是 2026.9.1，當成無更新。
- Vault：最新仍是 2.2.2，當成無更新。HashiCorp 的安全公告清單用一般方式讀回 429，改用瀏覽器開；最上面仍是 HCSEC-2026-64（Updated December 17, 2026），和昨天相同。
- CI/CD：12 個工具今天都沒有新版本或新公告。OpenShift Pipelines 的文件站入口今天轉到 1.25 的文件（昨天是 1.24）；1.25.0 的 errata 先前已經記過，不算今天的更新。
- Rancher / RKE2：RKE2 的 GitHub 發行頁最上面仍是 v1.38.0-rc1+rke2r1（2026-12-18），是候選版本（release candidate），不算產品更新；Rancher 與 RKE2 文件各頁的版本清單和昨天相同，當成無更新。
- NeuVector：舊的 SUSE 文件網址仍回 404，讀的是 https://open-docs.neuvector.com/releasenotes/5x ，最新仍是 5.7.0。
- Confluent Platform：安全公告頁用一般方式讀回 403，改用瀏覽器開，清單最上面和昨天相同。
- NKP：Nutanix 的安全公告清單和昨天相同，最上面幾份的日期仍是 Dec 18, 2026。
- GCM：release notes 的網址轉到 2.0.0 的文件，頁面 Last Updated 仍是 2026-06-06。
- Concert：IBM 安全公告查詢「IBM Concert Software」最上面仍是 node/7301650 與 node/7301647（2026-12-18，昨天晨報寫過），今天沒有新的，當成無更新。
- WebSphere Application Server、WebSphere Liberty、MQ 等 IBM 產品：IBM 安全公告的 10 個查詢，結果都和昨天相同。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：沒有；無法確認的：JFrog Artifactory（Self-Managed 的發行說明要登入才看得到）。
