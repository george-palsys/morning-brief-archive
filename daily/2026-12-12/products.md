# 產品動態｜2026-12-12

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

上一份晨報是 2026-12-11，這一份是那之後的變化。26 項：有更新 4、無更新 20、無法確認 1、無公開來源 1。有更新的 4 項是 Turbonomic、NKP、JBoss EAP、Palsys One，各寫一則，共 4 則。

今天最要緊的是第一則。IBM 在 2026-12-10 發布 Turbonomic 的安全公告，NGINX 的四個 CVE（CVSS 都是 8.1）影響 On-Prem 8.0.0 到 8.21.5，所有現有安裝都在範圍內，修正是先升到 8.21.5 再套 8.21.5.1 修補，離線環境要用 8.21.5.1 的 ISO。第二則是 NKP：昨天沒讀到的 Nutanix 公告 #0062 今天讀了，NKP 列在受影響、修正版還沒公布；#0061 修訂後仍寫 2.19.1 已修。第三、四則不急：JBoss EAP 是三張容器映像的重建，Palsys One 是底層 HCL AppScan on Cloud 的 IAST agent 更新。

### Turbonomic：IBM 安全公告（10 December 2026），NGINX 四個 CVE（CVSS 都是 8.1）影響 8.0.0 到 8.21.5，修正是 8.21.5.1 修補

→ [產品頁](../../products/turbonomic.md)

- 類別：安全公告
- 內容：
  - IBM 在 10 December 2026 發布安全公告「IBM Turbonomic is affected by NGINX vulnerabilities that could result in denial of service or arbitrary code execution」（node/7300048）。
  - 四個 CVE：CVE-2026-123633、CVE-2026-123634、CVE-2026-123007、CVE-2026-113425。公告列的 CVSS 都是 8.1（CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H），評分來源寫的是 F5。
  - 受影響版本：IBM Turbonomic On-Prem 8.0.0 到 8.21.5。
  - 修正：先升到 8.21.5（或 Concert Platform Optimize 3.0.4），再套 8.21.5.1 修補。
  - 連得到網路的環境：修改 CR 檔 `/opt/turbonomic/kubernetes/operator/deploy/crds/charts_v1alpha1_xl_cr.yaml`，把 nginx、ui、concert-gateway 三個映像的 tag 設成 8.21.5.1，再對這個檔案執行 `kubectl apply`（namespace 是 turbonomic）。
  - 離線環境：用 8.21.5.1 的 ISO 做離線更新，公告列了 8 個步驟，過程中照 `turboload.sh` 的輸出操作。
  - 緩解：限制能連到 Turbonomic 的網路來源。HTTP/2 相關的兩個（CVE-2026-123633 與 CVE-2026-123007）可以開 IBM Support case 請原廠協助關掉 HTTP/2。公告寫 CVE-2026-123634 與 CVE-2026-113425 在 Turbonomic 使用 NGINX 的方式下無法被利用。
  - Turbonomic 的版本沒有變，仍是 8.21.5（2026-11-12）。
- 對我們的影響：所有 On-Prem 8.x 的客戶都在範圍內，要主動通知。還沒升到 8.21.5 的要先升級，才能套 8.21.5.1。金融業與公部門多半是離線安裝，要先從 IBM 取得 8.21.5.1 的 ISO，再照公告的離線步驟做；排程前先在測試環境走一次。同一批 NGINX 漏洞先前已出現在 Nutanix 安全公告 #0066 與 Confluent 的通知裡，客戶問到時可以一起盤點。
- 來源：https://www.ibm.com/support/pages/node/7300048 （2026-12-10）。讀了公告全文；離線更新的 8 個步驟沒有逐步抄進來，今天沒有實際執行。公告的緩解段落把 CVE-2026-123007 寫成少一碼的編號，這裡依公告前面的 CVE 清單寫。

### NKP：Nutanix 安全公告 #0061 修訂到 Version 1.5（清單日期 Dec 11, 2026），NKP 2.17.x 到 2.19.x 受影響、2.19.1 已修；昨天沒讀到的 #0062 今天讀了，NKP 列在受影響、修正版待公布

→ [產品頁](../../products/nkp.md)

- 類別：安全公告
- 內容：
  - Nutanix 的安全公告清單今天有三筆的日期比昨天新：#0061（Critical，Dec 11, 2026）、#0063（Critical，Dec 11, 2026）、#0064（High，Dec 10, 2026）。三份都是舊編號的修訂，PDF 可以公開下載，今天都讀了。
  - #0061「Investigation and BreakFix Guidance for Brotli Decoder Out-of-Bounds Write Vulnerability」：CVE-2026-111497，CVSS 4.0 是 9.2（CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N）。Published October 30, 2026，Last Updated December 10, 2026，Version 1.5，下一次更新預定 December 17, 2026。公告寫沒有確認到實際攻擊。
  - #0061 的 NKP 那一列：受影響的是 2.17.x、2.18.x、2.19.x（2.16 已 EOM）；Workaround 寫 Not Applicable；修正寫「Fixed in NKP 2.19.1. Released on November 10, 2026.」。
  - #0062「TCP Ghost」（CVE-2026-98432，CVSS 3.1 是 9.8）：昨天只讀到清單標題，今天讀了 PDF。Published November 6, 2026，Last Updated December 9, 2026，Version 1.2。表格列出 NKP 2.19.x、2.18.x、2.17.x（2.16.1 已 EOM），寫「No Workaround Available」與「Fix Version and Release Date Pending」。
  - #0064（OpenJDK，公告稱 Java4Shell；CVE-2026-114938、CVE-2026-114939、CVE-2026-114940、CVE-2026-114941、CVE-2026-114942）：Last Updated December 10, 2026，Version 1.4，NKP 寫 Not Impacted。
  - #0063（CVE-2026-97631，公告稱 PXE Flaw）：對象是 AHV 與 NX 韌體，沒有列 NKP。
  - NKP 的版本：Nutanix Community 的產品更新頁最新仍是 2.19（2026-10-20），沒有看到 2.19.1 的發布公告。
- 對我們的影響：有 NKP 的客戶今天有兩件事。第一，#0062（TCP Ghost）確認 NKP 2.17.x 到 2.19.x 在受影響清單裡，目前沒有 workaround 也沒有修正版，只能先限制節點的網路暴露面，等 Nutanix 公布修正版。第二，#0061 的修正在 2.19.1，2.17.x 與 2.18.x 的客戶要規劃升級路徑。產品更新頁還沒有 2.19.1 的公告，升級前請客戶登入 Nutanix Support Portal 確認下載與升級說明。
- 來源：https://download.nutanix.com/alerts/Security_Advisory_0061.pdf （Last Updated 2026-12-10，清單日期 2026-12-11）；清單頁 https://portal.nutanix.com/page/security/security-advisories/list 。#0061、#0062、#0064 的 PDF 讀了全文；PDF 轉成文字後表格欄位有錯位，NKP 那一列的 workaround 與修正欄是依文字順序判讀的，#0062 的尤其要以原 PDF 為準。#0063 只讀了清單上的標題與受影響產品。

### JBoss EAP：三張容器映像 errata（2026-12-11），EAP 8.2、8.1、7.4 的映像重建，其中兩張寫明是為了帶進 openssl 的安全更新 RHSA-2026:111466

→ [產品頁](../../products/jboss-eap.md)

- 類別：修補
- 內容：
  - Red Hat 在 2026-12-11 發布三張容器映像的錯誤修正 errata：RHBA-2026:113765（EAP 8.2 for RHEL 9 的映像）、RHBA-2026:113764（EAP 8.1 for RHEL 9 的映像）、RHBA-2026:113763（EAP 7.4 ELS on RHEL 8 的映像）。
  - RHBA-2026:113765 與 RHBA-2026:113764 的說明寫：映像更新是為了帶進 RHSA-2026:111466（Important，RHEL 9 的 openssl 安全、錯誤修正與功能更新，2026-12-09 發布）。
  - RHBA-2026:113763 的說明沒有讀。
  - EAP 本身的版本沒有變，仍是 8.1 Update 9.1。
  - 文件站的版本選單上 8.2 仍標示 beta，但 errata 的產品名稱已經寫「EAP 8.2 for RHEL 9」的映像；8.2 有沒有正式 GA，今天無法確認。
- 對我們的影響：只影響用 Red Hat 官方 EAP 映像在 OpenShift 上跑應用程式的客戶：這次重建帶進基底 RHEL 9 的 openssl 安全更新，建議排程重建並重新部署應用程式映像。用 ZIP 或 RPM 安裝在 VM 上的客戶，EAP 本身不用動；openssl 屬於作業系統的更新，走客戶自己的 RHEL 修補流程。
- 來源：https://access.redhat.com/errata/RHBA-2026:113765 （2026-12-11）。讀的是 Red Hat errata 查詢介面回的清單與兩張的說明文字；RHSA-2026:111466 修了哪些 CVE 沒有打開看；RHBA-2026:113763 只讀了標題。

### Palsys One：底層的 HCL AppScan on Cloud「New on December 10, 2026」，IAST 四個語言的 agent 更新，PHP 支援 8.5.x、Node.js 可以走 proxy

→ [產品頁](../../products/palsys-one.md)

- 類別：新版本
- 內容：
  - HCL AppScan on Cloud 的 What's new 頁新增「New on December 10, 2026」，上一筆是「New on November 29, 2026」。內容都是 IAST agent 的更新。
  - IAST PHP agent（1.3.5）：在 Ubuntu 上支援 PHP 8.5.x。
  - IAST Node.js agent（1.15.11）：可以透過 proxy 連到 AppScan on Cloud，用 `HTTP_PROXY`、`HTTPS_PROXY`，或 `IAST_PROXY_HOST` 與 `IAST_PROXY_PORT` 設定。
  - IAST Java agent（1.23.6）：安全性更新。
  - IAST .NET agent（1.17.6）：安全性更新。
- 對我們的影響：Palsys One 的 IAST 走的是 AppScan on Cloud 的 agent。Node.js agent 可以走 proxy 這一點對金融業客戶有用：應用程式主機不能直接上網、只能經過 proxy 的環境，之前接不上，現在可以試。Java 與 .NET 的 agent 有安全性更新，已經裝了 agent 的客戶建議下次維護時換成新版。頁面沒有寫這兩個 agent 修了哪些漏洞。
- 來源：https://help.hcl-software.com/appscan/ASoC/appseccloud_whats_new_cm.html （2026-12-10）。讀了「New on December 10, 2026」這一段全文；各 agent 自己的 release notes 沒有打開。

#### 今日無更新

20 項，名單與各產品目前的版本見 [26 項產品現況](../../products/README.md)。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。沒有嘗試登入。

以下是個別來源或個別項目沒能確認，或有變動但不算產品更新，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- Turbonomic：離線更新的 8 個步驟沒有逐步記錄，今天沒有實際執行；公告的緩解段落有一個 CVE 編號少一碼，依公告前面的清單判讀。
- NKP：PDF 轉成文字後表格欄位有錯位，NKP 那一列的欄位對應有一部分不能確定；#0061 對 2.18.x 以下的修正版有沒有公布沒有讀到；沒有看到 NKP 2.19.1 的發布公告；#0063 的 PDF 沒有讀。
- JBoss EAP：RHBA-2026:113763 的說明沒有讀；RHSA-2026:111466 修了哪些 CVE 沒有打開看；errata 已出現「EAP 8.2 for RHEL 9」的映像，8.2 有沒有正式 GA 無法確認。
- Palsys One：Java 與 .NET agent 修了哪些漏洞，頁面沒有寫；各 agent 自己的 release notes 沒有打開。
- OpenShift：RHSB-2026-022 的頁面仍是 Updated December 10, 2026, 18:34，OpenShift 4 的 CVE-2026-133354 修補還沒有 errata；Red Hat Product Errata 的 OpenShift 篩選最上面仍是 RHBA-2026:113076，當成無更新。
- WebSphere Application Server：IBM 安全公告查詢最上面仍是 node/7298902（頁面寫 Modified 07 December 2026），查詢另外回了一筆很舊的公告 node/276109，不是新公告，當成無更新。
- WebSphere Liberty：IBM 安全公告查詢最上面仍是 node/7298902，當成無更新。
- MQ：IBM 安全公告查詢回的日期欄位是 2026-12-11，但 node/7284889 的頁面寫的是 14 September 2026，日期欄位是整批被改過的，不是新公告，當成無更新。
- Vault：HCSEC-2026-64 沒有新的更新；「暫時不要自動升級」的建議是否解除，仍沒有寫。
- CI/CD/OpenShift GitOps：文件站入口今天轉到 1.22 的文件（昨天是 1.21），errata 沒有新的，當成無更新。
- CI/CD/OpenShift Pipelines：文件站入口今天仍轉到 1.23 的文件，errata 沒有新的，當成無更新。
- Rancher / RKE2：文件站的安全公告頁表格仍是空的（連續九天），改用 rancher/rancher 的 GitHub Security Advisories 比對，沒有新公告。v2.16.0 的 release notes 網址今天沒有重新確認，是否已正式 GA 無法確認。
- NeuVector：舊的 SUSE 文件網址仍回 404，讀的是 https://open-docs.neuvector.com/releasenotes/5x ，最新仍是 5.7.0。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：無；無法確認的：無。
