# 產品動態｜2026-12-03

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

上一份晨報是 2026-12-02，這一份是那之後的變化。26 項：有更新 5、無更新 19、無法確認 1、無公開來源 1。

### WebSphere Application Server：IBM Java SDK 2026 年 10 月 CPU 安全公告，40 個 CVE，最高 9.1 有兩個，WAS 9.0 與 8.5 都受影響

→ [產品頁](../../products/websphere-application-server.md)

- 類別：安全公告、修補
- 內容：IBM 在 2026-12-01 發布安全公告「Multiple Vulnerabilities in IBM® Java SDK affect IBM WebSphere Application Server and WebSphere Application Server Liberty due to October 2026 CPU」（node/7298902）。
  - 公告列了 40 個 CVE，分數都是 CVSS 3.1，公告標示來源是 Oracle。逐一列出：CVE-2026-101516（6.5）、CVE-2026-114820（9.1）、CVE-2026-83374（5.9）、CVE-2026-83376（3.7）、CVE-2026-83380（5.3）、CVE-2026-83381（4.8）、CVE-2026-83387（5.9）、CVE-2026-83395（6.5）、CVE-2026-83400（5.3）、CVE-2026-87292（3.7）、CVE-2026-87293（5.4）、CVE-2026-87294（6.5）、CVE-2026-91333（3.7）、CVE-2026-91334（3.7）、CVE-2026-91335（2.6）、CVE-2026-91373（5.3）、CVE-2026-91374（4.8）、CVE-2026-91380（4）、CVE-2026-91381（3.7）、CVE-2026-91382（6.5）、CVE-2026-91395（6.5）、CVE-2026-91396（6.5）、CVE-2026-91397（3.6）、CVE-2026-91398（6.8）、CVE-2026-91400（3.1）、CVE-2026-91403（9.1）、CVE-2026-91410（5.3）、CVE-2026-91415（7）、CVE-2026-91417（5.3）、CVE-2026-91418（5.3）、CVE-2026-91451（5.3）、CVE-2026-91452（5.3）、CVE-2026-91453（5.3）、CVE-2026-91461（3.7）、CVE-2026-91462（5.9）、CVE-2026-91463（5.3）、CVE-2026-91464（5.3）、CVE-2026-91484（7.5）、CVE-2026-91487（4.8）、CVE-2026-97400（6.8）。
  - 分數最高的是 CVE-2026-114820 與 CVE-2026-91403，都是 9.1。公告對 CVE-2026-114820 的說明：在 JSSE（Java 的 TLS 實作），CWE-327，向量 AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N，也就是從網路、不需登入、不需使用者操作，影響機密性與完整性。
  - 受影響版本：WebSphere Application Server 9.0、WebSphere Application Server 8.5。
  - 修正方式：WebSphere Application Server 9.0（traditional）用 Installation Manager 或 Fix Central 把 IBM SDK, Java Technology Edition 更新到 Version 8 Service Refresh 8 Fix Pack 75。WebSphere Application Server 8.5.0.0 到 8.5.5.32 套用 DT507831 的 interim fix，或等 fix pack 8.5.5.33（含）之後隨附的 Java SDK；公告寫 8.5.5.33 目標是 2027 年第一季。
  - Workarounds and Mitigations：None。
  - IBM 在公告裡註明，只有部分設定會受影響，並請客戶評估自己寫的 Java 程式碼有沒有用到受影響的部分。
  - fix list 今天沒有變：WAS 9.0 最新仍是 9.0.5.29，WAS 8.5 最新仍是 8.5.5.31。
- 對我們的影響：用 WAS 9.0 或 8.5 的客戶（金融業與公部門都有）要排 Java SDK 更新。這次更新的是 WAS 內含的 IBM Java SDK，不是 WAS 的 fix pack，WAS 9.0 可以單獨用 Installation Manager 更新 Java SDK；離線環境要先到 Fix Central 下載 Java SDK 的 repository 檔帶進去。WAS 8.5 的客戶現在只有 interim fix 這條路，8.5.5.33 要到 2027 年第一季。兩個 9.1 分的漏洞在 TLS（JSSE）這一層，對外提供 HTTPS 的環境建議排在前面。WAS traditional 是我們較不熟的產品，更新 Java SDK 的實際步驟請以公告與 IBM 文件為準。
- 來源：https://www.ibm.com/support/pages/node/7298902

### WebSphere Liberty：同一份 IBM Java SDK 2026 年 10 月 CPU 安全公告，所有版本列為受影響，修正在 IBM SDK Java 8 SR8 FP75

→ [產品頁](../../products/websphere-liberty.md)

- 類別：安全公告、修補
- 內容：和上一則是同一份公告（node/7298902，2026-12-01），Liberty 這一邊的重點如下。
  - 受影響版本：公告把 WebSphere Application Server Liberty 寫成「All」。
  - CVE：同樣 40 個，清單與分數見上一則；最高是 CVE-2026-114820 與 CVE-2026-91403，都是 9.1（CVSS 3.1，公告標示來源是 Oracle）。
  - 修正方式：把 Liberty 使用的 IBM SDK, Java Technology Edition 更新到 Version 8 Service Refresh 8 Fix Pack 75。
  - Workarounds and Mitigations：None。
  - 公告講的是 IBM Java SDK。Liberty 如果跑在 IBM Semeru Runtime 或其他廠商的 JDK 上，公告沒有寫要更新到哪一版，要看該 JDK 自己的 2026 年 10 月安全更新。
  - Liberty 本身的版本今天沒有變：fix list 最新仍是 26.0.0.11；recommended updates 頁（Modified 30 November 2026）上 26.0.0.12 的預計日期仍是「TBD」。
- 對我們的影響：Liberty 的 Java 是另外裝的，不跟著 Liberty 的版本走，所以「Liberty 已經是最新版」不代表這一批已經修好，要看實際跑的是哪一個 JDK、哪一版。客戶環境裡常見三種：IBM Java 8、IBM Semeru Runtime、容器映像內建的 JDK，建議請客戶用 `java -version` 與 Liberty 啟動時 messages.log 裡的 Java 版本資訊確認。容器化的 Liberty（含 OpenShift 上的）要換基底映像重新建置，不是在執行中的容器裡更新。
- 來源：https://www.ibm.com/support/pages/node/7298902

### MQ：兩份安全公告，內含的 Liberty 有 3 個 CVE（都是 7.5），IBM Semeru Runtime 有 5 個 CVE，修正版 9.2.0.46、9.3.0.43、9.4.0.30、10.0.0.6、10.0.1.0

→ [產品頁](../../products/mq.md)

- 類別：安全公告、修補
- 內容：IBM 在 2026-12-02 發布兩份 IBM MQ 的安全公告。
  - node/7293312「IBM MQ is affected by multiple vulnerabilities in IBM WebSphere Application Server Liberty (CVE-2026-57819,CVE-2026-54225,CVE-2026-64958)」：CVE-2026-57819（7.5）、CVE-2026-54225（7.5）、CVE-2026-64958（7.5）。受影響元件是 REST API and Console。Known Issue 編號 DT498516。
  - node/7293312 的受影響版本：IBM MQ 9.2.0.0 到 9.2.0.44 LTS、9.3.0.0 到 9.3.0.42 LTS、9.4.0.0 到 9.4.0.26 LTS、9.4.0.0 到 9.4.5.1 CD、10.0.0.0 到 10.0.0.5（LTS 與 CD）。
  - node/7293312 的修正版：9.2 LTS 套用 cumulative security update 9.2.0.46；9.3 LTS 套用 cumulative security update 9.3.0.43；9.4 LTS 套用 fix pack 9.4.0.30；10.0 LTS 升到 10.0.0.6；9.4 CD 與 10.0 CD 升到 10.0.1.0。Workarounds and Mitigations：None。
  - node/7293313「IBM MQ is affected by multiple vulnerabilities in the IBM Semeru Runtime Environment」：CVE-2026-70906（7.5）、CVE-2026-61308（6.8）、CVE-2026-70907（5.3）、CVE-2026-60589（3.7）、CVE-2026-16440（5.7）。Known Issue 編號 DT498936。
  - node/7293313 的受影響元件：MQ Explorer、Bridge to Blockchain、Bridge to Salesforce、IPT、Java JRE、Managed File Transfer、AMQP Service、REST API and Console、Telemetry Service。
  - node/7293313 的受影響版本：9.2.0.0 到 9.2.0.44 LTS（Bridge to Blockchain 只到 9.2.0.20）、9.3.0.0 到 9.3.0.42 LTS（Bridge to Blockchain 只到 9.3.0.11）、9.4.0.0 LTS 與 CD 只有 MQ Explorer、9.4.1.0 到 9.4.5.1 CD 的所有元件、10.0.0.0 到 10.0.0.5（LTS 與 CD）。
  - node/7293313 列的修正版：9.2.0.46、9.3.0.43、10.0.0.6、10.0.1.0。公告另外註明 Bridge to Blockchain 已在 9.2.0.21 與 9.3.0.15 移除。
  - MQ 的 What's new 文件今天沒有變（10.0.1 那一頁 Last Updated 2026-10-22，9.4.5 那一頁 2026-05-07）。
- 對我們的影響：用 MQ Console 或 REST API 的客戶兩份公告都中；只用佇列管理程式、沒有開 Console 與 REST API 的環境，Liberty 那一份的風險較低，但 Semeru 那一份還涵蓋 Managed File Transfer、AMQP、Telemetry 與 Java JRE。9.2、9.3 LTS 的客戶套 cumulative security update（CSU）就可以，不必換版本線；9.4 LTS 要到 9.4.0.30；9.4 CD 的客戶沒有 9.4.x 的修正版，公告給的路是升到 10.0.1.0，這是跨大版本，要先評估。兩份公告的 CVE 細節（類型與攻擊條件）今天只記了分數，要逐一看的話請開公告原文。
- 來源：https://www.ibm.com/support/pages/node/7293312 ；https://www.ibm.com/support/pages/node/7293313

### Coverity：Polaris 的 12 月 release notes 寫 Coverity 2026.9.1 含安全更新，之前所有版本都受影響，要求儘快升級

→ [產品頁](../../products/coverity.md)

- 類別：安全公告、修補
- 內容：這一筆出自 Black Duck Polaris 平台的 release notes（頁面 Last Updated 12/02/2026），不是 Coverity 自己的 release notes；Coverity 的 release notes 最新仍是 2026.9.1（2026-11-24），今天沒有變。Polaris 頁新增「December 2026」一節，寫了下面幾件事。
  - 「Polaris now supports Coverity 2026.9.1」。
  - 安全更新：trust store 已更新，移除受 eMudhra 憑證外洩事件影響、不受信任或已遭入侵的中繼 CA；更新相依元件與執行環境；Apache Tomcat 升級以修補多個 CVE；另有強化與缺陷修正。
  - 原文：「Action required: Upgrade to Coverity 2026.9.1 as soon as possible. All prior versions are affected.」
  - 修正 Coverity 2026.9.0 一個讓 SAST 分析時間變長的問題。
  - 移除對 Coverity 2025.9.1（搭配 Rapid Scan Static 2026.1.0）的支援。
  - 這一節沒有列 CVE 編號，Tomcat 修的是哪幾個、受影響的是哪些元件，頁面沒有寫。
- 對我們的影響：2026.9.1 的 release notes 在 2026-11-20 的晨報已經寫過，今天多出來的是原廠明講「之前所有版本都受影響、儘快升級」，客戶的升級排程可以往前提。地端 Coverity Connect 的客戶另外留意 trust store 那一項：如果 Coverity 連的 LDAP、SMTP、SCM 或內部服務用的憑證是由被移除的中繼 CA 簽的，升級後 TLS 連線可能失敗，這是依原文推論，升級前建議先盤點。「所有舊版都受影響」這句話寫在 Polaris 的頁面上，是不是同樣適用地端版的每一個元件，頁面沒有細分，要向 Black Duck 確認。
- 來源：https://docs.blackduck.com/r/polaris/black-duck-polaris-platform/polaris-release-notes.html ；https://docs.blackduck.com/r/coverity/latest/coverity-documentation/coverity-2026.9.1-release-notes.html

### CI/CD/Argo CD：v3.6.4、v3.5.10、v3.4.16 三個修補版，v3.6.4 有一項破壞性變更，並修正 FIPS 模式下的加密問題

→ [產品頁](../../products/cicd.md)

- 類別：新版本、修補
- 內容：Argo CD 在 GitHub 發布三個修補版。
  - v3.6.4（2026-12-02）：有一項標了破壞性變更的修正「fix(controller)!: exclude target resources filtered out by resource.selectors (#31038)」。FIPS 相關修正：FIPS 140-3 模式下伺服器加密金鑰改用 HKDF、FIPS 140-only 模式下 AES-GCM 改用隨機 nonce、SSH 改用 FIPS 相容的 cipher。其他：gitops-engine 的雜湊由 MD5 改成 SHA-256、一項 jwt 修正、git 指令不再隨請求的 context 被取消、數項 UI 修正。
  - v3.5.10（2026-12-01）：同一批 FIPS 修正，另有 OCI registry ping 失敗時的 fallback。
  - v3.4.16（2026-12-01）：3.4 線的修補版，內容今天沒有逐項讀。
  - Argo CD 的 Security Advisories 今天沒有新項目，最上面仍是 GHSA-w7rw-fg89-2cjf。
- 對我們的影響：用 `resource.selectors` 篩選資源的環境，升 v3.6.4 前先看 #31038：被篩掉的目標資源現在會被排除，同步與差異比對的結果可能和升級前不同。在 FIPS 模式下跑 Argo CD 的客戶（公部門與金融業較常見）這一版值得排。OpenShift GitOps 是 Red Hat 另外包裝的版本，這些修正何時進到 OpenShift GitOps，要等 Red Hat 的 errata，今天的來源沒有寫。
- 來源：https://github.com/argoproj/argo-cd/releases/tag/v3.6.4 ；https://github.com/argoproj/argo-cd/releases/tag/v3.5.10 ；https://github.com/argoproj/argo-cd/releases/tag/v3.4.16

### CI/CD/Sonatype Nexus Repository：3.99.0 改成需要 Java 25，新增 Trash and Recovery，已啟用 FIPS 的部署升級前要先做轉換

→ [產品頁](../../products/cicd.md)

- 類別：新版本、功能變更
- 內容：Sonatype Nexus Repository 3.99.0，release notes 標示 December 1, 2026。
  - Java：這一版需要 Java 25，安裝包也隨附 Java 25。
  - Trash and Recovery：刪除的內容先進回收區，保留 1 到 30 天，期間可以復原。
  - content replication 支援更多格式：Alpine、Ansible Galaxy、Composer、Conda、Go、OCI、Pub、PyPI、Terraform、Swift、Yum。
  - OCI group repository 支援 push。
  - 安全相關：可以依格式撤銷 token；強制使用 Base URL 並加上防 cache poisoning 的保護；加密改用以 SHA-256 為基礎的做法，升級時自動轉換。
  - FIPS：FIPS 模式改成跟著主機的設定走，由 Red Hat OpenJDK 25 取代 Bouncy Castle；release notes 寫已經啟用 FIPS 的部署升級前要先做轉換。
  - 其他：設定匯入的旗標、routing rule 可以比對 query parameter、新的 Nexus One 介面、數項 bug 修正（例如 NEXUS-56925）。
- 對我們的影響：這是要先讀 release notes 才能升的一版。Java 25 是硬性需求，自己管 JDK 的安裝方式要先確認；已啟用 FIPS 的環境不能直接升。離線環境拿 Nexus 當內部套件庫與映像庫的客戶不少，升級前建議先在測試環境走一遍。Trash and Recovery 對誤刪元件是實用的保護。3.98.x 還會不會有修補版，release notes 沒有寫。
- 來源：https://help.sonatype.com/en/sonatype-nexus-repository-3-99-0-release-notes.html ；https://help.sonatype.com/en/release-notes.html

### CI/CD/GitHub Actions：2026-12-02 起，受影響的公開 repo 預設封鎖 pull_request_target workflow，要用 event policy 才能放行

→ [產品頁](../../products/cicd.md)

- 類別：功能變更
- 內容：GitHub Changelog 2026-12-02 的公告「pull_request_target enforcement begins December 2」。
  - 在受影響的公開 repository，由 `pull_request_target` 觸發的 workflow 預設會被封鎖，除非有 event policy 允許。
  - private 與 internal 的 repository 不受影響。
  - 適用 GitHub Free、Team、Enterprise Cloud。
  - 這是 2026-11-02 預告的後續，今天開始執行。
  - 自架 runner 的版本今天沒有變，最新仍是 v2.338.2。
- 對我們的影響：`pull_request_target` 會在基底分支的權限下執行，能讀到 secrets，是 GitHub Actions 供應鏈攻擊常被利用的觸發條件，這次是平台直接改預設值。客戶的公開 repo 如果有用這個觸發條件的 workflow（例如替外部 PR 加標籤、留言），今天起可能不會跑，要去設 event policy。公告的適用方案沒有列 GitHub Enterprise Server，地端版會不會跟進，今天的來源沒有寫。我們自己的晨報 repo 是公開的，workflow 有沒有用到 `pull_request_target` 今天沒有查。
- 來源：https://github.blog/changelog/2026-12-02-github-actions-will-block-pull-request-target-by-default-in-affected-public-repo/

#### 今日無更新

19 項，名單與各產品目前的版本見 [26 項產品現況](../../products/README.md)。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。GitHub 上的部署用 Helm chart（codedx/srm-k8s）最新仍是 v1.91.0（2026-11-17），它只是 chart 的版本紀錄，看不到 SRM 本身改了什麼，所以無法判斷有沒有新版。

以下是個別來源或個別項目沒能確認，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- WebSphere Application Server：公告 node/7298902 寫只有部分設定受影響，哪些設定會中，今天沒有逐一對照 40 個 CVE。
- WebSphere Liberty：Liberty 跑在 IBM Semeru Runtime 或其他 JDK 時要更新到哪一版，公告沒有寫，今天沒有另外查。
- MQ：兩份公告的 CVE 只記了分數，類型與攻擊條件沒有逐一讀。
- Coverity：Polaris 的「December 2026」一節沒有列 CVE 編號；「All prior versions are affected」是否適用地端版的每個元件無法確認。
- CI/CD：Argo CD v3.4.16 的內容沒有逐項讀；Argo CD 的修正何時進到 OpenShift GitOps 無法確認。
- CI/CD：OpenShift Pipelines 1.23 的文件 release notes 頁今天回 503，改用 Errata Search 比對，1.23 線最新仍是 1.23.5。
- OpenShift：Errata Search 今天有 RHBA-2026:106802「OpenShift installer binaries for OpenShift Container Platform 4.22」與 RHBA-2026:106682「OpenShift Container Platform 5.1 dpdk-base extras update」，都是 RHBA（bug fix），內文沒有打開；它們不是 z-stream 版本更新，今天不算 OpenShift 的更新。文件站的版本選單最上面仍是 5.0，5.1 是不是已經 GA 無法確認。
- OpenShift：Errata Search 清單最上面是 RHBA-2026:106980（NVIDIA OpenGPU RHEL10 driver 映像）；另有 RHSA-2026:106950（multicluster engine 2.17.5），是另外安裝的 operator，內文沒有打開。
- Rancher / RKE2：SUSE 文件站 v2.16.0 的 release notes 網址仍回 404，v2.16.0 是不是已經正式 GA 仍無法確認，今天不算更新。
- Rancher / RKE2：SUSE 的 Rancher Security 頁打得開，頁面上沒有公告清單可比對；改讀 Rancher 文件站的安全頁與 GitHub 公告。
- Confluent Platform：安全公告清單第一頁和上一份晨報相同；第二頁沒有讀。
- NeuVector：SUSE 文件站的 5.x release notes 舊網址今天仍回 404，改讀 NeuVector 自己的文件站與 GitHub。
- NeuVector：SUSE 的 Rancher Security 頁打得開，頁面上沒有公告清單可比對。
- JBoss EAP：Customer Portal 上的 8.1 Update 9.1 release notes 文章只讀標題與更新日期，內文需要訂閱，沒有讀。
- AppScan：仍沒有找到公開的安全公告頁。
- Seeker：仍沒有找到公開的安全公告頁。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：GitHub Actions、Argo CD、Sonatype Nexus Repository；無法確認的：無。
