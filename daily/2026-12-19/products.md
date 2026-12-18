# 產品動態｜2026-12-19

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

上一份晨報是 2026-12-18，這一份是那之後的變化。26 項：有更新 4、無更新 20、無法確認 1、無公開來源 1。有更新的 4 項是 OpenShift、Instana、QSE、NKP，各寫一則，共 4 則。

第一則是 OpenShift 四條較舊版本線的安全更新（4.17.62、4.16.79、4.14.81、4.18.64），都修了 CVE-2026-140094：有建立 template 權限的一般使用者可以變成叢集管理員，CVSS 9.9。5.0 到 4.19 今天沒有新的修補版。

第二則是自架的 Instana Standard Edition 1.16.1。第三則是 Quantum Safe Explorer 2.4.0.0，新增介面掃描與 Go 的支援。第四則是 Nutanix 更新 NKP 的兩份安全公告，NGINX 那一份確認沒有替代做法，修正版要等到 2027 年。

CVE-2026-139281 同時出現在第一則（OpenShift 4.14.81 已修）與第四則（NKP 仍在等修正版）。JFrog Artifactory 仍然讀不到 Self-Managed 的版號，寫在最下面的各工具狀態裡。

### OpenShift：Red Hat 發布 4.17.62、4.16.79（2026-12-18）與 4.14.81（RHSA-2026:113726，Critical）、4.18.64（2026-12-17）的安全更新；四條線都修 CVE-2026-140094（9.9，有建立 template 權限的使用者可以變成叢集管理員）

→ [產品頁](../../products/openshift.md)

- 類別：安全公告
- 內容：
  - Red Hat Product Errata 在昨天晨報之後多了下面這些 OpenShift Container Platform 的公告。2026-12-18 的是 4.17 與 4.16 兩條線；2026-12-17 較晚出現的是 4.14 與 4.18 兩條線的主要公告（昨天晨報只寫到這兩條線的 security and extras）。
  - RHSA-2026:116567「OpenShift Container Platform 4.17.62 bug fix and security update」，2026-12-18，等級 Important，列 24 個 CVE，包括 CVE-2026-140094、CVE-2026-133354、CVE-2026-19706、CVE-2026-39821、CVE-2026-33814。
  - RHSA-2026:116568「4.17.62 security and extras update」，2026-12-18，等級 Important，列 CVE-2026-78659、CVE-2025-47907、CVE-2026-33814。
  - RHSA-2026:115936「4.16.79 bug fix and security update」，2026-12-18，等級 Important，列 19 個 CVE，包括 CVE-2026-140094、CVE-2026-133354、CVE-2026-19706、CVE-2026-39821、CVE-2026-33814。
  - RHSA-2026:115937「4.16.79 security and extras update」，2026-12-18，等級 Important，列 CVE-2025-47907、CVE-2026-33814。
  - RHSA-2026:113726「4.14.81 bug fix and security update」，2026-12-17，等級 Critical，列 16 個 CVE。Red Hat 的公告資料裡分數較高的是：CVE-2026-139120（kernel 的 blk-mq 競爭條件，等級 Important，CVSS 9.8）、CVE-2026-99362（kernel 的 nfsd，等級 Critical，CVSS 9.4）、CVE-2026-139281（IPv6 fragment 可以繞過防火牆規則，等級 Critical，CVSS 9.1）、CVE-2026-89972（8.8）、CVE-2026-47766（crun，8.4）、CVE-2026-90011（8.1）。
  - RHSA-2026:113727「4.14.81 bug fix and security update」，2026-12-17，等級 Important，包括 CVE-2026-133354（9.9）、CVE-2026-140094（9.9）、CVE-2026-19706（8.3）、CVE-2026-39821（8.2）。昨天晨報寫這一份沒有打開，今天讀了。另有 RHSA-2026:113725（4.14.81 的套件），列 CVE-2026-33814、CVE-2026-35469。
  - RHSA-2026:115817「4.18.64 bug fix and security update」，2026-12-17，等級 Important，列 17 個 CVE，包括 CVE-2026-133354、CVE-2026-140094。另有 RHSA-2026:115811（4.18.64 的套件），列 CVE-2026-33814、CVE-2026-78667。
  - CVE-2026-140094 是今天新查的，Red Hat 的 CVE 頁面寫：問題在 openshift-apiserver 處理 TemplateInstance 的方式，使用者可以在 spec.requester.groups 填入不屬於自己的群組（例如 system:cluster-admins），結果取得叢集管理員權限。條件是已登入、而且有建立 template 的權限，頁面寫預設的 self-provisioner 角色就有這個權限。等級 Important，CVSS 9.9，公開日 2026-11-30。頁面列了一篇緩解方法的知識庫文章 https://access.redhat.com/kb/7150651 ，那一篇沒有打開。
  - 5.0、4.22、4.21、4.20、4.19 這五條線今天沒有新的修補版，最新仍是 5.0.6、4.22.27、4.21.47、4.20.51、4.19.60。
  - 同一段時間另有兩份電信用途 O-Cloud Manager 的 extras 公告：RHSA-2026:118210（4.22）與 RHSA-2026:118192（5.0），等級 Important，都列 CVE-2026-155066，分數沒有讀到。
  - 生命週期：清單上有兩份通知，只看了標題，沒有打開：RHBA-2026:118214「4.19 notice end of Maintenance support」與 RHBA-2026:118213「4.18 two month notice end of Extended Update Support Term 1」。
  - Red Hat Security Bulletins 頁最上面多了一筆 RHSB-2026-023「Multiple vulnerabilities, December 2026 release - PHP」，等級 Important，狀態 Ongoing，日期 December 16, 2026。PHP 這一批漏洞昨天的晨報 CVE 段寫過；這一份公告的內文沒有讀。
- 對我們的影響：還在 4.14、4.16、4.17、4.18 的客戶今天要看這一則；已經在 5.0 到 4.19 的客戶今天沒有新的修補版要排。
  - CVE-2026-140094 值得單獨對客戶說明：不需要特殊權限，預設就能自己開專案的一般使用者就符合條件。多租戶、開放開發人員自己建專案的叢集風險最高。來不及升級的客戶，可以先看 Red Hat 那篇緩解方法的文章（我沒有讀內容）。
  - 這個 CVE 在 5.0 到 4.19 各條線修了沒有、修在哪一版，我沒有查。5.0 到 4.19 的客戶問到時，要到 Red Hat 的 CVE 頁面看各版本的狀態，不要直接回答「新版不受影響」。
  - 4.14 的客戶：4.14.81 的主要公告是 Critical，裡面有 kernel 的 CVE-2026-99362 與 CVE-2026-139281。節點有對外提供 NFS 服務、或是靠節點上的封包過濾做隔離的環境，優先排。
  - 4.19 與 4.18 各有一份生命週期通知。確切的日期我沒有讀，還在這兩條線的客戶，下次談維護合約或升級規劃時要先到 Red Hat 的生命週期頁查清楚。
  - 離線環境的客戶要先把新版的映像同步進私有 registry 再升級。
  - 今天沒有實際安裝這些修補版，各份公告涵蓋哪些映像檔也沒有逐一比對。
- 來源：https://access.redhat.com/errata/RHSA-2026:116567 （2026-12-18）；https://access.redhat.com/errata/RHSA-2026:116568 、https://access.redhat.com/errata/RHSA-2026:115936 、https://access.redhat.com/errata/RHSA-2026:115937 （都是 2026-12-18）；https://access.redhat.com/errata/RHSA-2026:113726 、https://access.redhat.com/errata/RHSA-2026:113727 、https://access.redhat.com/errata/RHSA-2026:115817 （都是 2026-12-17）；https://access.redhat.com/security/cve/CVE-2026-140094 。讀了 Red Hat Product Errata 的清單、上面各份 RHSA 的標題、等級與 CVE 清單，以及 CVE-2026-140094 的 Red Hat CVE 頁面。其餘 CVE 的頁面沒有逐一查；各份 RHBA、兩份生命週期通知、RHSB-2026-023 與緩解方法的知識庫文章都沒有打開。

### Instana：自架的 Standard Edition 出到 1.16.1（17 December 2026，修補多個 CVE）；發行說明總表同時列出 Custom Edition 1.13.1 與 Classic Edition 329-1

→ [產品頁](../../products/instana.md)

- 類別：新版本
- 內容：
  - Instana 的發行說明總表（頁面 Last Updated 2026-12-18）現在列的是：SaaS 1.0.329、Self-Hosted Standard Edition 1.16.1、Custom Edition 1.13.1、Classic Edition（Docker）329-1。我們先前記下的是 Standard Edition 1.15.1、Custom Edition 1.12.1、Classic 329。
  - Standard Edition 1.16.1：日期 17 December 2026。頁面寫只能從 1.13.0 以後的版本升級，內容只有一句「This maintenance release includes fixes for multiple security vulnerabilities (CVEs).」，沒有列出是哪些 CVE。
  - Standard Edition 1.16.0：頁面寫的日期是 26 November 2026，但我們先前的比對紀錄裡沒有它，是哪一天出現在頁面上的無法判斷。內容比 1.16.1 多，下面幾點都是 1.16.0 的。
  - 離線安裝：stanctl 的 versions 與 air-gapped 打包指令可以在 Windows 與 macOS 上執行；打包支援平行下載、中斷後續傳與進度顯示；離線套件裡多了 concert-gateway 的映像；建立或遷移叢集時會匯入並固定（pin）離線的映像；多節點環境在 `stanctl up` 之後會刪掉舊的映像。
  - 儲存：raw spans、synthetics、synthetics keystore、EUM source maps、butler keystore 改放到 S3 相容的物件儲存，升級時自動搬移；預設的物件儲存是 SeaweedFS。
  - 其他：新增 `stanctl migrate --cluster-cidr`；調整了各資料庫的資源配置；也含 CVE 修補。
  - What's new 頁的 Last Updated 也變成 2026-12-18，但最上面仍是 Release 1.0.329（SaaS，2 November 2026），沒有新的 SaaS 版本。Security and compliance 與 Deprecated 兩頁的日期沒有變。IBM 安全公告查詢最上面仍是 node/7299558。
- 對我們的影響：我們替客戶裝的自架 Instana 多半是 Standard Edition，而且常常是離線環境，這一則直接有關。
  - 已經在 1.16.0 的客戶：1.16.1 只有 CVE 修補，可以排進例行更新。修了哪些 CVE 頁面沒有寫，客戶要清單時得等 IBM 的安全公告，今天查到的最新一筆還是 12 月 8 日的那一份。
  - 還在 1.13 到 1.15 的客戶：升到 1.16 線會把 raw spans 等資料自動搬到物件儲存（預設 SeaweedFS）。升級前要先確認磁碟空間、搬移要多久、能不能回復，這些頁面我讀到的部分沒有寫，POC 環境先試一次再排正式環境。
  - 比 1.13.0 舊的客戶不能直接升到 1.16.1，要先升到中間的版本。
  - 離線打包可以在 Windows 或 macOS 的筆電上做，對我們到客戶端之前先準備安裝包有幫助；實際可不可行，今天沒有試過。
  - Custom Edition 1.13.1 與 Classic Edition 329-1 的日期與內容沒有讀。今天沒有實際安裝或升級任何版本。
- 來源：https://www.ibm.com/docs/en/instana-observability/standard/1.0.329?topic=releases-standard-edition-release-notes （1.16.1：17 December 2026；1.16.0：26 November 2026；頁面 Last Updated 2026-12-17）；https://www.ibm.com/docs/en/instana-observability/saas?topic=release-notes （頁面 Last Updated 2026-12-18）。讀了發行說明總表的版本欄，以及 Standard Edition 發行說明裡 1.16.1 與 1.16.0 兩段；Custom Edition 與 Classic Edition 的發行說明沒有打開。

### QSE：IBM Quantum Safe Explorer 2.4.0.0（18 December 2026）新增 Interface discovery 掃描、支援分析 Go 的密碼學用法、可以自訂掃描排除項目

→ [產品頁](../../products/qse.md)

- 類別：新版本
- 內容：
  - IBM 文件站的 What's new 頁（Last Updated 2026-12-18）最上面多了「IBM Quantum Safe Explorer 2.4.0.0」，Release date: 18 December 2026。頁面上它的下一筆是 2.3.3.1（23 October 2026）。
  - Interface discovery 掃描：找出應用程式的介面、用的通訊協定、傳輸層的安全設定與密碼學資訊。可以從 VS Code、Bob IDE 或命令列執行。
  - 結果的呈現：多了 INTERFACE DISCOVERY 分頁，有總覽、Table 與 Map 兩種檢視，並附遷移的指引。
  - 掃描範圍：靜態分析從程式碼延伸到設定檔與 IaC（基礎架構即程式碼）；可以選擇用 IBM Bob 以 AI 協助擷取，也可以寫自訂的 Bob skill。
  - 輸出：介面掃描的 CBOM 對齊 CycloneDX CBOM 2.0，檔名是 interfaces_discovery_cbom.json，放在 qs-explorer-results 資料夾。
  - 新增 Go 語言的密碼學分析。
  - 新增預設的掃描排除項目，也可以自訂。
  - Release notes 頁的 Last Updated 仍是 2026-10-26，沒有跟著更新；IBM 安全公告查詢最上面仍是 node/7300655。
- 對我們的影響：QSE 是我們代理的產品，POC 最常被問的就是「除了程式碼裡的加密函式，連線用的 TLS 設定看不看得到」。這一版把範圍延伸到介面與設定檔，可以直接回應這一題。
  - POC 測試項目可以考慮加一項 Interface discovery；先在我們自己的環境跑過、看過 Map 檢視實際長什麼樣子再放進去。
  - 客戶有 Go 寫的服務的（容器平台周邊很常見），以前只能說不支援，現在可以掃。支援到哪些 Go 版本與哪些套件，頁面我讀到的部分沒有寫。
  - 用 Bob 做 AI 協助擷取是選用的。離線環境的客戶能不能用，取決於 Bob 的模型放在哪裡，頁面沒有寫離線的做法，不要直接對客戶說可以。
  - CBOM 對齊 CycloneDX CBOM 2.0：客戶如果要把結果匯進 GCM 或其他工具，匯入端支不支援這個格式版本要另外確認，今天沒有查。
  - 離線安裝包、升級步驟與系統需求今天沒有讀；今天沒有實際安裝 2.4.0.0。
- 來源：https://www.ibm.com/docs/en/quantum-safe/quantum-safe-explorer/2.x?topic=release-notes （入口；讀的是同一份文件的 What's new 頁，Release date: 18 December 2026，頁面 Last Updated 2026-12-18）。讀了 What's new 頁 2.4.0.0 一段；Release notes 頁只看了日期（Last Updated 2026-10-26）；安裝與升級文件沒有讀。

### NKP：Nutanix 更新 NGINX 漏洞公告 #0066（Version 1.2），寫明 NKP 2.17.x、2.18.x、2.19.x 受影響、沒有替代做法，修正版預計 2027 年 1 月底與 2 月底才出；#0069 仍在等修正版

→ [產品頁](../../products/nkp.md)

- 類別：安全公告
- 內容：
  - Nutanix 的安全公告清單今天最上面有五份的日期變成 Dec 18, 2026：#0064（High）、#0061（Critical）、#0065（High）、#0066（Critical）、#0069（Critical）。我下載了 #0061、#0064、#0066、#0069 四份 PDF，和 2026-12-14 存下來的版本比對；#0065 沒有讀。
  - #0066（NGINX 的 HTTP/2 漏洞，CVE-2026-123007 與 CVE-2026-123633）：Version 1.2，Last Updated December 17, 2026，下一次更新預定 January 7, 2027。這一版的修訂說明是「Added NKP fixed version and estimated release date」。
  - #0066 寫受影響的是 NKP 2.17.x、2.18.x、2.19.x（2.16.x 另有附註），替代做法一欄是 No Workaround Available。
  - #0066 的修正版：NKP 2.20.x，預計 2027 年 2 月底發布；NKP 2.19.x，預計 2027 年 1 月底發布。這兩行是我從 PDF 轉出的文字讀的，欄位是照文字的排列順序對起來的，請以 PDF 原件為準。2.17.x 與 2.18.x 的修正版我沒有讀到。
  - #0069（CVE-2026-139281，公告稱 ConntrackFrag6）：Version 1.2，Last Update December 17, 2026。列的是 NKP 2.18 與 NKP 2.19（NKP 2.16.x 另有附註），替代做法一欄寫 Under investigation / Block IPv6，修正版與發布日期是 Pending。
  - #0061（Brotli）：Version 1.6，December 17, 2026，這一版的說明是「No update at this time」。
  - #0064（OpenJDK 的 Java4Shell，CVE-2026-114938 到 CVE-2026-114942）：Version 1.5，Last Updated December 18, 2026，NKP 列為 Not Impacted。
  - NKP 的產品更新頁最新仍是 NKP 2.19，沒有新版本。
- 對我們的影響：有 NKP 的客戶今天要知道一件事：#0066 這個 Critical 的 NGINX 漏洞，原廠確認沒有替代做法，而且修正版最快也要等到 2027 年 1 月底。
  - 這一段空窗期客戶會問「那現在怎麼辦」。公告我讀到的部分沒有給緩解步驟，我們不要自己發明做法；可以做的是請客戶盤點哪些 NGINX 入口對外開放，其餘照 Nutanix 支援的建議。
  - CVE-2026-139281 同一天也出現在 OpenShift 4.14.81 的公告裡（見第一則），Red Hat 已經有修正版；NKP 這邊還是 Pending，暫時的做法是擋 IPv6。客戶的叢集如果沒有用 IPv6，影響相對小，但要客戶自己確認。
  - #0064 的 Java4Shell 對 NKP 沒有影響，客戶問到可以直接引用公告。
  - 2.17.x、2.18.x 的修正版以及 2.16.x 的附註內容我沒有讀清楚，客戶在這幾個版本的，要打開 PDF 原件確認。
  - 今天沒有實際驗證任何替代做法。
- 來源：https://portal.nutanix.com/page/security/security-advisories/list （清單，五份的日期是 Dec 18, 2026）；https://download.nutanix.com/alerts/Security_Advisory_0066.pdf （Version 1.2，December 17, 2026）；https://download.nutanix.com/alerts/Security_Advisory_0069.pdf （Version 1.2，December 17, 2026）；https://download.nutanix.com/alerts/Security_Advisory_0061.pdf （Version 1.6，December 17, 2026）；https://download.nutanix.com/alerts/Security_Advisory_0064.pdf （Version 1.5，December 18, 2026）。讀了清單與四份 PDF 轉出的文字裡和 NKP 有關的部分；#0065 沒有讀；PDF 的表格是轉成文字後讀的，欄位對應可能有誤。

#### 今日無更新

20 項，名單與各產品目前的版本見 [26 項產品現況](../../products/README.md)。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。沒有嘗試登入。

以下是個別來源或個別項目沒能確認，或有變動但不算產品更新，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- OpenShift：CVE-2026-140094 在 5.0 到 4.19 各條線的修補狀態沒有查；緩解方法的知識庫文章、兩份生命週期通知、RHSB-2026-023 與各份 RHBA 沒有打開；其餘 CVE 的頁面沒有逐一查。
- Instana：1.16.1 修了哪些 CVE 頁面沒有列；1.16.0 是哪一天出現在頁面上的無法判斷；Custom Edition 1.13.1 與 Classic Edition 329-1 的日期與內容沒有讀。
- QSE：Release notes 頁沒有跟著更新（Last Updated 2026-10-26）；支援的 Go 版本、離線安裝包與升級步驟沒有讀；沒有實際安裝。
- NKP：#0065 沒有讀；#0066 的修正版欄位是照 PDF 轉出文字的順序對起來的，2.17.x 與 2.18.x 的修正版沒有讀到；2.16.x 的附註內容沒有讀清楚。
- Coverity：Polaris 的 release notes 頁面日期由 12/14/2026 變成 12/18/2026，最上面仍是 December 2026 這一段。今天讀到這一段的內容有：Black Duck 的 Claude Code 外掛、SAST 工具版本變動時的 New version 標示、BDSA 的連結改成在 Polaris 內開啟、支援 Rapid Scan Static (Sigma) 2026.11.1。哪幾項是這次才加的，沒有前一版可以比對，無法判斷。Polaris 是雲端服務，地端的 Coverity 仍是 2026.9.1，當成無更新。
- Vault：最新仍是 2.2.2，當成無更新。HashiCorp 的安全公告清單用一般方式讀回 429，改用瀏覽器開；最上面仍是 HCSEC-2026-64，標題的更新日期由 December 15, 2026 變成 December 17, 2026。這一份講的是 HashiCorp 的 CI 系統，不限單一產品，更新的內容今天沒有讀。
- CI/CD：12 個工具今天都沒有新版本或新公告。OpenShift Pipelines 的 Red Hat Product Errata 最上面仍是 RHSA-2026:118008；OpenShift GitOps 的清單和昨天相同。
- CI/CD/Nexus Repository：發行說明頁的長度和昨天略有不同，版本清單相同，最新仍是 3.99.2，當成無更新。
- Rancher / RKE2：Rancher 與 RKE2 的各頁和昨天比只有頁面長度的些微差異，版本清單與安全公告表格相同，當成無更新。
- WebSphere Application Server：發行頁的長度和昨天略有不同，最新仍是 9.0.5.29 與 8.5.5.31，當成無更新。
- NeuVector：舊的 SUSE 文件網址仍回 404，讀的是 https://open-docs.neuvector.com/releasenotes/5x ，最新仍是 5.7.0。
- Confluent Platform：安全公告頁用一般方式讀回 403，改用瀏覽器開，清單最上面和昨天相同。
- GCM：release notes 的網址轉到 2.0.0 的文件，頁面 Last Updated 仍是 2026-06-06。
- WebSphere Application Server、WebSphere Liberty、MQ 等 IBM 產品：IBM 安全公告的 10 個查詢結果都和昨天相同。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：沒有；無法確認的：JFrog Artifactory（Self-Managed 的發行說明要登入才看得到）。
