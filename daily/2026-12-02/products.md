# 產品動態｜2026-12-02

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

上一份晨報是 2026-12-01，這一份是那之後的變化。26 項：有更新 2、無更新 22、無法確認 1、無公開來源 1。

### OpenShift：4.20.48 與 4.19.57 兩個 Important 安全更新，合計 43 個 CVE，沒有 Critical

→ [產品頁](../../products/openshift.md)

- 類別：安全公告、修補
- 內容：Red Hat 在 2026-12-01 發布兩條舊版本線的 OpenShift Container Platform 安全更新，每個版本各有兩個 errata：
  - RHSA-2026:102893「Important: OpenShift Container Platform 4.20.48 bug fix and security update」，列了 33 個 CVE，涵蓋 bind、curl、libxml2、kernel、tornado、lxml、cryptography、setuptools、libkcapi。x86_64 的 release image digest 是 sha256:eaa33a86db199feb8acae3a310e82b56c16fe303da00d5d897dce68b7c6acf1f。
  - RHSA-2026:102896，同樣是 4.20.48，列了 4 個 CVE：CVE-2026-33814、CVE-2026-39829、CVE-2026-39830、CVE-2026-82976，另外修了 15 個 OCPBUGS。
  - RHSA-2026:102913「Important: OpenShift Container Platform 4.19.57 bug fix and security update」，列了 38 個 CVE，就是 4.20.48 那 33 個再加 CVE-2025-66418、CVE-2025-66471、CVE-2026-24054、CVE-2026-35536、CVE-2026-82397。x86_64 的 release image digest 是 sha256:660d97f279a1a40b9932cc769a80386e23410f30a9ed474f91a59cb35cb9a226。
  - RHSA-2026:102914，同樣是 4.19.57，列了 5 個 CVE，其中有 CVE-2026-75939。
  - 四個 errata 合計 43 個不重複的 CVE，Red Hat 的 CVE 資料評為 Critical 的 0 個、Important 33 個、Moderate 10 個。分數最高的幾個：CVE-2026-89972（kernel 的 nvme，8.8）、CVE-2026-13321（bind，8.6）、CVE-2026-49825（lxml，8.2）、CVE-2026-8286（curl，8.1）、CVE-2026-8458（curl，8.1）、CVE-2026-94300（bind，8.1）。
  - 這四個 errata 都沒有列 CVE-2026-98432（昨天 5.0.3 修補的 kernel TCP 漏洞）、CVE-2026-98232（今天 CVE 段落的 USB2Shell）、CVE-2026-99362（NFS 伺服器）、CVE-2026-136125。4.20 與 4.19 這兩條線對這四個漏洞有沒有受影響、何時修，errata 沒有寫。
  - errata 內文寫 release notes 稍後更新，蒐集時還沒有看到 4.20.48 與 4.19.57 的 release notes。對應的 RPM 套件公告是 RHBA-2026:102892 與 RHSA-2026:102912，今天沒有打開。
  - 5.0、4.22、4.21 三條線今天沒有新的 errata，最新仍是昨天的 5.0.3、4.22.24、4.21.44。
- 對我們的影響：還在 4.20 或 4.19 的客戶，照一般修補週期排 4.20.48 或 4.19.57，這一批沒有 Critical。離線（air-gapped）環境要先把新的 release image 鏡像進內部 registry，上面兩個 digest 可以拿來核對。昨天 5.0.3 的 Critical（CVE-2026-98432）在這兩條線還沒有對應的修正，客戶問起時照實說明目前 errata 沒有列。
- 來源：https://access.redhat.com/errata/RHSA-2026:102893 ；https://access.redhat.com/errata/RHSA-2026:102896 ；https://access.redhat.com/errata/RHSA-2026:102913 ；https://access.redhat.com/errata/RHSA-2026:102914

### CI/CD/OpenShift Pipelines：1.23.5 評為 Critical 的安全更新，19 個 CVE 裡有 4 個 Critical（OpenJDK 1 個、nginx 3 個）

→ [產品頁](../../products/cicd.md)

- 類別：安全公告、修補
- 內容：Red Hat 在 2026-12-01 發布 Red Hat OpenShift Pipelines Release 1.23.5，共四個 errata：
  - RHSA-2026:105922 與 RHSA-2026:105845：Type/Severity 是「Security Advisory: Critical」，兩個的 CVE 清單相同，各 19 個；修正項目有 SRVKP-13334、SRVKP-14519、SRVKP-14864。兩個 errata 差在哪些映像，Overview 頁沒有寫。
  - RHEA-2026:105911 與 RHEA-2026:105869：同一個版本的 enhancement advisory，沒有列 CVE。
  - errata 頁沒有寫哪幾個 CVE 是 Critical。逐一查 Red Hat 的 CVE 資料，19 個裡 Critical 4 個、Important 14 個、Moderate 1 個（CVE-2026-45623）。
  - CVE-2026-114938（OpenJDK，9.8，CVSS 3.0）：不需要登入就能從遠端執行程式碼，Red Hat 寫公開研究已經展示可用的攻擊。條件是 x86-64 處理器有 AVX-512 VBMI（avx512f、avx512bw、avx512vbmi、bmi2）；ARM64 與沒有 AVX-512 VBMI 的 x86-64 不受影響；有問題的程式碼從 OpenJDK 17.0.6 開始，OpenJDK 8 與 OpenJDK 11 不受影響。Red Hat 的 CVE 資料把 pipelines-rhel9-operator 列為 Affected。
  - CVE-2026-113425（nginx，8.1，CVSS 3.1）：Red Hat 寫只有把 nginx 設成代理郵件流量（IMAP、POP3、SMTP）才受影響。
  - CVE-2026-123007 與 CVE-2026-123633（nginx，都是 8.1，CVSS 3.1）：要 nginx 接受 HTTP/2 連線才能觸發；Red Hat 的 CVE 資料把 pipelines-console-plugin 的映像列為 Affected，pipelines-hub-ui 列為 Will not fix。
  - 文件站 1.23 的 release notes 最新仍是 1.23.4，沒有 1.23.5 的段落。1.24 這一條線今天沒有新的 errata，最新仍是昨天的 1.24.4。
- 對我們的影響：用 OpenShift Pipelines 1.23 的客戶優先排 1.23.5；離線環境要先鏡像新的 operator 映像。節點是比較新的 x86-64 伺服器（有 AVX-512 VBMI）的環境風險較高。1.24 的客戶：昨天的 1.24.4 errata 沒有列 CVE，這 4 個 Critical 在 1.24 有沒有修，今天的來源沒有寫，無法確認，要等 Red Hat 的 errata。
- 來源：https://access.redhat.com/errata/RHSA-2026:105922 ；https://access.redhat.com/errata/RHSA-2026:105845 ；https://access.redhat.com/errata/RHEA-2026:105911 ；https://access.redhat.com/errata/RHEA-2026:105869 ；https://access.redhat.com/security/cve/CVE-2026-114938

### CI/CD/OpenShift GitOps：1.22.5 Important 安全更新，9 個 CVE，7 個 Important

→ [產品頁](../../products/cicd.md)

- 類別：安全公告、修補
- 內容：RHSA-2026:105082「Important: Red Hat OpenShift GitOps v1.22.5 security update」，Issued 2026-11-30，列了 9 個 CVE，沒有 Critical。Important 7 個：CVE-2026-116591（7.5）、CVE-2026-133245（7.5）、CVE-2026-39830（7.5）、CVE-2026-39831（8.1）、CVE-2026-39832（8.7）、CVE-2026-42508（7.4）、CVE-2026-46595（7.1）；Moderate 2 個：CVE-2026-39833（5.5）、CVE-2026-39834（6.5）。其中 7 個在 golang.org/x/crypto 的 ssh 相關套件。修正的映像是 argocd-rhel9（8 個 CVE）與 console-plugin-rhel9（CVE-2026-133245）。errata 的說明只有一句，沒有升級注意事項。文件站的 1.22 release notes 仍列到 1.22.4。這一筆的發布日是 2026-11-30，昨天的晨報沒有讀到，今天補上。
- 對我們的影響：昨天寫「已經在 1.22 的客戶這次沒有要做的事」，今天要更正：1.22 的客戶也有 1.22.5 要排，照一般修補週期即可。加上昨天的 1.21.9 與 1.20.13，三條版本線都有安全更新了。
- 來源：https://access.redhat.com/errata/RHSA-2026:105082

#### 今日無更新

22 項，名單與各產品目前的版本見 [26 項產品現況](../../products/README.md)。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。GitHub 上的部署用 Helm chart（codedx/srm-k8s）最新仍是 v1.91.0（2026-11-17），它只是 chart 的版本紀錄，看不到 SRM 本身改了什麼，所以無法判斷有沒有新版。

以下是個別來源或個別項目沒能確認，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- OpenShift：4.20.48 與 4.19.57 的 release notes 還沒有出來；RPM 套件公告 RHBA-2026:102892 與 RHSA-2026:102912 沒有打開。
- OpenShift：Errata Search 今天有大量 OpenShift Virtualization 映像的 errata（4.18 到 4.22），其中 RHSA-2026:106195（v4.21）與 RHSA-2026:106191（v4.20）評為 Important、各列 1 個 CVE（CVE-2026-33818，7.5）；另外兩個 Important 的 RHSA-2026:106179 與 RHSA-2026:106172 沒有打開內文。OpenShift Virtualization 是另外安裝的 operator，今天沒有算成 OpenShift 的更新項目。
- CI/CD：OpenShift Pipelines 1.23.5 的兩個 RHSA 差在哪些映像沒有確認；1.24 線有沒有修同一批 Critical 無法確認。
- Rancher / RKE2：SUSE 文件站的 v2.16 仍標示「Unreleased」，v2.16.0 的 release notes 網址仍回 404；來源清單裡的 release notes 最新一筆沒有變。v2.16.0 是不是已經正式 GA 仍無法確認，今天不算更新。
- Rancher / RKE2：Rancher 文件站的安全頁預設版本的表格仍是空的；改讀同一頁的 v2.15 版本，最上面仍是 CVE-2026-88809。
- Rancher / RKE2：SUSE 的 Rancher Security 頁打得開，頁面上沒有公告清單可比對；改讀 Rancher 文件站的安全頁與 GitHub 公告。
- WebSphere Liberty：IBM 的 recommended updates 頁把 26.0.0.12 的預計日期由「1 December 2026」改成「TBD」，蒐集時還沒有發布。WebSphere Application Server 9.0.5.30 與 8.5.5.32 的預計日期也一起改成「TBD」。
- Coverity：Polaris release notes 頁的「November 2026」多了一項（頁面 Last Updated 11/30/2026），講重新產生 service account 的 access token 會沿用原本的到期日。這是 Polaris 雲端平台的項目，不是地端 Coverity 的版本，今天不算更新。
- NKP：Nutanix 安全公告 #0060 在 2026-11-30 修訂到 v1.3（加了 AHV 的 workaround），NKP 那一列沒有變（NKP 2.17.x、2.18.x、2.19.x 仍是 Under Investigation，修正版未定），今天不算更新。其他各份 PDF 今天沒有重讀。
- AppScan：HCL AppScan on Cloud「New on November 29, 2026」那一筆的文字有修改（補了 AI DAST 與 AI SAST 對新帳號預設啟用的說明），最上面一筆的標題沒有變，今天不算更新。仍沒有找到公開的安全公告頁。
- Confluent Platform：安全公告清單第一頁和上一份晨報相同；第二頁沒有讀。
- NeuVector：SUSE 文件站的 5.x release notes 舊網址今天仍回 404，改讀 NeuVector 自己的文件站與 GitHub。
- NeuVector：SUSE 的 Rancher Security 頁打得開，頁面上沒有公告清單可比對。
- JBoss EAP：Customer Portal 上的 8.1 Update 9.1 release notes 文章只讀標題與更新日期，內文需要訂閱，沒有讀。
- Seeker：仍沒有找到公開的安全公告頁。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：OpenShift Pipelines、OpenShift GitOps；無法確認的：無。
