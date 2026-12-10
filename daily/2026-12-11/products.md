# 產品動態｜2026-12-11

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

上一份晨報是 2026-12-10，這一份是那之後的變化。26 項：有更新 5、無更新 19、無法確認 1、無公開來源 1。有更新的 5 項是 OpenShift、Concert、NKP、JBoss EAP、CI/CD；CI/CD 有六個工具更新，各寫一則，所以下面共 10 則。

今天最要緊的是前兩則。第一則是 OpenShift：昨天寫到的 CVE-2026-133354（OLMv0 角色聚合，CVSS 9.9），Red Hat 的安全通報 RHSB-2026-022 今天讀到了，確認 OpenShift 4 也受影響、修補還沒出，而且既有叢集升級之後還要自己套一份 `OLMConfig` 才算修好。第二則是 IBM Concert 一天兩張安全公告，其中一張要從 IBM Entitled Registry 取修補映像。

### OpenShift：RHSB-2026-022 確認 CVE-2026-133354（CVSS 9.9）也影響 OpenShift 4、4.x 修補還沒出，既有叢集要另外套 `OLMConfig`；4.15.72 與 4.13.74 發布安全更新

→ [產品頁](../../products/openshift.md)

- 類別：安全公告
- 內容：兩件事，都在 2026-12-10。
  - Red Hat 安全通報 RHSB-2026-022「OLMv0 role aggregation privilege escalation - Operator Lifecycle Manager Classic (CVE-2026-133354)」，頁面標示 Updated December 10, 2026，漏洞公開日是 2026-12-08。Red Hat 嚴重度 Important，CVSS 9.9（CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:H）。
  - 問題：OLMv0（Operator Lifecycle Manager Classic）安裝 operator 時，會把 operator 自訂資源的權限聚合到 namespace 的 edit、admin 角色。有 namespace edit 或 admin 權限的租戶因此拿到這些自訂資源的權限，某些 operator 可以被用來提升到 cluster-admin。
  - 受影響範圍：OpenShift Container Platform 5 與 4，以及 ROSA、ARO（HCP 與 Classic）。只有 OLMv0 受影響。
  - Red Hat 已確認有提權路徑的 operator 共 7 個：Red Hat Advanced Cluster Security (RHACS)、cert-manager Operator for Red Hat OpenShift、OpenShift Virtualization、Cluster Observability Operator、External Secrets Operator、Migration Toolkit for Virtualization、Self Node Remediation Operator。
  - 修補狀態：OpenShift 5.0 已在 RHSA-2026:108005（5.0.4）修正；OpenShift 4 標示 Affected，通報寫修補正在加速處理，還沒有 errata。
  - 既有叢集升級後還要自己動手：套用一份 `OLMConfig`（apiVersion `operators.coreos.com/v1`、名稱 `cluster`），把 `spec.features.roleAggregation.disable` 設成 `true`，用 `oc apply -f olmconfig.yaml` 套用。通報提醒套用前先檢查既有的 RoleBinding，因為關掉聚合之後，原本靠聚合拿到權限的使用者會失去那些權限；需要保留的 API 可以用 `enableAPIs` 列出。
  - 另外，2026-12-10 發布 4.15.72 與 4.13.74 的安全更新。4.15.72：RHSA-2026:106666（Critical，37 個 CVE）、RHSA-2026:106665（Important）、RHSA-2026:106668（Important）、RHBA-2026:106670。4.13.74：RHSA-2026:106684（Important，20 個 CVE）、RHSA-2026:106685、RHBA-2026:106687。
  - RHSA-2026:106666 被評為 Critical 的原因是 CVE-2026-114406（ca-certificates，不再信任 eMudhra 的一張中繼 CA，CVSS 6.8）。同一張裡 CVSS 較高的有 CVE-2026-45445（openssl，9.1）、CVE-2026-99999（kernel，8.8）、CVE-2026-4892（dnsmasq，8.8）、CVE-2026-13321（bind，8.6）、CVE-2026-94300（bind，8.1）、CVE-2026-45447（openssl，8.1）、CVE-2026-99284（kernel，7.8）。
  - RHSA-2026:106665 列 CVE-2026-39821（8.2）、CVE-2026-33814（7.5）、CVE-2026-35469（6.5）。
  - RHSA-2026:106684 裡 CVSS 較高的有 CVE-2026-4892（8.8）、CVE-2026-13321（8.6）、CVE-2026-94300（8.1）、CVE-2026-99284（7.8）、CVE-2026-97417（7.5）、CVE-2026-97313（7.5）、CVE-2026-96888（7.5）。
- 對我們的影響：這是今天要主動通知客戶的一則。
  - 用 OpenShift 4 的客戶（我們的客戶絕大多數是 4.x）：目前沒有修補可裝。先盤點叢集裡有沒有上面 7 個 operator，再盤點哪些人有 namespace 的 edit 或 admin 權限；多租戶叢集、把 namespace admin 開給專案團隊的環境風險最高。
  - 用 OpenShift 5.0 的客戶：升到 5.0.4 之後還沒結束，既有叢集要套 `OLMConfig` 才會關掉角色聚合。套之前先看 RoleBinding，不然專案團隊可能突然不能操作 operator 的資源。
  - 4.15 與 4.13 是延長支援的版本線，還在用的客戶排入這一版；4.15.72 那張 Critical 的主因是 CA 信任清單變動，不是遠端執行。
  - 昨天晨報寫「CVE-2026-133354 在 4.x 是否受影響無法確認」，今天確認是受影響。
- 來源：https://access.redhat.com/security/vulnerabilities/RHSB-2026-022 （Updated December 10, 2026）；https://access.redhat.com/errata/RHSA-2026:106666 （2026-12-10）；https://access.redhat.com/errata/RHSA-2026:106684 （2026-12-10）。RHSB-2026-022 讀了全文；RHSA-2026:106666、RHSA-2026:106665、RHSA-2026:106684 讀的是機器可讀版本與 Red Hat 的 CVE 資料；RHSA-2026:106668 與 RHSA-2026:106685 的機器可讀版本回 404，只從 errata 清單確認編號、日期與嚴重度。

### Concert：IBM 一天兩張安全公告（2026-12-10），Concert Workflows 85 個 CVE 升到 3.0.1.1 修正；CVE-2025-56005（CVSS 9.8）要取 3.1.0.4-patch01

→ [產品頁](../../products/concert.md)

- 類別：安全公告
- 內容：IBM 在 10 December 2026 發布兩張 IBM Concert Software 的安全公告。
  - 第一張「Multiple Vulnerabilities in IBM Concert Software」（node/7299870）：列出 85 個不重複的 CVE，在 Concert Workflows 用到的元件裡。受影響版本 1.0 到 3.0.0，修正版本 3.0.1.1。
  - 這一張裡 CVSS 較高的：CVE-2025-68121（10）、CVE-2026-33937（9.8）、CVE-2026-22732（9.1）、CVE-2026-32635（9）、CVE-2026-23949（8.6）、CVE-2026-24842（8.2）。
  - 第二張「IBM Concert Software is affected by a security vulnerability (CVE-2025-56005)」（node/7299963）：PLY 3.11 裡一個不安全的功能可以造成遠端執行程式，CVSS 9.8。受影響版本 1.0 到 3.1.0.3，修正是 3.1.0.4-patch01，從 IBM Entitled Registry 取得。
  - 文件站的 What's new 仍只列到 3.1.0.3，還沒有 3.1.0.4 的說明。
- 對我們的影響：有 Concert 的客戶與我們自己的 POC 環境都要看。
  - 第二張影響到目前最新的 3.1.0.3，也就是所有現有安裝都在範圍內。修補是從 IBM Entitled Registry 拉映像；離線（air-gapped）環境要先在可上網的機器把映像鏡像下來再搬進去，要預留時間。
  - 第一張的修正版本 3.0.1.1 是 2026-08 就有的版本，已經在 3.0.1.1 或 3.1.x 的環境不必為第一張再動。
  - 3.1.0.4 的 release notes 還沒出現在文件站，升級步驟以公告頁寫的為準。
- 來源：https://www.ibm.com/support/pages/node/7299870 （10 December 2026）；https://www.ibm.com/support/pages/node/7299963 （10 December 2026）。兩張都讀了受影響版本、修正方式與 CVE 清單；第一張的 85 個 CVE 沒有逐一查，只記 CVSS 最高的 6 個。

### NKP：Nutanix 安全公告 #0062（Critical，Dec 09, 2026）列「All Products」受影響，主題是 CVE-2026-98432「TCP Ghost」的調查與處置指引

→ [產品頁](../../products/nkp.md)

- 類別：安全公告
- 內容：Nutanix 的安全公告清單在 Dec 09, 2026 新增 #0062，嚴重度 Critical，受影響產品欄寫「All Products」，標題是「Investigation and Breakfix Guidance for CVE-2026-98432 “TCP Ghost”」。
  - 清單上其他較新的兩筆是 #0068（Dec 08, 2026）與 #0057（Dec 07, 2026），昨天已經比對過，都沒有列 NKP。
  - NKP 的版本沒有變，仍是 2.19。
- 對我們的影響：因為受影響產品寫的是「All Products」，NKP 算在內，所以今天把 NKP 列為有更新。但公告本文是 PDF，這次只讀到清單上的標題，NKP 哪些版本受影響、要怎麼處置都還不知道。有 NKP 的客戶請先登入 Nutanix Support Portal 讀 #0062 全文，在讀到之前不要對客戶說 NKP 已確認受影響或不受影響。
- 來源：https://portal.nutanix.com/page/security/security-advisories/list （#0062，Dec 09, 2026）。只讀了清單上這一筆的編號、嚴重度、日期、受影響產品與標題；公告的 PDF 沒有讀。

### JBoss EAP：容器映像 errata RHBA-2026:112924（2026-12-10），EAP 8.1 for RHEL 9 映像的錯誤修正更新

→ [產品頁](../../products/jboss-eap.md)

- 類別：修補
- 內容：Red Hat 在 2026-12-10 發布 RHBA-2026:112924，是 EAP 8.1 for RHEL 9 容器映像的錯誤修正（bug fix）更新。
  - EAP 本身的版本沒有變，仍是 8.1 Update 9.1；文件站的版本選單上 8.2 仍標示 beta。
- 對我們的影響：只影響用 Red Hat 官方 EAP 8.1 映像在 OpenShift 上跑應用程式的客戶，下次重建映像時用新的基底即可。用 ZIP 或 RPM 安裝在 VM 上的客戶不受影響，不用動。
- 來源：https://access.redhat.com/errata/RHBA-2026:112924 （2026-12-10）。從 Red Hat Product Errata 清單確認編號、日期、類型與適用的映像；這張 errata 對應哪些修正沒有逐項讀。

### CI/CD/GitLab：Patch Release 19.6.3、19.5.10、19.4.12（December 9, 2026），30 項安全修正，最高是 CVE-2026-109113（CVSS 8.5）

→ [產品頁](../../products/cicd.md)

- 類別：安全公告
- 內容：GitLab 在 December 9, 2026 發布 Patch Release 19.6.3、19.5.10、19.4.12，共 30 項安全修正。GitLab 建議自建（self-managed）的環境立刻升級。
  - CVE-2026-109113（CVSS 8.5）：merge request pipeline 的授權檢查不正確，從 18.1 起受影響。
  - CVE-2026-137111（CVSS 7.6）：composite identity 相關，從 18.4 起受影響。
  - CVSS 6.5 的有 4 個：CVE-2026-137112、CVE-2026-1006、CVE-2026-13349（只影響 EE）、CVE-2026-100167。
  - CVSS 5.4 的有 CVE-2026-144707、CVE-2026-92884、CVE-2026-137740；CVSS 5.3 的有 CVE-2026-141365、CVE-2026-145260。
  - 另有 CVE-2026-141181（GitLab Pages）。
- 對我們的影響：自建 GitLab 的客戶要排這一版，尤其是允許外部或跨專案成員送 merge request、又在 merge request pipeline 裡用到受保護變數的環境，CVE-2026-109113 就是這條路。升級前照例先確認目前的小版本，19.4、19.5、19.6 各升到自己那條線的修補版即可，不必跨大版本。
- 來源：https://docs.gitlab.com/releases/patches/patch-release-gitlab-19-6-3-released/ （December 9, 2026）。讀的是 GitLab 發布資訊 feed 裡這一篇的內容，看了安全修正的表格；30 項沒有逐項寫出，只寫有記到 CVE 編號與 CVSS 的。

### CI/CD/GitHub Actions：runner v2.339.0（2026-12-10），更新內建的 Docker、Buildx、dotnet SDK 與 Node

→ [產品頁](../../products/cicd.md)

- 類別：修補
- 內容：actions/runner 在 2026-12-10 發布 v2.339.0。
  - 內建元件更新：Docker v29.9.2、Buildx v0.38.1、dotnet SDK 8.0.427，以及 Node 的版本更新。
  - 不再退回舊的 message listener。
  - 修正 context 繼承的問題。
  - GitHub Changelog 的 Actions 標籤沒有新的一則。
- 對我們的影響：只和自架 runner（self-hosted runner）的客戶有關。runner 預設會自動更新；關掉自動更新或在離線環境自己放 runner 的客戶，GitHub 對太舊的 runner 會停止派工，建議排入例行更新。用 GitHub 代管 runner 的不用動。
- 來源：https://github.com/actions/runner/releases/tag/v2.339.0 （2026-12-10）。讀了 release notes 的變更清單。

### CI/CD/Argo CD：v3.6.6、v3.5.12、v3.4.18（2026-12-10），Helm 升到 4.3.3 修安全問題，values.schema.json 用外部 `$ref` 的 chart 會同步失敗

→ [產品頁](../../products/cicd.md)

- 類別：安全公告
- 內容：Argo CD 在 2026-12-10 發布 v3.6.6、v3.5.12、v3.4.18。
  - 前一號 v3.6.5、v3.5.11、v3.4.17 有打 tag 但沒有正式發布，release notes 寫的原因是 ppc64le 基底映像的問題。
  - 內建的 Helm 從 4.3.2 升到 4.3.3，修正 GHSA-93vf-7wpc-3qjq。
  - 行為改變：新的 Helm 不再解析 `values.schema.json` 裡指向 `http://`、`https://`、`file://` 的 `$ref`，subchart 也算。用到的 chart 會出現「external schema $ref resolution is not supported」而同步失敗（#31663）。
  - release notes 給的處理方式：修正 chart 的 schema，或在 Application 設定 `spec.source.helm.skipSchemaValidation: true`。
  - 另外修正 ApplicationSet 的 maxUpdate 為負數時的問題（#31558）。
- 對我們的影響：升級前要先檢查。這一版是安全修正，該升；但升完之後，schema 裡引用外部網址的 Helm chart 會直接同步失敗，而且第三方 chart 的 subchart 也會中。建議先在測試環境升級，看有沒有 Application 出現上面那句錯誤訊息，再決定是修 chart 還是加 `skipSchemaValidation`。OpenShift GitOps 的對應更新見下面 OpenShift GitOps 一則。
- 來源：https://github.com/argoproj/argo-cd/releases/tag/v3.6.6 （2026-12-10）。讀了 v3.6.6 的 release notes；v3.5.12 與 v3.4.18 只確認版本號與日期。

### CI/CD/Flux：v2.10.2（2026-12-10），Helm 升到 v4.3.3 修三個安全公告，並加上 OCI layer digest 驗證

→ [產品頁](../../products/cicd.md)

- 類別：安全公告
- 內容：Flux 在 2026-12-10 發布 v2.10.2。
  - Helm 升到 v4.3.3，修正 GHSA-57p9-mwjh-ccg7、GHSA-h9jf-x595-f46h、GHSA-93vf-7wpc-3qjq。
  - 拉 OCI artifact 時會驗證 layer 的 digest。
  - notation 驗證會讀 PEM bundle 裡的全部憑證。
  - 下載 Helm chart 加上大小上限。
  - helm-controller 的幾項修正；kustomize-controller 把 CSIDriver 放到第一階段套用；notification-controller 修正重複通知的判斷。
- 對我們的影響：用 Flux 的客戶排入例行更新。和 Argo CD 同樣升了 Helm v4.3.3，所以 `values.schema.json` 用外部 `$ref` 的 chart 也建議先在測試環境確認；不過 Flux 的 release notes 沒有提到這個行為改變，這一點是從 Argo CD 的說明推過來的提醒，不是 Flux 原廠的說法。
- 來源：https://github.com/fluxcd/flux2/releases/tag/v2.10.2 （2026-12-10）。讀了 release notes 的變更清單。

### CI/CD/Sonatype Nexus Repository：3.99.2（December 10, 2026），三項錯誤修正

→ [產品頁](../../products/cicd.md)

- 類別：修補
- 內容：Sonatype 在 December 10, 2026 發布 Nexus Repository 3.99.2，是 3.99 線的修補版。
  - 列出的修正有三項：NEXUS-57421、NEXUS-57250、NEXUS-56723。
  - 其中 NEXUS-57421 就是昨天 3.98.5 修的同一項（版本號裡有 `+` 的 Conda 套件）。
- 對我們的影響：不急。已經在 3.99 線的客戶，下次維護時升到 3.99.2 即可。release notes 沒有寫這一版有安全修正。
- 來源：https://help.sonatype.com/en/sonatype-nexus-repository-3-99-0-release-notes.html （3.99.2 的日期是 December 10, 2026）。讀了 3.99.2 這一段。

### CI/CD/OpenShift GitOps：v1.22.6、v1.21.10、v1.20.14 安全更新（2026-12-10，Important），修 CVE-2026-77299 與 CVE-2026-78659

→ [產品頁](../../products/cicd.md)

- 類別：安全公告
- 內容：Red Hat 在 2026-12-10 發布三張 OpenShift GitOps 的安全更新，嚴重度都是 Important。
  - RHSA-2026:112670：v1.22.6。
  - RHSA-2026:112679：v1.21.10。
  - RHSA-2026:112664：v1.20.14。
  - 修的 CVE：CVE-2026-77299（regexp2 的阻斷服務，CVSS 7.5）與 CVE-2026-78659（Go net/http 處理 HTTP/2 trailer 的問題，CVSS 7.5）。
  - 文件站入口今天轉到 1.21 的文件（昨天是 1.22），文件還沒有列出這三個版本。
- 對我們的影響：用 OpenShift GitOps 的客戶，operator 的更新通道如果是自動核准，會自己升上去；設成手動核准的要去核准 InstallPlan。離線環境要先把新的 operator 映像鏡像進去。這三版有沒有帶到上游 Argo CD 那個 Helm `$ref` 的行為改變，errata 沒有寫，無法確認。
- 來源：https://access.redhat.com/errata/RHSA-2026:112670 （2026-12-10）；https://access.redhat.com/errata/RHSA-2026:112679 （2026-12-10）；https://access.redhat.com/errata/RHSA-2026:112664 （2026-12-10）。讀了三張 errata 的版本、嚴重度與 CVE 清單。

#### 今日無更新

19 項，名單與各產品目前的版本見 [26 項產品現況](../../products/README.md)。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。GitHub 上的部署用 Helm chart（codedx/srm-k8s）最新仍是 v1.91.0（2026-11-17），但那只是部署工具的版本，不能代表產品本身有沒有更新。

以下是個別來源或個別項目沒能確認，或有變動但不算產品更新，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- OpenShift：RHSA-2026:106668 與 RHSA-2026:106685 的機器可讀版本回 404，內容沒有讀到；OpenShift 4 的 CVE-2026-133354 修補何時發布，RHSB-2026-022 沒有寫日期（見上面第一則）。
- NKP：安全公告 #0062 的 PDF 沒有讀，NKP 受影響的版本與處置方式無法確認（見上面第三則）。
- Concert：第一張公告的 85 個 CVE 沒有逐一查；3.1.0.4 的 release notes 還沒出現在文件站。
- WebSphere Application Server：IBM 安全公告查詢最上面仍是 node/7298902，發布日期欄位仍是整批被改過的日期，當成無更新，比對紀錄的日期維持 2026-12-01。
- WebSphere Liberty：IBM 安全公告查詢今天多回了一筆很舊的公告 node/548589，日期欄位顯示 2026-12-09，不是新公告；Liberty 最新仍是 26.0.0.11，當成無更新。
- Vault：HCSEC-2026-64 的頁面仍是 Updated December 9, 2026，沒有新的更新；「暫時不要自動升級」的建議是否解除，仍沒有寫。
- CI/CD/JFrog Artifactory：SaaS 版從 7.180.1 變成 7.182.0，自建版仍是 7.173.27。我們比對的是自建版，當成無更新。
- CI/CD/OpenShift Pipelines：文件站入口今天轉到 1.23 的文件（昨天是 1.24），errata 沒有新的，當成無更新。
- Rancher / RKE2：文件站的安全公告頁表格仍是空的（連續八天），改用 rancher/rancher 的 GitHub Security Advisories 比對，沒有新公告。v2.16.0 的 release notes 網址仍回 404，是否已正式 GA 無法確認。
- JBoss EAP：Customer Portal 的 release notes 文章需要訂閱，沒有讀；用 Red Hat Product Errata 與文件站的版本選單比對。
- NeuVector：舊的 SUSE 文件網址仍回 404，讀的是 https://open-docs.neuvector.com/releasenotes/5x ，最新仍是 5.7.0。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：GitLab、GitHub Actions、Argo CD、OpenShift GitOps、Flux、Sonatype Nexus Repository；無法確認的：無。
