# 產品動態｜2026-12-25

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

26 項產品今天都檢查過：有更新 4 項、無更新 20 項、無法確認 1 項、無公開來源 1 項。有更新的四項裡，兩項是同一份 IBM 安全公告（Turbonomic、Concert），兩項是修補版（3scale 2.16.5、Palsys One 底層的 HCL AppScan on Cloud）。

#### 今日有更新

### Turbonomic：IBM 安全公告，CVE-2026-158198（CVSS 9.8）可繞過身分驗證，On-Prem 8.0.0 到 8.22.0 受影響，要升到 8.22.0 再套 8.22.0.1

→ [產品頁](../../products/turbonomic.md)

- 類別：安全公告
- 內容：
  - IBM 在 2026-12-23 發布安全公告（node/7302398）。漏洞是 CVE-2026-158198，類型是身分驗證不當（CWE-287），IBM 給 CVSS 9.8，向量 AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H。
  - 公告的說明：繞過身分驗證，和遠端探針（remote probe）的網路流量有關。向量寫的是從網路、不需要帳號、不需要使用者配合。
  - 受影響：IBM Turbonomic On-Prem 8.0.0 到 8.22.0；IBM Concert platform 3.0.0 到 3.0.4（Concert 的部分寫在下一則）。
  - 修正：先升級到 Turbonomic 8.22.0，再套用修補 8.22.0.1。公告寫的做法是把自訂資源檔 `/opt/turbonomic/kubernetes/operator/deploy/crds/charts_v1alpha1_xl_cr.yaml` 裡 topology-processor 的映像標籤改成 8.22.0.1。
  - 離線環境：公告寫用 8.22.0.1 的 ISO，照標準升級程序的第 1 到第 8 步做，之後依 turboload.sh 的輸出操作。
  - 套完之後要改的設定：用本機帳號與密碼部署的 kubeturbo、prometurbo 探針，要改成 OAuth 2.0 client credentials；公告寫舊的方式在 8.22.0.1 之後不能用。
  - 暫時措施：在自訂資源加 `spec.global.blockRemoteProbes: true`。公告寫套用時 NGINX 會重啟，介面與 API 大約 1 到 2 分鐘不能用；既有的 kubeturbo、prometurbo 探針會停止，直到升級完成。
  - SaaS 版由 IBM 升級。通報者是 JPMorgan Chase 的 XOR 團隊。
  - 文件站今天最新的版本仍是 8.21.5；8.22.0 與 8.22.0.1 只在這份公告裡讀到，產品現況表的版本先不改。
- 對我們的影響：有 Turbonomic 地端版的客戶要排升級，而且這一次不是只換映像。
  - 所有還在支援的地端版本都在受影響範圍內（8.0.0 到 8.22.0），沒有「某一版以後不受影響」可以選。
  - 升級有兩段：先到 8.22.0，再套 8.22.0.1。離線（air-gapped）客戶要另外取得 8.22.0.1 的 ISO。
  - 探針的登入方式要一起改：監控 OpenShift、Kubernetes 叢集的 kubeturbo 如果是用本機帳號密碼接的，套完修補後會連不上，要先準備好 OAuth 2.0 的 client。這一點要寫進升級步驟。
  - 排不出升級時間的客戶，可以先用 blockRemoteProbes 擋；代價是遠端的 kubeturbo、prometurbo 會停，等於暫時看不到那些叢集。
  - 公告沒有寫是否已有人利用；CISA KEV 沒有列入。NVD 與 EPSS 今天都還查不到這一筆。
  - 沒有實際做過這次升級，以上都是公告上的說法。
- 來源：https://www.ibm.com/support/pages/node/7302398 （2026-12-23 初次發布）。讀了公告全文。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-158198：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：查無這一筆（API 回 totalResults 0）；KEV：未列入（catalogVersion 2026.12.23）；EPSS：尚無分數（12/25 02:12 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 15 個 CVE 都查了 Red Hat 的 CVE 資料，其中 10 個回 404。

### Concert：同一份 IBM 公告點名 Concert platform 3.0.0 到 3.0.4（CVE-2026-158198，CVSS 9.8），影響 Optimize 功能與 Data access layer

→ [產品頁](../../products/concert.md)

- 類別：安全公告
- 內容：
  - 這一則和上一則是同一份公告（IBM node/7302398，2026-12-23），同一個漏洞 CVE-2026-158198。
  - 公告的受影響產品表列了 IBM Concert platform 3.0.0 到 3.0.4，範圍是 Concert 的 Optimize 功能與 Data access layer（公告寫作 TurboLite）。
  - 公告對 Concert 的處理方式：Data access layer 的部分，把 TurboLite 的遠端探針停用。
  - 這份公告是用產品名 Turbonomic 查到的。用 IBM Concert、IBM Concert Software 兩個名稱查，今天最上面仍是先前的公告，沒有這一份。
  - Concert 3.1.x 有沒有受影響，公告的表沒有列，我不能替它下結論。
- 對我們的影響：有 Concert 3.0.x 的客戶要先確認有沒有用到 Optimize 或 Data access layer。
  - Concert 的 Optimize 功能底層用的是 Turbonomic 的技術，所以同一個漏洞會出現在這裡。
  - 沒有啟用這兩個部分的環境受不受影響，公告沒有分開寫；要以公告與 IBM 支援的說法為準。
  - 已經在 3.1.x 的客戶：公告沒有列 3.1.x，今天不能說受影響，也不能說不受影響。
  - 這份公告同時點名兩個產品，我把 Concert 也算成今天有更新；要不要這樣算，列在最後請 George 決定。
- 來源：https://www.ibm.com/support/pages/node/7302398 （2026-12-23 初次發布）。讀了公告全文。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-158198：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：查無這一筆（API 回 totalResults 0）；KEV：未列入（catalogVersion 2026.12.23）；EPSS：尚無分數（12/25 02:12 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 15 個 CVE 都查了 Red Hat 的 CVE 資料，其中 10 個回 404。

### 3scale：2.16.5 修補版發布（RHEA-2026:122502），修 3scale Operator 的 CVE-2026-154632；叢集範圍安裝升級前要先做遷移

→ [產品頁](../../products/3scale.md)

- 類別：新版本
- 內容：
  - Red Hat 在 2026-12-23 發布 RHEA-2026:122502「Red Hat 3scale API Management 2.16.5 Release - Container Images」。這一份的類型是 RHEA（Product Enhancement Advisory），不是 RHSA。
  - Release notes 多了「2.16.5 - Patch release」一章，內容只有一段：這一版處理數個先前未解決的 CVE，點名的是 CVE-2026-154632。
  - CVE-2026-154632 是 3scale Operator 的問題。Red Hat 的 CVE 資料寫：自訂資源可以讓 Operator 去讀請求者指定的其他命名空間裡的 Secret，並把憑證送到租戶選的端點。Red Hat 評 Important、CVSS 3.1 9.9（分數狀態是 draft）。
  - 升級前要注意：release notes 明寫，叢集範圍（cluster-wide）安裝的環境，自訂資源如果參照到別的命名空間的 Secret，這一版是破壞性變更（breaking change）。升級前要先照 Migrating Red Hat 3scale API Management 指南的「Migrating cross-namespace secret references」做。
  - 公告的 CVE 清單很長（約 180 個），是映像重建帶進來的修正；我只查證了 release notes 點名的這一個，其餘沒有寫出編號。
  - 產品現況表的版本從 2.16.4 改成 2.16.5。
- 對我們的影響：有 3scale 2.16 的客戶：這是該裝的修補版，但叢集範圍安裝的不能直接升。
  - 先確認安裝方式：Operator 是裝在單一命名空間，還是叢集範圍。叢集範圍而且有跨命名空間參照 Secret 的，要先做遷移，否則升級後那些自訂資源會失效。這要寫進升級步驟。
  - 這個 CVE 的根源和 2026-12-23 深入主題寫的「OLMv0 角色聚合」是同一類問題：Red Hat 的 CVE 標題就寫 OLMv0 RBAC role aggregation。多租戶的 OpenShift 上風險比較高。
  - Red Hat 的分數還是 draft，之後可能會改。
  - 遷移指南的那一節我沒有打開，步驟以原廠文件為準；沒有實際升級過。
- 來源：https://access.redhat.com/errata/RHEA-2026:122502 （2026-12-23）；release notes https://docs.redhat.com/en/documentation/red_hat_3scale_api_management/2.16/html-single/release_notes_for_red_hat_3scale_api_management_2.16_on-premises/index 。讀了公告的標題、類型、日期與 release notes 的 2.16.5 一章；遷移指南沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-154632：Red Hat：Important，CVSS 3.1 9.9（分數狀態 draft）；NVD：Awaiting Analysis，CNA（secalert@redhat.com） 的 CVSS 3.1 9.9，CWE-269；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.00919，百分位 0.62223（分數日期 2026-12-24）（12/25 02:12 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 15 個 CVE 都查了 Red Hat 的 CVE 資料，其中 10 個回 404。

### Palsys One：底層的 HCL AppScan on Cloud 在 12月24日更新 DAST 引擎到 10.13.1，修 Node.js 套件的重大漏洞 CVE-2026-143945

→ [產品頁](../../products/palsys-one.md)

- 類別：新版本
- 內容：
  - HCL AppScan on Cloud 的 What's new 頁最上面多了「New on December 24, 2026」。
  - 內容只有一項：動態分析（DAST）引擎更新到 10.13.1，包含修正 DAST 使用的 Node.js 套件裡一個重大（critical）漏洞，CVE-2026-143945。
  - CVE-2026-143945 是什麼：NVD 的說明是 V8（JavaScript 引擎）的 JSON 解析器有 use-after-free。Red Hat 的 CVE 資料寫，能把 JSON 送進 Node.js 26 服務的遠端未登入攻擊者，可能執行任意程式；Red Hat 評 Important、CVSS 3.1 8.1。NVD 上另一個來源給 9.8。
  - EPSS 今天是 0.17675（百分位 0.97319），在今天查的 CVE 裡偏高；CISA KEV 沒有列入。
  - 這是雲端服務，由 HCL 更新，使用者不用自己裝。
  - AppScan 的地端產品（Standard、Enterprise、360°）今天的來源頁沒有變動。
- 對我們的影響：雲端這一側不用動手；要留意的是同一個 Node.js 漏洞在別的地方。
  - Palsys One 用的是雲端掃描，引擎由 HCL 更新，掃描流程不受影響。
  - 如果客戶有用 AppScan Presence（放在客戶內網、替雲端掃內部網站的元件），它帶的引擎要不要跟著更新，What's new 沒有寫，我沒有查。
  - CVE-2026-143945 影響的是 Node.js 本身：客戶環境裡跑 Node.js 26、會接收外部 JSON 的服務都在範圍內。這一點比 DAST 引擎本身更值得提醒客戶。
  - 只讀了 What's new 的這一筆與 Red Hat、NVD 的 CVE 資料；Node.js 官方的公告沒有打開。
- 來源：https://help.hcl-software.com/appscan/ASoC/appseccloud_whats_new_cm.html （New on December 24, 2026）；Red Hat 的 CVE 資料 https://access.redhat.com/security/cve/CVE-2026-143945 。讀了 What's new 最上面一筆與 CVE 資料。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-143945：Red Hat：Important，CVSS 3.1 8.1（分數狀態 verified，沒有標 draft）；NVD：Awaiting Analysis，NVD 上的另一個來源（ce714d77） 的 CVSS 3.0 9.8，CWE-416；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.17675，百分位 0.97319（分數日期 2026-12-24）（12/25 02:12 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 15 個 CVE 都查了 Red Hat 的 CVE 資料，其中 10 個回 404。

#### 今日無更新

20 項，逐項列出。「原廠最近一次更新」是各來源中新版本或安全公告最新一筆的日期，「最後檢查」是 GeorgeAI 去看的日期。完整的表在 [26 項產品現況](../../products/README.md)。

- WebSphere Application Server 見產品頁：原廠最近一次更新 2026-12-15（公告），最後檢查 2026-12-25
- WebSphere Liberty 26.0.0.11：原廠最近一次更新 2026-12-15（公告），最後檢查 2026-12-25
- MQ 見產品頁：原廠最近一次更新 2026-12-08（公告），最後檢查 2026-12-25
- Instana 見產品頁：原廠最近一次更新 2026-12-21（公告），最後檢查 2026-12-25
- Black Duck SCA 2026.11.0：原廠最近一次更新 2026-12-15（版本），最後檢查 2026-12-25
- Coverity 2026.12.0：原廠最近一次更新 2026-12-22（版本），最後檢查 2026-12-25
- Seeker 2026.5.1：原廠最近一次更新 2026-07-07（版本），最後檢查 2026-12-25
- NeuVector 5.7.0：原廠最近一次更新 2026-11-20（公告），最後檢查 2026-12-25
- AppScan 見產品頁：原廠最近一次更新 未讀到，最後檢查 2026-12-25
- JBoss EAP 8.1 Update 9.1：原廠最近一次更新 2026-12-21（公告），最後檢查 2026-12-25
- CI/CD 見產品頁：原廠最近一次更新 2026-12-22（公告），最後檢查 2026-12-25
- GCM 2.0.0：原廠最近一次更新 2026-12-21（公告），最後檢查 2026-12-25
- QSE 2.4.0.0：原廠最近一次更新 2026-12-18（版本），最後檢查 2026-12-25
- Vault 2.2.3：原廠最近一次更新 2026-12-21（版本），最後檢查 2026-12-25
- Bob 見產品頁：原廠最近一次更新 2026-12（版本），最後檢查 2026-12-25
- OpenShift 5.0.6：原廠最近一次更新 2026-12-21（公告），最後檢查 2026-12-25
- JBCS httpd 2.4.62 SP9：原廠最近一次更新 2026-12-16（公告），最後檢查 2026-12-25
- Rancher / RKE2 見產品頁：原廠最近一次更新 2026-12-17（版本），最後檢查 2026-12-25
- NKP 2.19：原廠最近一次更新 2026-12-22（公告），最後檢查 2026-12-25
- Confluent Platform 8.4.1：原廠最近一次更新 2026-11-19（公告），最後檢查 2026-12-25

說明：

- AppScan 寫「未讀到」：這一項的新版本與安全公告來源頁面上都沒有日期。
- NeuVector 的新版本來源只寫到月份（2026-11），這裡用的是安全公告 GHSA-3x2m-c67v-vw77 的日期。
- JBoss EAP 的 2026-12-21 是安全公告來源頁上最新的一筆（RHBA-2026:120616），那一筆是 RHBA（修正公告），不是 RHSA；最新的版本來源日期是 2026-11-11。
- NKP、CI/CD、Coverity 昨天有更新，今天沒有新的公告或版本，回到無更新。
- OpenShift 今天沒有新的公告，Red Hat Product Errata 的篩選最上面仍是 RHBA-2026:122173（2026-12-23），列為無更新。
- QSE 的 What's new 頁 Last Updated 今天是 2026-12-24，最上面的版本仍是 2.4.0.0，列為無更新。
- Bob 的 IDE Changelog 在 2.4.0 那一筆底下多了一行新模型的說明，版本號沒有變，列為無更新。
- Turbonomic、Concert、3scale、Palsys One 今天有更新，不在這一張清單裡。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)（原廠最近一次更新 2026-12-22，版本，srm-k8s v1.92.0；最後檢查 2026-12-25）：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。沒有嘗試登入。srm-k8s（部署用的 Helm chart）最新仍是 2026-12-22 的 v1.92.0；這是 chart 的版本，不是 SRM 的 release notes，不能當成產品更新。

以下是個別來源或個別項目沒能確認，或有變動但不算產品更新，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- Turbonomic：公告寫的 8.22.0 與修補 8.22.0.1 在文件站還沒有看到，文件站最新仍是 8.21.5；產品現況表的版本先不改。NVD 與 EPSS 今天查不到 CVE-2026-158198。
- Concert：IBM 的公告 node/7302398 用 Concert 的兩個查詢名稱查不到，是用 Turbonomic 查到的；公告的表沒有列 3.1.x。
- 3scale：RHEA-2026:122502 列的約 180 個 CVE，只查證了 release notes 點名的一個；遷移指南沒有打開。
- Palsys One：AppScan Presence 要不要跟著更新，What's new 沒有寫。
- CI/CD：JFrog Artifactory 的 Self-Managed 版號仍讀不到（要登入）。Argo CD 的發行頁出現 v3.7.0-rc1，是候選版本，不算。
- Coverity：2026.12.0 那一頁的網址是 coverity-current-release-notes.html，來源清單上的網址仍是 2026.9.1 那一頁（還打得開），清單要不要改等 George 決定。
- OpenShift：cert-manager Operator 的 RHSA-2026:122500 與 OpenShift Serverless 的幾份 RHSA 不在清單用的 OpenShift Container Platform 篩選結果裡，沒有算成 OpenShift 的更新。
- GCM：公告寫的修正版 2.1.0.0（IBM Quantum Safe Cryptography Manager）在文件站仍然沒有對應的文件頁；release notes 的網址仍轉到 2.0.0 的文件。
- Vault：HashiCorp 的安全公告清單用一般方式讀回 429，改用瀏覽器開，最上面仍是 HCSEC-2026-64。
- Confluent Platform：安全公告清單用一般方式讀回 403，改用瀏覽器開，最上面和昨天相同（有編號的最新是 CONFSA-2026-37）。
- NeuVector：舊的 SUSE 文件網址仍回 404，讀的是 https://open-docs.neuvector.com/releasenotes/5x ，最新仍是 5.7.0。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天沒有工具有更新；無法確認的：JFrog Artifactory（Self-Managed 的發行說明要登入才看得到）。
