# 產品動態｜2026-12-09

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

上一份晨報是 2026-12-08，這一份是那之後的變化。26 項：有更新 6、無更新 18、無法確認 1、無公開來源 1。

今天最要緊的是第一則：HashiCorp 公告自家的 CI 系統出現疑似惡意的活動，建議暫時不要自動升級 HashiCorp 的軟體，Vault 也在範圍內。第二、三則是 IBM MQ 與 Instana 的安全公告，Instana 那一則是 CVSS 9.8。

### Vault：HashiCorp 公告 CI 系統出現疑似惡意活動（HCSEC-2026-64），正在調查建置、簽章與發布用的憑證是否被存取，建議暫停自動升級

→ [產品頁](../../products/vault.md)

- 類別：安全公告
- 內容：HashiCorp 在 December 7, 2026 發布 HCSEC-2026-64「Security Update Regarding HashiCorp CI Systems」。這一則沒有 CVE 編號，講的不是 Vault 的程式漏洞，而是 HashiCorp 自己的建置環境。
  - 發生什麼事：HashiCorp 在 12 月 5 日發現 CI 系統裡有疑似惡意的活動，正在調查用來建置、簽章與發布軟體的憑證是否遭到未經授權的存取。
  - 目前的結論：公告寫到目前為止沒有證據顯示已經發布的 community 版或 enterprise 版軟體被動過手腳。
  - HashiCorp 自己的處置：作為預防措施，暫時限制新版軟體的發布。
  - 給使用者的建議：檢查自己環境的紀錄；Terraform 的相依套件用 lock file 固定版本；只從官方管道取得軟體；暫時不要自動升級 Terraform、provider 與其他 HashiCorp 軟體。
  - 公告列出的入侵指標：IP 位址 154.192.25[.]245、32.197.127[.]15、84.75.40[.]249；網域 euploading[.]com、app.lhr[.]life。
  - Vault 的版本沒有變動，最新仍是 2.2.2。
- 對我們的影響：Vault 是我們代理的產品，客戶與同事手上的安裝檔都來自 HashiCorp 的發布管道，這一則要當天處理。
  - 這幾天不要替客戶或 POC 環境升級 Vault，也不要重新下載安裝檔來取代手上已經驗證過的版本；離線安裝包沿用調查開始之前下載、核對過雜湊值的那一份。
  - 有用 Terraform 自動拉 provider 的環境（包含 CI/CD pipeline），確認有 lock file，並把自動升級先關掉。
  - 可以用公告列的 3 個 IP 位址與 2 個網域，在客戶的防火牆與 proxy 紀錄裡查有沒有連線紀錄。
  - 客戶問起時可以照公告回答：目前沒有證據顯示已發布的版本受影響，原廠仍在調查；有沒有後續要重新驗證簽章或更換金鑰，要等原廠的下一則公告。
- 來源：https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems/78844 （December 7, 2026）。公告全文讀完；新聞媒體的後續報導今天沒有採用。

### MQ：三則安全公告（2026-12-08），內含的 WebSphere Application Server Liberty 有 5 個 CVE，IBM i 上 Advanced Message Security 用的 OpenSSL 有 15 個 CVE

→ [產品頁](../../products/mq.md)

- 類別：安全公告
- 內容：IBM 在 2026-12-08 發布三則 IBM MQ 的安全公告。
  - node/7284889「IBM MQ is affected by multiple vulnerabilities in IBM WebSphere Application Server Liberty (CVE-2026-50645,CVE-2026-9322,CVE-2026-9171)」：3 個 CVE 的 CVSS 都是 7.5，類型是阻斷服務；受影響的元件是 REST API and Console。
  - node/7284887「IBM MQ is affected by multiple vulnerabilities in IBM WebSphere Application Server Liberty (CVE-2026-9320,CVE-2026-8646)」：CVE-2026-9320 是 5.9、CVE-2026-8646 是 7.4，類型是阻斷服務與 HTTP request smuggling；受影響的元件同樣是 REST API and Console。
  - node/7284538「IBM MQ is affected by multiple CVEs」：IBM i 上 Advanced Message Security 使用的 OpenSSL，共 15 個 CVE：CVE-2026-34180（7.5）、CVE-2026-34181（7.4）、CVE-2026-34182（9.1）、CVE-2026-34183（7.5）、CVE-2026-42764（7.5）、CVE-2026-42766（5.9）、CVE-2026-42767（5.9）、CVE-2026-42768（3.7）、CVE-2026-42769（5.3）、CVE-2026-42770（3.7）、CVE-2026-45445（7.5）、CVE-2026-45446（4.8）、CVE-2026-45447（8.8）、CVE-2026-7383（8.1）、CVE-2026-9076（7.5）。分數的來源標示為 CISA ADP。
  - 三則公告列的受影響版本相同：IBM MQ 9.1.0.0 到 9.1.0.37 LTS、9.2.0.0 到 9.2.0.43 LTS、9.3.0.0 到 9.3.0.41 LTS、9.3.0.0 到 9.3.5.1 CD、9.4.0.0 到 9.4.0.25 LTS、9.4.0.0 到 9.4.5.1 CD、10.0.0.0。其中 node/7284538 把 9.4.0.0 到 9.4.5.1 這一段標成 LTS，另外兩則標成 CD。
  - 修正版本今天沒有讀到：三則公告的網頁都會轉到 IBM 的登入頁，以上內容來自 IBM 安全公告查詢回傳的紀錄，裡面沒有修正版本那一段。
- 對我們的影響：有用 MQ Console 或 REST API 的客戶受前兩則影響，這兩個功能都是跑在 MQ 內含的 Liberty 上；沒有啟用 mqweb 的佇列管理員不會用到這個元件。第三則只影響 IBM i 平台上用 Advanced Message Security 的環境，先確認客戶有沒有 IBM i 上的 MQ 再說。三則都沒有讀到修正版本，要替客戶排修補之前，請能登入 IBM 支援網站的同事打開公告確認 fix pack 或 CSU 的版號。
- 來源：https://www.ibm.com/support/pages/node/7284889 ；https://www.ibm.com/support/pages/node/7284887 ；https://www.ibm.com/support/pages/node/7284538 （都是 2026-12-08）。標題、CVE、分數與受影響版本讀自 IBM 安全公告查詢的紀錄；公告網頁轉到登入頁，沒有登入。

### Instana：自建版安全公告（node/7299558），libarchive 的 CVE-2026-5121 是 CVSS 9.8，build 1.0.329 已修正

→ [產品頁](../../products/instana.md)

- 類別：安全公告
- 內容：IBM 在 2026-12-08 發布「Security Bulletin: Multiple vulnerabilities in IBM Observability with Instana (OnPrem)」（node/7299558）。
  - 漏洞：CVE-2026-5121，出在 libarchive。處理 zisofs 的區塊指標配置時有 32 位元整數溢位，攻擊者用特製的 ISO9660 映像檔可以造成 heap buffer overflow，有機會執行任意程式碼。CWE-190。
  - 分數：CVSS 9.8（CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H），來源標示為 CISA ADP。
  - 受影響版本：Build 1.0.285 到 1.0.327。
  - 修正：build 1.0.329。公告寫沒有替代的緩解方法（workarounds：none）。
  - Instana 的文件站前幾天就已經是 1.0.329，今天沒有更新的版本；這一則是替既有的 1.0.329 補上安全公告。
- 對我們的影響：自建版 Instana 還停在 build 1.0.285 到 1.0.327 的客戶與 POC 環境，要排升級到 1.0.329。分數雖然是 9.8，但那是 libarchive 這個函式庫本身的評分；Instana 在什麼情況下會去解開外來的 ISO9660 映像檔，公告沒有寫，實際能不能被打到無法從公告判斷。離線環境的升級要先把 1.0.329 的映像搬進去。SaaS 版不在這一則的範圍。
- 來源：https://www.ibm.com/support/pages/node/7299558 （2026-12-08）；修正版的說明 https://www.ibm.com/docs/en/instana-observability/standard/1.0.329?topic=notes-offline-docs 。公告內容讀自 IBM 安全公告查詢的紀錄。

### CI/CD：Sonatype Nexus Repository 3.99.1（December 8, 2026），三項問題修正；其餘 11 個工具無更新

→ [產品頁](../../products/cicd.md)

- 類別：修補
- 內容：Sonatype 的 release notes 頁（標題是「Sonatype Nexus Repository 3.99.0 – 3.99.1 Release Notes」）新增 3.99.1，日期 December 8, 2026。列了三項 Bug Fixes：
  - NEXUS-57388：改善經由 Maven group repository 解析 artifact 的效能，針對 group 底下有多個 hosted 成員的情況。
  - NEXUS-57158：「Admin - Delete orphaned API keys」這個排程工作不會再刪掉 service account 的 token 金鑰。這是 3.97.0 到 3.99.0 的已知問題，發生時 service account 的 token 會收到 401。
  - NEXUS-56925：HA 節點上的 Pull Replication 工作，在 PostgreSQL 裡分散式設定更新事件的提交順序錯亂時，仍會繼續執行。
  - 同一頁上舊的版本線也各出了修補版：3.98.4、3.97.6、3.96.7、3.95.7、3.94.5、3.93.5、3.92.6、3.91.4、3.90.8、3.89.4、3.88.3。這 11 個版本的內容沒有打開。
  - 3.99.1 沒有列安全性修正。
- 對我們的影響：不急。有用 Nexus Repository 3.97.0 到 3.99.0、而且 pipeline 用 service account token 推拉 artifact 的環境，如果遇過 token 突然回 401，就是 NEXUS-57158，升到 3.99.1（或該版本線對應的修補版）可以解掉。要提醒的是 3.99 這一線需要並隨附 Java 25，FIPS 模式改成跟著主機設定走（12-03 的晨報寫過），從更舊的版本升上來要先看這兩點。其餘 11 個工具今天都沒有變動。
- 來源：https://help.sonatype.com/en/sonatype-nexus-repository-3-99-0-release-notes.html （3.99.1，December 8, 2026）。

### JBoss EAP：三張容器映像 errata（2026-12-08），8.1、8.2 與 7.4 ELS 的映像重新建置，EAP 版本沒有變

→ [產品頁](../../products/jboss-eap.md)

- 類別：修補
- 內容：Red Hat Product Errata 在 2026-12-08 多了三張 JBoss EAP 容器映像的 errata，都是 RHBA（Bug Fix Advisory），是基底映像的套件更新後重新建置映像，不是 EAP 本身的新版本。
  - RHBA-2026:110626「updated Red Hat JBoss Enterprise Application Platform 8.1 for RHEL 9 container images」：說明寫的是處理 RHSA-2026:109345（Important: python3.9 security update，Python tarfile 的 CVE-2026-82049）；CVE 清單 3 個：CVE-2026-82049、CVE-2026-86469、CVE-2026-124851。
  - RHBA-2026:110625「updated Red Hat JBoss Enterprise Application Platform 7.4 ELS on RHEL 8 container images」：說明寫的是處理 RHSA-2026:109206（這一張沒有打開）；CVE 清單 52 個。
  - RHBA-2026:110620「updated Red Hat JBoss Enterprise Application Platform 8.2 for RHEL 9 container images」：說明寫的是處理 RHSA-2026:105997（Important: libfontenc security update，CVE-2026-109908）；CVE 清單 104 個，其中包含 OpenJDK 的 CVE-2026-114938。
  - EAP 版本仍是 8.1 Update 9.1。文件站的版本選單上 8.2 仍標示為 beta，8.2 的映像 errata 之前就有（RHBA-2026:83559，2026-10-15），所以今天這一張不代表 8.2 正式 GA。
- 對我們的影響：用 Red Hat 官方 EAP 容器映像（OpenShift 上的 EAP 8.1 或 7.4 ELS）的客戶，下次重建應用程式映像時會拉到新的基底，映像掃描報告裡 python3.9 這幾個 CVE 會消掉；離線環境要把新的映像同步進內部 registry 才拿得到。用 zip 或 RPM 裝在 VM 上的 EAP 不受這三張影響，作業系統套件照 RHEL 自己的修補週期走。
- 來源：https://access.redhat.com/errata/RHBA-2026:110626 ；https://access.redhat.com/errata/RHBA-2026:110625 ；https://access.redhat.com/errata/RHBA-2026:110620 （都是 2026-12-08）。7.4 ELS 與 8.2 兩張的 CVE 只看了數量，沒有逐一查；Customer Portal 的 release notes 文章需要訂閱，沒有讀。

### OpenShift：只多一張 4.19 的工具映像 errata（RHBA-2026:109838），沒有新的 z-stream；kernel 的 CVE-2026-139281 仍沒有 OpenShift 修補

→ [產品頁](../../products/openshift.md)

- 類別：修補
- 內容：Red Hat Product Errata 的 OpenShift 篩選在上一份晨報之後只多一張：
  - RHBA-2026:109838「OpenShift Container Platform 4.19 NUMA resources must-gather extras update」（2026-12-07）：numaresources-must-gather 這個診斷工具映像的更新，沒有列 CVE。
  - 沒有新的 z-stream：各版本線最新仍是 5.0.3、4.22.24、4.21.44、4.20.48、4.19.57、4.18.61、4.16.76、4.14.79、4.12.104。2026-12-08 當天沒有新的 OpenShift errata。
  - Linux kernel 的 CVE-2026-139281（12-08 晨報的 CVE 第一則）追蹤：Red Hat 的 CVE 頁面仍把 OpenShift Container Platform 4 與 5 的 RHCOS 列為受影響（Affected），還沒有 OpenShift 的修補 errata。RHEL 這邊多了兩張：RHSA-2026:109343（Red Hat Enterprise Linux for NVIDIA，RHEL 10，2026-12-07）與 RHSA-2026:109533（RHEL 9，2026-12-08），這個 CVE 的 errata 總數從 15 張變成 17 張。
- 對我們的影響：今天這一張不需要動作，只有在 4.19 上用 NUMA Resources Operator、而且要收 must-gather 的環境才會用到新映像。要繼續注意的是 CVE-2026-139281：OpenShift 節點的 RHCOS 還沒有修補，客戶問起時照實回答「RHEL 9 已經出了修補，RHCOS 要等對應的 z-stream」，明天繼續看。
- 來源：https://access.redhat.com/errata/RHBA-2026:109838 （2026-12-07）；https://access.redhat.com/security/cve/CVE-2026-139281 。RHSA-2026:109343 與 RHSA-2026:109533 兩張只讀了 CVE 頁面上的清單，內文沒有打開。

#### 今日無更新

18 項，名單與各產品目前的版本見 [26 項產品現況](../../products/README.md)。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。GitHub 上的部署用 Helm chart（codedx/srm-k8s）最新仍是 v1.91.0（2026-11-17），但那只是部署工具的版本，不能代表產品本身有沒有更新。

以下是個別來源或個別項目沒能確認，或有變動但不算產品更新，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- MQ：三則安全公告的網頁都轉到 IBM 登入頁，沒有登入，修正版本沒有讀到（見上面第二則）。
- Coverity：Black Duck Polaris 的 release notes 頁 Last Updated 從 12/04/2026 變成 12/07/2026，標題仍是 December 2026，多了一段「OWASP Top 10 2025 standard is now supported in Polaris」。這是 Polaris 平台的報表功能，不是 Coverity 的新版本；Coverity 最新仍是 2026.9.1，當成無更新，只改比對紀錄。
- NKP：Nutanix 安全公告清單最上面的 #0068 日期變成 Dec 08, 2026（Foundation Central 的 CVE-2026-99362），#0057 仍是 Dec 07, 2026。清單上這兩筆都沒有列 NKP，NKP 當成無更新，只改比對紀錄。
- Rancher / RKE2：文件站的安全公告頁表格仍是空的（連續六天），改用 rancher/rancher 的 GitHub Security Advisories 比對，沒有新公告。v2.16.0 的 release notes 網址仍回 404，是否已正式 GA 無法確認。
- JBoss EAP：Customer Portal 的 release notes 文章需要訂閱，沒有讀；用 Red Hat Product Errata 與文件站的版本選單比對。
- NeuVector：舊的 SUSE 文件網址仍回 404，讀的是 https://open-docs.neuvector.com/releasenotes/5x ，最新仍是 5.7.0。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：Sonatype Nexus Repository；無法確認的：無。
