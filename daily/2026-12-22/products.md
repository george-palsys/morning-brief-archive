# 產品動態｜2026-12-22

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

26 項產品今天都檢查過：有更新 4 項、無更新 20 項、無法確認 1 項、無公開來源 1 項。有更新的四項都是安全公告，沒有新的版本號。

#### 今日有更新

### OpenShift：TALM 的 CVE-2026-155150（CVSS 9.9）修正補到 4.21、4.20、4.19、4.18；另有六份 NFD Operator 的安全更新（CVE-2026-155240，CVSS 8.5）

→ [產品頁](../../products/openshift.md)

- 類別：安全公告
- 內容：
  - Red Hat Product Errata 在 2026-12-21 新增一批 OpenShift 的公告。5.0 到 4.19 各線的叢集版本沒有變，仍是 5.0.6、4.22.27、4.21.47、4.20.51、4.19.60。
  - Topology Aware Lifecycle Manager（TALM）四份，都是 CNF vRAN extras 的更新，等級 Important，修 CVE-2026-155150（CVSS 3.1 9.9）：RHSA-2026:120608（4.21）、RHSA-2026:120180（4.20）、RHSA-2026:120553（4.19）、RHSA-2026:120175（4.18）。4.20 與 4.18 的兩份另外列了 CVE-2026-133354（CVSS 3.1 9.9，OLMv0 的 role aggregation 讓只有單一 namespace 權限的使用者，透過 Operator 的自訂資源提升權限）。
  - 昨天晨報寫「4.18 到 5.0 各線的 TALM 修了沒有，沒有查到」。今天 4.18 到 4.21 有答案了。4.22、4.17、5.0 的 TALM 公告今天仍然沒有看到；Red Hat 的 CVE 資料把 OpenShift Container Platform 5 列為受影響。
  - Node Feature Discovery（NFD）Operator 六份，標題都是「NFD Operator hardening update for Red Hat OpenShift Container Platform」，等級 Important：RHSA-2026:120655、RHSA-2026:120654、RHSA-2026:120653、RHSA-2026:120652、RHSA-2026:120650、RHSA-2026:120647。只打開了 RHSA-2026:120655 與 RHSA-2026:120647 兩份，另外四份只看了標題；六份各對應哪一條版本線沒有整理。
  - 這兩份修的是 CVE-2026-155240（CVSS 3.1 8.5，CWE-269，Red Hat 的分數狀態是 draft）。NFD Operator 用 OLMv0 安裝時帶有 role aggregation：在某一個 namespace 有 admin 或 edit 權限的使用者，可以建立 NodeFeature 與 NodeFeatureRule；NFD master 會處理所有 namespace 送來的這兩種資源。
  - 後果：可以新增、覆寫、移除節點上 kubernetes.io 網域以外的 label 與 annotation，可以換掉 extended resources；有開 enableTaints 時還能加 taint。DaemonSet 會從條件不符的節點被移走，新的 Pod 排不上去。Red Hat 寫明讀不到 secret 與 Pod 的內容，所以是可用性的問題，不是資料外洩。
  - 修正後的行為（公告原文）：「By default, NFD trusts NodeFeature resources only in its own namespace. Creating or updating NodeFeatureRule resources outside the openshift-nfd namespace now requires additional permissions」。更新方式是照既有的訂閱（Subscription）更新 NFD Operator。緩解方法在知識庫文章 https://access.redhat.com/kb/7151460 ，今天沒有打開。
  - MicroShift 兩份（Important）：RHSA-2026:114144（4.19.59，修 CVE-2026-78667）與 RHSA-2026:116865（4.18.64，修 CVE-2026-111943 與 CVE-2026-78667）。CVE-2026-78667（CVSS 7.5）是 Go 的 net/http 收到特製的 HTTP Range 標頭時會被拖垮；CVE-2026-111943（CVSS 6.8）是 crypto/x509 在不受信任的中繼憑證上可能被中間人利用。
  - RHSA-2026:116564「OpenShift Container Platform 4.17.62 packages and security update」（Important）。公告列了 6 個 CVE，今天查證過的 4 個：CVE-2026-39821（Red Hat 的分數 8.2）、CVE-2026-33814（7.5）、CVE-2026-78669（7.5）、CVE-2026-78659（7.5）；另外 2 個沒有逐一查證，不列編號。
  - 同一天另有 11 份 RHBA（修正公告，不是安全公告），只看了標題：MicroShift 4.20 的 image mode 一份（RHBA-2026:120658）；latency tests extras 三份（RHBA-2026:120603、RHBA-2026:120602、RHBA-2026:120597）；5.0 的 NUMA 與 NRT scheduler extras 三份（RHBA-2026:120357、RHBA-2026:120346、RHBA-2026:120194）；dpdk-base extras 四份（RHBA-2026:119906、RHBA-2026:119905、RHBA-2026:119904、RHBA-2026:119903）。
- 對我們的影響：這一批都是 Operator 與 extras 的更新，不是叢集版本升級，要不要動看客戶有沒有裝。
  - 有在 ACM hub 上裝 TALM 的客戶（多半是電信或大量邊緣叢集）：4.18 到 4.21 現在都有修正的映像了，照既有的 Operator 訂閱更新。4.22、4.17、5.0 還沒有看到公告，不能對客戶說已經修好。
  - 有裝 NFD Operator 的客戶：先確認哪些人在一般 namespace 有 admin 或 edit 權限。多租戶的叢集風險比較高，因為一個租戶就能讓別人的 Pod 排不上節點。更新前的緩解方法要看知識庫文章 7151460，我今天沒有讀。
  - 查有沒有裝的指令：`oc get csv -A`，看清單裡有沒有 topology-aware-lifecycle-manager 與 nfd。Operator 的實際名稱以客戶環境為準，這一行沒有在實機上跑過。
  - MicroShift 4.19 與 4.18、OpenShift 4.17 的更新是 Go 標準函式庫的問題，照一般的更新排程處理。
  - 沒有實際安裝這些更新；NFD 的六份只讀了兩份；RHBA 只看了標題。
- 來源：Red Hat Product Errata（以產品 OpenShift Container Platform 篩選）https://access.redhat.com/errata-search/ ；https://access.redhat.com/errata/RHSA-2026:120608 、https://access.redhat.com/errata/RHSA-2026:120655 、https://access.redhat.com/security/cve/CVE-2026-155240 （公告日期都是 2026-12-21）
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-155150：Red Hat：Important，CVSS 3.1 9.9（分數狀態 verified，沒有標 draft）；NVD：查無這一筆（API 回 totalResults 0）；KEV：未列入（catalogVersion 2026.12.18）；EPSS：尚無分數（12/22 02:18 查）
  - CVE-2026-133354：Red Hat：Important，CVSS 3.1 9.9（分數狀態 verified，沒有標 draft）；NVD：Awaiting Analysis，CNA（secalert@redhat.com） 的 CVSS 3.1 9.9，CWE-266；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.00760，百分位 0.57096（分數日期 2026-12-21）（12/22 02:18 查）
  - CVE-2026-155240：Red Hat：Important，CVSS 3.1 8.5（分數狀態 draft）；NVD：Awaiting Analysis，CNA（secalert@redhat.com） 的 CVSS 3.1 8.5，CWE-269；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.00577，百分位 0.49115（分數日期 2026-12-21）（12/22 02:18 查）
  - CVE-2026-78667：Red Hat：Important，CVSS 3.1 7.5（分數狀態 verified，沒有標 draft）；NVD：Awaiting Analysis，CISA-ADP 的 CVSS 3.1 7.5，CWE-770；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.00663，百分位 0.53389（分數日期 2026-12-21）（12/22 02:18 查）
  - CVE-2026-111943：Red Hat：Important，CVSS 3.1 6.8（分數狀態 verified，沒有標 draft）；NVD：Awaiting Analysis，CISA-ADP 的 CVSS 3.1 6.8，CWE-299；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.00501，百分位 0.44477（分數日期 2026-12-21）（12/22 02:18 查）
  - CVE-2026-39821：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Modified，CISA-ADP 的 CVSS 3.1 9.6、NVD 上的另一個來源（0b0ca135） 的 CVSS 3.1 8.2，CWE-1289；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.01903，百分位 0.80863（分數日期 2026-12-21）（12/22 02:18 查）
  - CVE-2026-33814：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Modified，NVD 的 CVSS 3.1 7.5、CISA-ADP 的 CVSS 3.1 7.5、NVD 上的另一個來源（0b0ca135） 的 CVSS 3.1 7.5，CWE-835、CWE-606；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.02227，百分位 0.83711（分數日期 2026-12-21）（12/22 02:18 查）
  - CVE-2026-78669：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Awaiting Analysis，CISA-ADP 的 CVSS 3.1 7.5，CWE-405；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.00817，百分位 0.58953（分數日期 2026-12-21）（12/22 02:18 查）
  - CVE-2026-78659：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Awaiting Analysis，CISA-ADP 的 CVSS 3.1 7.5，CWE-405；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.00851，百分位 0.60051（分數日期 2026-12-21）（12/22 02:18 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。Red Hat 的 CVE 資料只查了 Red Hat 自己發布公告的 CVE，其餘寫「沒有查」。

### Instana：IBM 發布自架 Classic Edition 的安全公告（21 Dec 2026，High），5 個 CVE 的 CVSS 都是 8.1，修在 1.0.329

→ [產品頁](../../products/instana.md)

- 類別：安全公告
- 內容：
  - IBM 安全公告 node/7301829（21 Dec 2026，等級 High）：「IBM Observability with Instana for Self-Hosted Classic Edition is affected by multiple vulnerabilities」。
  - 5 個 CVE，公告寫的 CVSS 都是 8.1：CVE-2026-123633、CVE-2026-123007、CVE-2026-121810、CVE-2026-113425、CVE-2026-123634。
  - 受影響：Build 1.0.285 到 1.0.327。修正：Classic Edition 1.0.329（instana-console 329-1-1，R-329-1）。替代做法（Workarounds）：None。
  - 今天查 NVD 的結果：這 5 個的 CNA 都是 F5（f5sirt@f5.com）。其中 CVE-2026-123633 與 CVE-2026-123007 就是 12-20 晨報 Concert 那一份 NGINX HTTP/2 公告裡的兩個。
  - EPSS（被利用的機率估計，分數日期 2026-12-21）偏高：CVE-2026-123007 是 0.90650（百分位 0.99807），其餘四個在 0.14872 到 0.24259 之間。五個都沒有列入 CISA KEV。
  - 版本沒有變：SaaS 仍是 1.0.329，自架的 Standard Edition 仍是 1.16.1，Custom Edition 仍是 1.13.1。
- 對我們的影響：只和還在用自架 Classic Edition 的客戶有關。
  - Classic Edition 的客戶：確認 build 號。在 1.0.285 到 1.0.327 之間的要升到 1.0.329，公告寫明沒有替代做法。
  - CVE-2026-123007 的 EPSS 是 0.90650，表示模型估計短期內被利用的機率很高；沒有列入 KEV，表示 CISA 還沒有確認有人實際利用。排更新順序時可以把這一項往前放。
  - Standard Edition 與 Custom Edition 這一份公告沒有列；這兩個版本受不受同一批 CVE 影響，公告沒有寫，不能推論。
  - 沒有實際安裝 1.0.329。
- 來源：IBM Security Bulletin https://www.ibm.com/support/pages/node/7301829 （21 Dec 2026）
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-123633：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Modified，CNA（f5sirt@f5.com） 的 CVSS 4.0 9.2、CNA（f5sirt@f5.com） 的 CVSS 3.1 8.1，CWE-416；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.24259，百分位 0.97962（分數日期 2026-12-21）（12/22 02:18 查）
  - CVE-2026-123007：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Modified，CNA（f5sirt@f5.com） 的 CVSS 4.0 9.2、CNA（f5sirt@f5.com） 的 CVSS 3.1 8.1，CWE-191、CWE-787；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.90650，百分位 0.99807（分數日期 2026-12-21）（12/22 02:18 查）
  - CVE-2026-121810：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Modified，CNA（f5sirt@f5.com） 的 CVSS 4.0 9.2、CNA（f5sirt@f5.com） 的 CVSS 3.1 8.1，CWE-416；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.17334，百分位 0.97261（分數日期 2026-12-21）（12/22 02:18 查）
  - CVE-2026-113425：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Modified，CNA（f5sirt@f5.com） 的 CVSS 4.0 9.2、CNA（f5sirt@f5.com） 的 CVSS 3.1 8.1，CWE-416；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.14872，百分位 0.96872（分數日期 2026-12-21）（12/22 02:18 查）
  - CVE-2026-123634：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Modified，CNA（f5sirt@f5.com） 的 CVSS 4.0 9.2、CNA（f5sirt@f5.com） 的 CVSS 3.1 8.1，CWE-416；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.18333，百分位 0.97371（分數日期 2026-12-21）（12/22 02:18 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。Red Hat 的 CVE 資料只查了 Red Hat 自己發布公告的 CVE，其餘寫「沒有查」。

### Concert：IBM 再發兩份安全公告（21 Dec 2026），golang.org/x/net 的 7 個 CVE 與 Axios 的 11 個 CVE，修在 Protect 3.1.0.5

→ [產品頁](../../products/concert.md)

- 類別：安全公告
- 內容：
  - node/7301953（21 Dec 2026，IBM 標的等級 Medium）：golang.org/x/net 的 7 個 CVE。公告寫的分數最高的兩個：CVE-2026-39821（9.6）與 CVE-2026-33814（7.5）；其餘 5 個是 6.1 到 6.5，沒有逐一查證，不列編號。
  - node/7301954（21 Dec 2026，等級 Low）：Axios 的 11 個 CVE。讀到分數的 10 個裡最高的是 7.4 與 7.5；今天查證了 CVE-2026-42038（7.5）與 CVE-2026-42039（7.5），其餘沒有逐一查證，不列編號。
  - 兩份的受影響版本相同：1.0.0 到 3.1.0.4-patch01。
  - 修正版（兩份相同，照公告逐項列）：Platform（free-standing）3.0.4.1；Platform（bundled with Protect）3.0.4.1；Protect 3.1.0.5；Concert 2.4.0 for Sov Core 2.4.0-prerelease06。
  - 文件站的 What's new 最上面仍是 3.1.0.3，產品現況表的版本先不改。公告寫的 Protect 3.1.0.5 在文件站還沒有看到說明。
  - CVE-2026-39821 的分數有出入：IBM 公告寫 9.6（和 NVD 上 CISA-ADP 給的 9.6 相同），NVD 上另一個來源給 8.2，Red Hat 在 OpenShift 的公告寫 8.2。IBM 把整份公告標為 Medium。
- 對我們的影響：Concert 這四天連發四份安全公告（12-18 兩份、12-21 兩份），都是第三方元件。
  - 有裝 Concert 的客戶：確認版本，1.0.0 到 3.1.0.4-patch01 都在範圍內，等於目前所有已裝的版本。
  - 修正版分四種部署形態，先問清楚客戶裝的是哪一種（free-standing、bundled with Protect、Protect、Sov Core），再對應版本。
  - 12-18 那兩份公告的修正版和今天這兩份是不是同一版，我沒有比對。
  - 沒有實際安裝修正版。
- 來源：IBM Security Bulletin https://www.ibm.com/support/pages/node/7301953 與 https://www.ibm.com/support/pages/node/7301954 （都是 21 Dec 2026）
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-39821：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Modified，CISA-ADP 的 CVSS 3.1 9.6、NVD 上的另一個來源（0b0ca135） 的 CVSS 3.1 8.2，CWE-1289；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.01903，百分位 0.80863（分數日期 2026-12-21）（12/22 02:18 查）
  - CVE-2026-33814：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Modified，NVD 的 CVSS 3.1 7.5、CISA-ADP 的 CVSS 3.1 7.5、NVD 上的另一個來源（0b0ca135） 的 CVSS 3.1 7.5，CWE-835、CWE-606；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.02227，百分位 0.83711（分數日期 2026-12-21）（12/22 02:18 查）
  - CVE-2026-42038：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Analyzed，CNA（security-advisories@github.com） 的 CVSS 3.1 6.8、NVD 的 CVSS 3.1 7.5，CWE-918；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.00379，百分位 0.33729（分數日期 2026-12-21）（12/22 02:18 查）
  - CVE-2026-42039：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Modified，CNA（security-advisories@github.com） 的 CVSS 4.0 6.9、NVD 的 CVSS 3.1 7.5、NVD 上的另一個來源（0b0ca135） 的 CVSS 3.1 7.5，CWE-674、CWE-770；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.00876，百分位 0.60818（分數日期 2026-12-21）（12/22 02:18 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。Red Hat 的 CVE 資料只查了 Red Hat 自己發布公告的 CVE，其餘寫「沒有查」。

### GCM：IBM 安全公告寫明產品改名為 IBM Quantum Safe Cryptography Manager（QSCM），修正版是 2.1.0.0；第三方函式庫共 104 個 CVE，最高 9.8

→ [產品頁](../../products/gcm.md)

- 類別：安全公告
- 內容：
  - IBM 安全公告 node/7301833（2026-12-21，IBM 標的等級 Medium）：Guardium Cryptography Manager 用到的第三方函式庫有多個漏洞，公告列了 104 個 CVE 編號。
  - 受影響：2.0.0.0 到 2.0.3.0。修正（公告原文）：「Upgrade to IBM Quantum Safe Cryptography Manager 2.1.0.0」。
  - 公告寫明 Guardium Cryptography Manager 已經改名（rebrand）為 IBM Quantum Safe Cryptography Manager，縮寫 QSCM。2.1.0.0 從 Passport Advantage 取得，檔名 qscm-2.1.0.0.tgz。
  - 分數最高的 6 個（公告寫的分數，今天都查證過）：CVE-2026-76183（9.8）、CVE-2026-101356（9.1）、CVE-2026-103119（9.1）、CVE-2026-86350（9.1）、CVE-2026-78663（9.1）、CVE-2026-126533（8.8）。其餘 98 個沒有逐一查證，不列編號。
  - 文件站還沒有跟上：release notes 的網址仍轉到 quantum-safe-cm/2.0.0 的文件（頁面 Last Updated 2026-06-06），2.1.0 的文件頁今天沒有找到。所以 2.1.0.0 的新功能、升級步驟與系統需求，今天都沒有原廠文件可以讀。產品現況表的版本先維持 2.0.0。
- 對我們的影響：這一則有兩件事：一是要升版，二是產品名稱換了。
  - 名稱：之後 IBM 的公告、下載檔與文件會用 IBM Quantum Safe Cryptography Manager（QSCM）。文件站的產品代號本來就是 quantum-safe-cm。我們的安裝文件、POC 測試項目與簡報裡的「GCM」什麼時候改，要等文件站出 2.1.0 的頁面、確認正式名稱與縮寫後再動；晨報這裡先維持 GCM，另外註明新名稱。
  - 升版：有裝 GCM 2.0.0.0 到 2.0.3.0 的客戶與我們自己的 POC 環境都在範圍內。修正只有升到 2.1.0.0 一條路，公告沒有寫 2.0.x 的修補版。
  - 離線（air-gapped）環境：qscm-2.1.0.0.tgz 的內容、映像清單與離線安裝方式，要等拿到檔案與文件才能確認。2.0.x 的離線安裝文件不能直接套用到 2.1.0.0，這一點沒有驗證過。
  - 從 2.0.x 升到 2.1.0.0 是原地升級還是要重裝、資料怎麼搬，公告沒有寫，今天也沒有文件可查。
  - 沒有下載也沒有安裝 2.1.0.0。
- 來源：IBM Security Bulletin https://www.ibm.com/support/pages/node/7301833 （2026-12-21）
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-76183：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Awaiting Analysis，CISA-ADP 的 CVSS 3.1 9.8，CWE-289；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.01075，百分位 0.66770（分數日期 2026-12-21）（12/22 02:18 查）
  - CVE-2026-101356：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Awaiting Analysis，CISA-ADP 的 CVSS 3.1 9.1，CWE-362；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.00531，百分位 0.46433（分數日期 2026-12-21）（12/22 02:18 查）
  - CVE-2026-103119：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Awaiting Analysis，CISA-ADP 的 CVSS 3.1 9.1，CWE-127；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.00609，百分位 0.50753（分數日期 2026-12-21）（12/22 02:18 查）
  - CVE-2026-86350：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Awaiting Analysis，CISA-ADP 的 CVSS 3.1 9.1，CWE-444；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.01409，百分位 0.74136（分數日期 2026-12-21）（12/22 02:18 查）
  - CVE-2026-78663：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Awaiting Analysis，CISA-ADP 的 CVSS 3.1 9.1，CWE-675；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.00827，百分位 0.59288（分數日期 2026-12-21）（12/22 02:18 查）
  - CVE-2026-126533：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Awaiting Analysis，CNA（jordan@liggitt.net） 的 CVSS 3.1 8.8，CWE-918；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.00958，百分位 0.63301（分數日期 2026-12-21）（12/22 02:18 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。Red Hat 的 CVE 資料只查了 Red Hat 自己發布公告的 CVE，其餘寫「沒有查」。

#### 今日無更新

20 項，逐項列出。「原廠最近一次更新」是各來源中新版本或安全公告最新一筆的日期，「最後檢查」是 GeorgeAI 去看的日期。完整的表在 [26 項產品現況](../../products/README.md)。

- WebSphere Application Server 見產品頁：原廠最近一次更新 2026-12-15（公告），最後檢查 2026-12-22
- WebSphere Liberty 26.0.0.11：原廠最近一次更新 2026-12-15（公告），最後檢查 2026-12-22
- MQ 見產品頁：原廠最近一次更新 2026-12-08（公告），最後檢查 2026-12-22
- Turbonomic 8.21.5：原廠最近一次更新 2026-12-12（公告），最後檢查 2026-12-22
- Black Duck SCA 2026.11.0：原廠最近一次更新 2026-12-15（版本），最後檢查 2026-12-22
- Coverity 2026.9.1：原廠最近一次更新 2026-11-24（版本），最後檢查 2026-12-22
- Seeker 2026.5.1：原廠最近一次更新 2026-07-07（版本），最後檢查 2026-12-22
- NeuVector 5.7.0：原廠最近一次更新 2026-11-20（公告），最後檢查 2026-12-22
- AppScan 見產品頁：原廠最近一次更新 未讀到，最後檢查 2026-12-22
- JBoss EAP 8.1 Update 9.1：原廠最近一次更新 2026-12-21（公告），最後檢查 2026-12-22
- CI/CD 見產品頁：原廠最近一次更新 2026-12-17（版本，OpenShift Pipelines），最後檢查 2026-12-22
- QSE 2.4.0.0：原廠最近一次更新 2026-12-18（版本），最後檢查 2026-12-22
- Vault 2.2.2：原廠最近一次更新 2026-12-17（公告），最後檢查 2026-12-22
- Bob 見產品頁：原廠最近一次更新 2026-11-12（公告），最後檢查 2026-12-22
- 3scale 2.16.4：原廠最近一次更新 未讀到，最後檢查 2026-12-22
- JBCS httpd 2.4.62 SP9：原廠最近一次更新 2026-12-16（公告），最後檢查 2026-12-22
- Rancher / RKE2 見產品頁：原廠最近一次更新 2026-12-17（版本），最後檢查 2026-12-22
- NKP 2.19：原廠最近一次更新 2026-12-18（公告），最後檢查 2026-12-22
- Confluent Platform 8.4.1：原廠最近一次更新 2026-11-19（公告），最後檢查 2026-12-22
- Palsys One 見產品頁：原廠最近一次更新 2026-12-17（版本），最後檢查 2026-12-22

說明：

- AppScan、3scale 寫「未讀到」：這兩項的新版本與安全公告來源頁面上都沒有日期。
- NeuVector 的新版本來源只寫到月份（2026-11），這裡用的是安全公告 GHSA-3x2m-c67v-vw77 的日期。
- JBoss EAP 的 2026-12-21 是安全公告來源頁上最新的一筆（RHBA-2026:120616），那一筆是 RHBA（修正公告），不是 RHSA，所以今天列無更新；最新的版本來源日期是 2026-11-11。
- Coverity 用的是 2026.9.1 的日期；Polaris 頁面的日期是頁面日期，不是 Coverity 的正式版，不算。
- Instana、Concert、GCM、OpenShift 今天有更新，不在這一張清單裡；四項的「原廠最近一次更新」都是 2026-12-21（公告）。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)（原廠最近一次更新 2026-11-17，版本，srm-k8s v1.91.0；最後檢查 2026-12-22）：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。沒有嘗試登入。

以下是個別來源或個別項目沒能確認，或有變動但不算產品更新，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- OpenShift：4.22、4.17、5.0 的 TALM 公告沒有看到；NFD Operator 的六份 RHSA 只打開了兩份；知識庫文章 7151460 沒有打開；RHSA-2026:116564 的 6 個 CVE 只查證了 4 個；11 份 RHBA 只看了標題。
- GCM：公告寫的修正版 2.1.0.0（IBM Quantum Safe Cryptography Manager）在文件站沒有找到對應的文件頁；release notes 的網址仍轉到 2.0.0 的文件，頁面 Last Updated 仍是 2026-06-06。
- Concert：兩份公告共 18 個 CVE 只查證了 4 個；文件站的 What's new 最上面仍是 3.1.0.3。
- JBoss EAP：Red Hat Product Errata 上 2026-12-21 有三份 RHBA（RHBA-2026:120616、RHBA-2026:120615、RHBA-2026:120266），是修正公告、不是安全公告，只看了標題，當成無更新。
- CI/CD：12 個工具今天都沒有新版本或新公告。iThome 報導 GitLab 19.7 已在 12月17日發布，但 GitLab Releases 來源頁今天讀到的最新一筆仍是 19.6.4，產品頁不改，原因沒有查清楚。
- Vault：最新仍是 2.2.2，當成無更新。HashiCorp 的安全公告清單用一般方式讀回 429，改用瀏覽器開；最上面和昨天相同。
- Rancher / RKE2：RKE2 的 GitHub 發行頁最上面仍是候選版本（release candidate），不算產品更新。
- NeuVector：舊的 SUSE 文件網址仍回 404，讀的是 https://open-docs.neuvector.com/releasenotes/5x ，最新仍是 5.7.0。
- Confluent Platform：安全公告頁用一般方式讀回 403，改用瀏覽器開，清單最上面和昨天相同。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：沒有；無法確認的：JFrog Artifactory（Self-Managed 的發行說明要登入才看得到）。
