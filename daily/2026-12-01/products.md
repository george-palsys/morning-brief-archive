# 產品動態｜2026-12-01

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

上一份晨報是 2026-11-30，這一份是那之後的變化。26 項：有更新 3、無更新 21、無法確認 1、無公開來源 1。

### OpenShift：5.0.3、4.22.24、4.21.44 三個安全更新同一天發布，5.0.3 評為 Critical，修補 kernel 的 CVE-2026-98432

→ [產品頁](../../products/openshift.md)

- 類別：安全公告、修補
- 內容：Red Hat 在 2026-11-30 發布三個 OpenShift Container Platform 的安全更新 errata：
  - RHSA-2026:102895「Critical: OpenShift Container Platform 5.0.3 bug fix and security update」，列了 34 個 CVE。對應的 RPM 套件公告是 RHSA-2026:102894。
  - RHSA-2026:103452「Important: OpenShift Container Platform 4.22.24 bug fix and security update」，列了 12 個 CVE。對應的 RPM 套件公告是 RHSA-2026:103451。
  - RHSA-2026:102911「Important: OpenShift Container Platform 4.21.44 bug fix and security update」，列了 33 個 CVE。對應的 RPM 套件公告是 RHBA-2026:102910。
  - 5.0.3 被評為 Critical 的原因是 CVE-2026-98432：Linux kernel 的 ipv4 TCP use-after-free，Red Hat 的 CVE 頁評 Critical、9.8（CVSS 3.1），向量是從網路攻擊、不需要登入、不需要使用者操作，公開日期 2026-10-15。三個 errata 裡只有 5.0.3 這一個列了它。
  - 5.0.3 的 34 個 CVE 今天只打開了 6 個的 Red Hat CVE 頁：CVE-2026-98432（kernel，Critical，9.8）、CVE-2026-94603（podman，8.6）、CVE-2026-94300（bind 的 GSS-TSIG，Important，8.1）、CVE-2026-111497（brotli，8.1）、CVE-2026-99284（kernel 的 skb_zerocopy，7.8，三個 errata 都有列）、CVE-2026-86805（glibc，Moderate，7.0）。其餘 28 個的嚴重度沒有逐一查。
  - 2026-11-30 晨報寫的 CVE-2026-99362（NFS 伺服器 heap overflow）不在這三個 errata 的 CVE 清單裡，OpenShift 這邊仍然沒有修正。
  - 文件站的 5.0 release notes 今天最新仍是 5.0.1（RHSA-2026:94538）；errata 內文寫 release notes 會在稍後更新。5.0.2 在文件站沒有看到。
  - 同一天 Errata Search 還有 RHSA-2026:105075「Red Hat multicluster engine for Kubernetes - 5.0.1」（Important，沒有打開內文），以及 11 個 NVIDIA 驅動程式映像的 RHBA（RHBA-2026:105013、RHBA-2026:105012、RHBA-2026:105005、RHBA-2026:105004、RHBA-2026:105003、RHBA-2026:105002、RHBA-2026:105001、RHBA-2026:105000、RHBA-2026:104999、RHBA-2026:104998、RHBA-2026:104997），不是 OpenShift 本身的更新。
- 對我們的影響：跑 OpenShift 5.0 的客戶要優先排 5.0.3，原因是 CVE-2026-98432 可以從網路觸發、不需要登入；離線（air-gapped）環境要先把 5.0.3 的 release image 鏡像進內部 registry 才能升級。4.22 與 4.21 的客戶這次是 Important，照一般修補週期排。Red Hat 為 CVE-2026-98432 另開的 Security Bulletin（RHSB-2026-016）今天沒有打開，4.x 的 RHCOS 受不受這個 CVE 影響沒有確認，不要對客戶說 4.x 不受影響。4.21.44 的 errata 頁上 ppc64le 的映像 digest 後面多了一個「Kubernetes」字樣，抄 digest 時要注意，用 x86_64 的客戶不受影響。
- 來源：https://access.redhat.com/errata/RHSA-2026:102895 ；https://access.redhat.com/errata/RHSA-2026:103452 ；https://access.redhat.com/errata/RHSA-2026:102911 ；https://access.redhat.com/security/cve/CVE-2026-98432

### Quantum Safe Explorer (QSE)：2.3.3.2 發布，安全公告列 15 個 CVE，受影響版本 2.2.2 到 2.3.3.1

→ [產品頁](../../products/qse.md)

- 類別：新版本、安全公告
- 內容：IBM 文件的 What's new 頁最上面多了「IBM Quantum Safe Explorer 2.3.3.2」，Release date 是 30 November 2026。這一節只寫「Security and stability improvements」，修了安全漏洞，fix pack 放在 Passport Advantage 的 2.3.3.2 e-Assembly；這一頁沒有列 CVE 編號。同一天 IBM 發布安全公告「IBM Quantum Safe Explorer is affected by multiple vulnerabilities」（node/7298642），寫受影響版本是 2.2.2 到 2.3.3.1，修正版本是 2.3.3.2，Workarounds and Mitigations 一欄寫 None。公告列 15 個 CVE，是產品內含的開源元件的漏洞，分數照公告：
  - CVE-2025-24813：9.8
  - CVE-2026-101356：9.1
  - CVE-2026-103119：9.1
  - CVE-2026-101296：8.1
  - CVE-2026-88041：7.5
  - CVE-2026-93446：7.5
  - CVE-2023-44487：7.5
  - CVE-2026-74048：6.5
  - CVE-2026-110257：5.5
  - CVE-2026-110258：5.5
  - CVE-2026-110259：5.5
  - CVE-2026-110260：5.5
  - CVE-2026-110261：5.5
  - CVE-2026-110263：5.5
  - CVE-2026-110591：5.5
- 對我們的影響：有 QSE 的 POC 或已安裝環境要升到 2.3.3.2，公告沒有提供緩解做法，只能升級。安裝檔要從 Passport Advantage 下載 2.3.3.2 的 e-Assembly，離線環境要先帶進去。各個 CVE 分別在哪一個元件、QSE 的哪一個部分（IDE 外掛、CLI 或 API 伺服器）用到，今天沒有逐一查；What's new 頁也沒有寫這一版有沒有功能上的改變。
- 來源：https://www.ibm.com/support/pages/node/7298642 ；https://www.ibm.com/docs/en/quantum-safe/quantum-safe-explorer/2.x?topic=notes-whats-new

### CI/CD/Tekton：Pipelines v1.19.0 發布，用 `http/protobuf` 送 OTLP 的設定升級前要補上路徑

→ [產品頁](../../products/cicd.md)

- 類別：新版本
- 內容：tektoncd/pipeline 在 2026-11-30 發布 v1.19.0「Munchkin Metal Sonic」（上一份晨報看到的最新版是 v1.18.0）。release notes 的升級注意事項寫：OTLP HTTP endpoint 的處理方式改了（#10825），在 `config-observability` 裡用 `http/protobuf` 而且 endpoint 網址沒有帶路徑的，要自己加上 `/v1/metrics` 或 `/v1/traces`。新功能有一項：matrix 的 include 可以用名稱決定產生的 run 的名稱（#10297）。另外有多項錯誤修正，今天沒有逐項讀。同一天還有 4 個舊版本線的修補版：v1.15.6、v1.12.4、v1.9.10、v1.6.9，它們的 release notes 今天沒有讀。
- 對我們的影響：自己裝上游 Tekton 的客戶，升 v1.19.0 之前先看 `config-observability` 有沒有用 `http/protobuf`，有的話要先改 endpoint 網址，否則 metrics 與 traces 可能送不出去。用 Red Hat OpenShift Pipelines 的客戶不受影響，要等 Red Hat 把這一版收進新的 OpenShift Pipelines 版本。這一版有沒有安全修正，release notes 讀到的部分沒有寫；Tekton 的 GitHub 安全公告頁今天沒有新的公告。
- 來源：https://github.com/tektoncd/pipeline/releases/tag/v1.19.0

### CI/CD/OpenShift Pipelines：1.24.4 的 errata 發布，沒有列 CVE，文件還沒有這一版的 release notes

→ [產品頁](../../products/cicd.md)

- 類別：修補
- 內容：Red Hat 在 2026-11-30 發布 Red Hat OpenShift Pipelines 1.24.4 的 3 個 errata：RHEA-2026:104654、RHEA-2026:104653、RHEA-2026:104650，類型都是 Product Enhancement Advisory，沒有列 CVE。errata 內文只寫這是 1.24.4 的發布，沒有逐項列修了什麼。文件站 1.24 的 release notes 今天仍列到 1.24.3。
- 對我們的影響：用 OpenShift Pipelines 1.24 的客戶有新的修補版 1.24.4。修了什麼還沒有文件可查，不急著升；等 release notes 出來再判斷。三個 errata 各自對應哪些映像今天沒有逐一比對。
- 來源：https://access.redhat.com/errata/RHEA-2026:104654 ；https://access.redhat.com/errata/RHEA-2026:104653 ；https://access.redhat.com/errata/RHEA-2026:104650

### CI/CD/OpenShift GitOps：1.21.9 與 1.20.13 兩個 Important 安全更新，1.21.9 修掉升級後 Argo CD 移除資源標籤的問題

→ [產品頁](../../products/cicd.md)

- 類別：安全公告、修補
- 內容：Red Hat 在 2026-11-30 發布兩個 Red Hat OpenShift GitOps 的安全更新：RHSA-2026:105076（v1.21.9，Important，列了 26 個 CVE）與 RHSA-2026:105074（v1.20.13，Important，列了 28 個 CVE）。v1.21.9 的修正項目有 GITOPS-10904「ArgoCD removes unmanaged labels on resources, post upgrade to GitOps v1.21」。兩個 errata 的 CVE 今天沒有逐一打開 CVE 頁。1.22 這一條版本線今天沒有新的 errata，最新仍是 1.22.4（RHSA-2026:102591）。
- 對我們的影響：還在 OpenShift GitOps 1.21 或 1.20 的客戶要排更新。升到 1.21 之後發現資源上的標籤被 Argo CD 拿掉的客戶，1.21.9 是對應的修正版。已經在 1.22 的客戶這次沒有要做的事。
- 來源：https://access.redhat.com/errata/RHSA-2026:105076 ；https://access.redhat.com/errata/RHSA-2026:105074

#### 今日無更新

21 項，名單與各產品目前的版本見 [26 項產品現況](../../products/README.md)。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。GitHub 上的部署用 Helm chart（codedx/srm-k8s）最新仍是 v1.91.0（2026-11-17），它只是 chart 的版本紀錄，看不到 SRM 本身改了什麼，所以無法判斷有沒有新版。

以下是個別來源或個別項目沒能確認，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- Rancher / RKE2：GitHub 的 rancher/rancher 在 2026-11-30 出現 v2.16.0 的 release，但 SUSE 文件站的 v2.16 仍標示「Unreleased」，v2.16.0 的 release notes 網址回 404，來源清單裡的 v2.15 與 v2.12 release notes 最新一筆沒有變（v2.15.4、v2.12.16）。v2.16.0 是不是已經正式 GA 無法確認，今天不算更新，明天再看。 網址：https://github.com/rancher/rancher/releases/tag/v2.16.0
- Rancher / RKE2：Rancher 文件站的安全頁（Security Advisories and CVEs）預設版本今天變成 v2.16，表格是空的；改讀同一頁的 v2.15 版本，最上面仍是 CVE-2026-88809。
- Rancher / RKE2：SUSE 的 Rancher Security 頁打得開，頁面上沒有公告清單可比對；改讀 Rancher 文件站的安全頁與 GitHub 公告。
- OpenShift：5.0.3 的 34 個 CVE 只查了 6 個的嚴重度；RHSB-2026-016 沒有打開；RHSA-2026:105075（multicluster engine 5.0.1）沒有打開內文。
- Quantum Safe Explorer (QSE)：15 個 CVE 各自在哪一個元件沒有逐一查。
- CI/CD：Tekton 的 v1.15.6、v1.12.4、v1.9.10、v1.6.9 的 release notes 沒有讀；OpenShift GitOps 兩個 errata 的 CVE 沒有逐一查。
- WebSphere Liberty：26.0.0.12 頁面寫預計 1 December 2026 發布，蒐集時還沒有出現。
- Coverity：Polaris release notes 頁最上面幾筆的標題和上一份晨報相同；各筆只比對了開頭的文字，內文後段有沒有改無法確認。
- NKP：Nutanix 公告清單最上面幾筆和上一份晨報相同；今天沒有重讀各份 PDF，PDF 內文有沒有改無法確認。
- Confluent Platform：安全公告清單第一頁的標題和上一份晨報相同；第二頁沒有讀。
- NeuVector：SUSE 文件站的 5.x release notes 舊網址今天仍回 404，改讀 NeuVector 自己的文件站與 GitHub。
- NeuVector：SUSE 的 Rancher Security 頁打得開，頁面上沒有公告清單可比對。
- JBoss EAP：Customer Portal 上的 8.1 Update 9.1 release notes 文章只讀標題與更新日期，內文需要訂閱，沒有讀。
- AppScan：仍沒有找到公開的安全公告頁。
- Seeker：仍沒有找到公開的安全公告頁。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：Tekton、OpenShift Pipelines、OpenShift GitOps；無法確認的：無。
