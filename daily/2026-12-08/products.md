# 產品動態｜2026-12-08

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

上一份晨報是 2026-12-07，這一份是那之後的變化。26 項：有更新 2、無更新 22、無法確認 1、無公開來源 1。

今天有更新的兩項都是 Red Hat 在 2026-12-07 發布的容器映像 errata：OpenShift 十張（其中兩張是 Critical 的 AMQ Broker operator 映像安全更新）、JBoss EAP 兩張。兩項產品本身都沒有新版本：OpenShift 沒有新的 z-stream，JBoss EAP 仍是 8.1 Update 9.1。其餘各來源都重新打開過，最新一筆和上一份晨報（2026-12-07 02:30 蒐集）相同。

### OpenShift：十張 2026-12-07 的映像 errata，兩張 Critical 是 AMQ Broker operator 映像（修 CVE-2026-114938），沒有新的 z-stream

→ [產品頁](../../products/openshift.md)

- 類別：安全公告
- 內容：Red Hat Errata 以 OpenShift Container Platform 篩選，2026-12-07（UTC）多了十張，清單最上面一筆換成 RHSA-2026:109527。沒有任何一張是 OpenShift 本身的 z-stream，5.0.3、4.22.24、4.21.44、4.20.48、4.19.57、4.18.61、4.16.76、4.14.79、4.12.104 都沒有變。十張逐一列出：
  - RHSA-2026:109372（Critical）：「AMQ Broker 7.14.2.OPR.1.GA Container Images release and security update」，列出 32 個 CVE，其中有 CVE-2026-114938（OpenJDK 的「Java4Shell」，2026-11-20、11-24 晨報寫過）。
  - RHSA-2026:109527（Critical）：「AMQ Broker 7.13.7.OPR.1.GA Container Images release and security update」，列出 76 個 CVE，其中也有 CVE-2026-114938。
  - RHBA-2026:109526：「updated RHEL-8 based Middleware Containers container images」，列出 59 個 CVE，其中有 CVE-2026-114938。
  - RHBA-2026:109237：「OpenShift Container Platform 4.12 dpdk-base extras update」。
  - RHBA-2026:109238：「OpenShift Container Platform 4.20 dpdk-base extras update」。
  - RHBA-2026:109341：「OpenShift Container Platform 4.14 latency tests extras update」。
  - RHBA-2026:109342：「OpenShift Container Platform 5.0 latency tests extras update」。
  - RHBA-2026:109513：「OpenShift Container Platform 4.19 NUMA resources operator extras update」。
  - RHBA-2026:109514：「OpenShift Container Platform 4.19 Node Resource Topology aware Scheduler extras update」。
  - RHBA-2026:109524：「OpenShift Container Platform 4.21 NUMA resources operator extras update」。
  - 兩張 RHSA 列出的其他 CVE 沒有逐一抄錄，也沒有逐一查分數；七張 extras 的 RHBA 都沒有列 CVE。Linux kernel 的 CVE-2026-139281 今天仍然沒有 OpenShift 的修補，見今天的 [CVE](cve.md) 第一則。
- 對我們的影響：叢集本身今天不用動。要看的是在 OpenShift 上用 AMQ Broker operator 的客戶：7.14 版本線更新到 7.14.2.OPR.1.GA、7.13 版本線更新到 7.13.7.OPR.1.GA 的 operator 與 broker 映像，兩張都是 Critical。其餘七張 extras 是選用元件（dpdk-base、latency tests、NUMA resources operator、Node Resource Topology aware Scheduler），主要是電信與低延遲工作負載在用，有裝的跟著 operator 更新即可。AMQ Broker 不是我們代理清單上的產品，但它和 IBM MQ 是同一類的訊息中介軟體，客戶同時有兩套的不少，可以順帶提醒。
- 來源：Red Hat Errata Search（OpenShift Container Platform，2026-12-07 的十張）：https://access.redhat.com/errata-search/ ；https://access.redhat.com/errata/RHSA-2026:109372 ；https://access.redhat.com/errata/RHSA-2026:109527 ；https://access.redhat.com/errata/RHBA-2026:109526 。讀的是 errata 資料的機器可讀版本（標題、嚴重度、發布時間、CVE 清單），errata 頁面的內文沒有逐張打開。

### JBoss EAP：兩張容器映像 errata，EAP 8.1 for RHEL 9 與 EAP 7.4 ELS on RHEL 8 的映像重新建置，EAP 版本沒有變

→ [產品頁](../../products/jboss-eap.md)

- 類別：修補
- 內容：
  - RHBA-2026:109462「updated Red Hat JBoss Enterprise Application Platform 8.1 for RHEL 9 container images」（2026-12-07，UTC 13:27）：產品欄位是 JBoss Enterprise Application Platform；公告寫這次映像更新是為了處理 RHSA-2026:106120，列出 35 個 CVE。
  - RHBA-2026:109463「updated Red Hat JBoss Enterprise Application Platform 7.4 ELS on RHEL 8 container images」（2026-12-07，UTC 13:27）：產品欄位是 JBoss Enterprise Application Platform 7.4 ELS；公告寫這次映像更新是為了處理 RHSA-2026:106698，列出 51 個 CVE。
  - EAP 本身沒有新版：文件頁最新仍是 8.1 Update 9.1。
  - 要說明的一點：這兩張列出的 CVE 裡沒有 CVE-2026-114938（OpenJDK 的「Java4Shell」）。Red Hat 的 CVE 資料今天仍把 EAP 7 的 eap74-els-openjdk17-openshift-rhel8 與 EAP 8 的 eap81-openjdk17-builder-openshift-rhel9 映像列為受影響（Affected）。這兩張 errata 有沒有連帶換掉映像裡的 OpenJDK，從讀到的資料無法確認，不能當成已修。
- 對我們的影響：只和在 OpenShift 上用 Red Hat 提供的 EAP 映像部署的客戶有關；用 zip 或 RPM 安裝在 RHEL 上的 EAP 不受這兩張影響，也不用動。用映像的客戶下一次重新建置應用程式映像時會拉到新的基底映像，沿用舊基底的要自己觸發重新建置。RHSA-2026:106120 與 RHSA-2026:106698 是哪些套件的更新，今天沒有打開；CVE-2026-114938 在 EAP 映像上的修補仍要繼續看。
- 來源：https://access.redhat.com/errata/RHBA-2026:109462 ；https://access.redhat.com/errata/RHBA-2026:109463 。讀的是 errata 資料的機器可讀版本；CVE-2026-114938 的受影響清單出自 https://access.redhat.com/security/cve/CVE-2026-114938 。

#### 今日無更新

22 項，名單與各產品目前的版本見 [26 項產品現況](../../products/README.md)。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。GitHub 上的部署用 Helm chart（codedx/srm-k8s）最新仍是 v1.91.0（2026-11-17），它只是 chart 的版本紀錄，看不到 SRM 本身改了什麼，所以無法判斷有沒有新版。

以下是個別來源或個別項目沒能確認，或有變動但不算產品更新，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- OpenShift：Linux kernel 的 CVE-2026-139281（Red Hat 評 Critical、9.1）今天在 Red Hat 的 CVE 資料裡，OpenShift Container Platform 4 與 5 的 RHCOS 仍列為受影響（Affected），還沒有 OpenShift 自己的修補 errata。RHEL 這邊比昨天多了四張 errata，寫在今天的 [CVE](cve.md) 第一則。
- OpenShift：同一天另有多張 OpenShift Virtualization、Red Hat Trusted Artifact Signer、multicluster engine 的映像 errata，沒有逐張打開，也沒有算成 OpenShift 的更新。
- Rancher / RKE2：Rancher 文件站的安全公告頁今天仍然打得開、表格是空的，已經連續五天，沒有任何一筆可以比對；比對紀錄維持上一次讀到的 CVE-2026-88809（2026-10-29）。GitHub 上 rancher/rancher 的 Security Advisories 讀得到，最新一批仍是 2026-10-29 的那一批（最上面是 GHSA-8x6f-2v58-x6p7）。
- Rancher / RKE2：v2.16.0 的 release notes 網址仍回 404，v2.16 是不是已經 GA 無法確認。
- NKP：Nutanix 公告清單仍是 67 筆、最新編號仍是 #0068，但最上面兩筆的日期都變成 Dec 07, 2026：#0068（上一份晨報看到的是 Dec 05, 2026）與 #0057（Critical，上一份晨報看到的是 Nov 25, 2026，清單列的產品是 AOS 與 Prism Central）。清單上這兩筆都沒有列 NKP，所以 NKP 當成無更新；兩份 PDF 今天都沒有打開，改了什麼沒有讀到。
- Black Duck SCA：release notes 頁用一般方式讀只有一行字，改用瀏覽器開，最新仍是 2026.7.2。
- Confluent Platform：安全公告頁今天用一般方式讀被擋（回 403），改用瀏覽器開，清單和昨天相同。
- NeuVector：舊的 SUSE 文件網址仍回 404，改讀 open-docs.neuvector.com，最新仍是 5.7.0。
- JBoss EAP：Customer Portal 的 8.1 Update 9.1 release notes 文章內文需要訂閱，沒有讀。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：無；無法確認的：無。
