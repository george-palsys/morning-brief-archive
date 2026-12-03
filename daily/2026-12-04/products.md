# 產品動態｜2026-12-04

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

上一份晨報是 2026-12-03，這一份是那之後的變化。26 項：有更新 3、無更新 21、無法確認 1、無公開來源 1。

### JBCS httpd：2.4.62 Service Pack 8 發布，取代 SP7，修 mod_security 檢查繞過（8.6）與 mod_md 阻斷服務（7.5）兩個 CVE

→ [產品頁](../../products/jbcs-httpd.md)

- 類別：新版本、安全公告
- 內容：Red Hat 在 2026-12-03 發布 Red Hat JBoss Core Services Apache HTTP Server 2.4.62 Service Pack 8，取代 Service Pack 7。
  - 兩張安全公告，等級都是 Important：RHSA-2026:106969（text-only 的公告，x86_64）與 RHSA-2026:106968（RHEL 8 的 RPM 套件）。
  - 修補 2 個 CVE：
    - CVE-2026-104269：mod_security 解析 multipart 的 filename 參數時與後端不一致，可以繞過檢查。Red Hat 的 CVE 頁評 CVSS 3.1 為 8.6（AV:N/AC:L/PR:N/UI:N/S:C/C:N/I:H/A:N），公開日期 2026-11-05。
    - CVE-2026-106023：httpd 的 mod_md 有 NULL pointer dereference，可造成阻斷服務。Red Hat 的 CVE 頁評 CVSS 3.1 為 7.5（AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H），公開日期 2026-11-11。
  - Release notes 寫這一版沒有新功能，原文是「includes some important security updates」。
  - RPM 只有 RHEL 8：release notes 寫 RHEL 9 與 RHEL 10 沒有提供 RPM，RHEL 7 從 SP5 起就沒有。RHEL 8 的 RPM 升級指令照 release notes 是 `# dnf groupupdate jbcs-httpd24`。
- 對我們的影響：用 JBCS httpd 當前端（常見是放在 JBoss EAP 前面做反向代理）的客戶，這是 SP7（2026-11-17）之後不到三週的又一個安全更新。兩個 CVE 都只在用到對應模組時才有關：有載入 mod_security 當 WAF 的，CVE-2026-104269 代表上傳檔案的檢查規則可能被繞過，優先度較高；有用 mod_md 自動管理憑證的，要看 CVE-2026-106023。兩個模組都沒用的，照一般維護時程升級即可。用 ZIP 安裝的客戶（RHEL 9、RHEL 10、Windows）要下載新的封存檔套用，沒有 RPM 可以用。
- 來源：https://docs.redhat.com/en/documentation/red_hat_jboss_core_services/2.4.62/html/red_hat_jboss_core_services_apache_http_server_2.4.62_service_pack_8_release_notes/index ；https://access.redhat.com/errata/RHSA-2026:106969 ；https://access.redhat.com/errata/RHSA-2026:106968 ；CVE 分數讀自 https://access.redhat.com/security/cve/CVE-2026-104269 與 https://access.redhat.com/security/cve/CVE-2026-106023 。

### OpenShift：4.18.61、4.16.76、4.14.79、4.12.104 四條舊版本線同一天發布安全更新，合計 15 個 CVE，另有 MicroShift 4.21.44

→ [產品頁](../../products/openshift.md)

- 類別：安全公告、修補
- 內容：Red Hat 在 2026-12-03 對四條較舊的 OpenShift Container Platform 版本線各發一組 errata。下面的 CVE 清單是各版本線「映像」那一張公告列的。
  - 4.18.61：RHSA-2026:103509（映像，Important），7 個 CVE：CVE-2025-61726、CVE-2026-107176、CVE-2026-33814、CVE-2026-35469、CVE-2026-39825、CVE-2026-39830、CVE-2026-82976。同一組還有 RHSA-2026:103507（RPM 套件，列 CVE-2026-33814、CVE-2026-35469、CVE-2026-39821）與 RHSA-2026:103510（extras）。
  - 4.16.76：RHSA-2026:103812（映像），8 個 CVE：CVE-2024-24786、CVE-2026-107176、CVE-2026-33814、CVE-2026-35469、CVE-2026-39830、CVE-2026-42965、CVE-2026-59887、CVE-2026-82976。同一組還有 RHSA-2026:103810（RPM 套件）、RHSA-2026:103811、RHSA-2026:103813（extras）。
  - 4.14.79：RHSA-2026:104058（映像），8 個 CVE：CVE-2024-24786、CVE-2026-107176、CVE-2026-33814、CVE-2026-39825、CVE-2026-39829、CVE-2026-46597、CVE-2026-59887、CVE-2026-82976。同一組還有 RHBA-2026:104056（RPM 套件）、RHSA-2026:104057、RHSA-2026:104059（extras）。
  - 4.12.104：RHSA-2026:103514（映像），9 個 CVE：CVE-2026-107176、CVE-2026-14362、CVE-2026-33814、CVE-2026-39821、CVE-2026-39825、CVE-2026-39829、CVE-2026-46597、CVE-2026-49329、CVE-2026-59887。同一組還有 RHSA-2026:103512（RPM 套件）、RHSA-2026:103513、RHSA-2026:103515（extras）。
  - 四張映像公告合計 15 個不重複的 CVE。今天在 Red Hat 的 CVE 頁查了其中 3 個的分數（都是 CVSS 3.1）：
    - CVE-2026-39821：8.2，golang.org/x/net/idna 處理 Punycode 標籤不正確，可導致權限提升（AV:N/AC:H/PR:L/UI:N/S:C/C:H/I:H/A:N）。
    - CVE-2026-33814：7.5，Go 的 HTTP/2 收到格式不正確的 SETTINGS_MAX_FRAME_SIZE frame 時可造成阻斷服務（AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H）。四條版本線都有列。
    - CVE-2026-35469：6.5，kubelet、CRI-O、kube-apiserver 的 SPDY streaming 程式碼可造成阻斷服務，需要先有低權限身分。
  - 另有 RHSA-2026:104055：Red Hat build of MicroShift 4.21.44 的安全更新，同一天發布。
  - 公告寫各版本的 release notes「will be updated shortly」，蒐集時還沒有出來。
  - 沒有變的版本線：5.0.3、4.22.24、4.21.44、4.20.48、4.19.57 仍是各線最新。
- 對我們的影響：客戶還在 4.12、4.14、4.16、4.18 的，這是例行 z-stream 安全更新，可以排進下一次維護窗口。今天查到分數的 3 個 CVE 裡沒有 9 分以上的；CVE-2026-33814 屬於從網路就能打、不需要登入的阻斷服務，API server 或 ingress 對外開放的叢集可以排前面。離線（air-gapped）環境要先把新的 release 映像同步進內部 registry。4.12 與 4.14 的客戶另外要留意自己的支援期限（屬於哪一種延長支援），今天沒有重新查生命週期頁。
- 來源：https://access.redhat.com/errata/RHSA-2026:103509 ；https://access.redhat.com/errata/RHSA-2026:103812 ；https://access.redhat.com/errata/RHSA-2026:104058 ；https://access.redhat.com/errata/RHSA-2026:103514 ；https://access.redhat.com/errata/RHSA-2026:103507 ；https://access.redhat.com/errata/RHSA-2026:104055 ；CVE 分數讀自 https://access.redhat.com/security/cve/CVE-2026-39821 、https://access.redhat.com/security/cve/CVE-2026-33814 、https://access.redhat.com/security/cve/CVE-2026-35469 。

### NKP：Nutanix 在 12-02 修訂三份安全公告，#0061（Brotli，CVSS 4.0 為 9.2）仍寫 NKP 2.19.1 已修正、2.18.x 以下的修正版待公布

→ [產品頁](../../products/nkp.md)

- 類別：安全公告
- 內容：Nutanix 安全公告清單最上面三筆的日期都變成 Dec 02, 2026，是三份舊公告的修訂，沒有新編號（最新編號仍是 #0066，清單共 65 筆）。
  - #0061（Critical，修訂到 Version 1.4）：Brotli 解碼器越界寫入，CVE-2026-111497，CVSS 4.0 為 9.2。這次修訂說明寫「Updated Fix/Release Information for AOS, PC and NKP」。NKP 2.17.x、2.18.x、2.19.x 列為受影響；修正欄寫「Fixed in NKP 2.19.1. Released on November 10, 2026. Fix Version and Release Date Pending for ≤ NKP 2.18.x.」；下一次更新預定 December 10, 2026。
  - #0060（Critical，修訂到 Version 1.4）：eMudhra 中繼憑證撤銷信任，列了 CVE-2026-91403（9.1）、CVE-2026-114820（9.1）、CVE-2026-114406（6.8）、CVE-2026-111943（6.8）。這次修訂說明寫「Updated Fix/Release Information for AOS/PC」，沒有提到 NKP。
  - #0064（High，修訂到 Version 1.3）：OpenJDK 的 Java4Shell，列了 CVE-2026-114938（8.1）、CVE-2026-114939（7.4）、CVE-2026-114940（7.4）、CVE-2026-114941（7.0）、CVE-2026-114942（7.0）。AOS 的修正版 7.5.2.6 與 7.6.0.13 在 December 1, 2026 發布。
  - NKP 的版本沒有變：Nutanix Community 的產品更新頁最新仍是「NKP 2.19」（2026-10-20），沒有看到 2.19.1 的發布公告。
- 對我們的影響：NKP 的客戶今天沒有新的動作。#0061 的結論和上一次一樣：在 2.19.x 的升到 2.19.1；在 2.17.x 或 2.18.x 的還沒有修正版，要等 12 月 10 日的下一次更新，或評估直接升到 2.19.1。三份公告這次改的主要是 AOS 與 Prism Central 的修正版資訊；客戶如果同時用 Nutanix 的 AOS，#0064 的 7.5.2.6 與 7.6.0.13 是新出現的修正版，那一段不在我們的產品線內，請客戶找 Nutanix 的窗口。
- 來源：https://portal.nutanix.com/page/security/security-advisories/list ；https://download.nutanix.com/alerts/Security_Advisory_0061.pdf ；https://download.nutanix.com/alerts/Security_Advisory_0060.pdf ；https://download.nutanix.com/alerts/Security_Advisory_0064.pdf ；https://next.nutanix.com/product-updates

#### 今日無更新

21 項，名單與各產品目前的版本見 [26 項產品現況](../../products/README.md)。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。GitHub 上的部署用 Helm chart（codedx/srm-k8s）最新仍是 v1.91.0（2026-11-17），它只是 chart 的版本紀錄，看不到 SRM 本身改了什麼，所以無法判斷有沒有新版。

以下是個別來源或個別項目沒能確認，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- OpenShift：4.16.76、4.14.79、4.12.104 三張映像公告的嚴重度等級沒有記下來，這裡不寫；15 個 CVE 只查了 3 個的分數；RPM 套件與 extras 的公告只打開了 RHSA-2026:103507；四個版本的 release notes 還沒有出來。
- NKP：#0060 與 #0064 兩份 PDF 裡 NKP 那一列的內容沒有讀到，所以這兩份對 NKP 的判定今天不寫；公告 PDF 的表格欄位對應有一部分不能確定。
- JBCS httpd：兩個 CVE 有沒有被實際利用，讀到的頁面沒有寫。
- Black Duck SCA：release notes 頁一直停在載入中，改從文件站的出版品清單確認最新仍是 2026.7.2。
- Rancher / RKE2：Rancher 文件站的安全公告頁今天打得開，但表格是空的，沒有任何一筆可以比對；比對紀錄維持上一次讀到的 CVE-2026-88809（2026-10-29）。GitHub 上 rancher/rancher 的 Security Advisories 讀得到，最新仍是 GHSA-8x6f-2v58-x6p7（2026-10-29）。
- Rancher / RKE2：v2.16.0 的 release notes 網址仍回 404，v2.16 是不是已經 GA 無法確認。
- NeuVector：舊的 SUSE 文件網址仍回 404，改讀 open-docs.neuvector.com，最新仍是 5.7.0。
- Concert：IBM 安全公告以「IBM Concert Software」查，回來的最新一筆是 node/7296252（2026-11-10），沒有看到比對紀錄裡記的 node/7297667（2026-11-21）；查詢結果裡沒有比 2026-11-21 更新的公告，當成無更新，比對紀錄不改。
- Confluent Platform：安全公告清單第一頁今天看到有編號的最大一筆是 CONFSA-2026-37，比對紀錄裡記的是 CONFSA-2026-38；清單最上面一筆和上一份晨報相同，當成無更新。第二頁沒有讀。
- JBoss EAP：Customer Portal 的 8.1 Update 9.1 release notes 文章內文需要訂閱，沒有讀。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：無；無法確認的：無。
