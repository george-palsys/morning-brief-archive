# 產品動態｜2026-12-20

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

上一份晨報是 2026-12-19，這一份是那之後的變化。26 項：有更新 2、無更新 22、無法確認 1、無公開來源 1。有更新的 2 項是 OpenShift、Concert，各寫一則，共 2 則。

第一則是 OpenShift 4.18.64、4.17.62、4.16.79 各多出來的一份 Critical 公告（2026-12-18）。版本號和昨天晨報寫的相同，公告是另一份，修的是 kernel 的 CVE-2026-99362（CVSS 9.4）、CVE-2026-139281（9.1）等。5.0 到 4.19 今天沒有新的修補版。同一則也寫了 Red Hat 為 Dirty Wrap 發的 RHSB-2026-024。

第二則是 IBM 在 18 Dec 2026 發布的兩份 IBM Concert Software 安全公告，NGINX HTTP/2 的兩個 CVE 與 Java4Shell，CVSS 都是 8.1，沒有替代做法。

JFrog Artifactory 仍然讀不到 Self-Managed 的版號，寫在最下面的各工具狀態裡。

### OpenShift：4.18.64、4.17.62、4.16.79 各多了一份 Critical 的公告（2026-12-18），修 kernel 的 CVE-2026-99362（9.4）、CVE-2026-139281（9.1）、CVE-2026-139120（9.8）；Red Hat 另為 Dirty Wrap 發了 RHSB-2026-024

→ [產品頁](../../products/openshift.md)

- 類別：安全公告
- 內容：
  - Red Hat Product Errata 在昨天晨報之後多了三份 OpenShift Container Platform 的安全公告，日期都是 2026-12-18，等級都是 Critical。這三條線昨天晨報寫過的是各自另一份 Important 的公告（RHSA-2026:115817、RHSA-2026:116567、RHSA-2026:115936），版本號相同，公告不同。
  - RHSA-2026:115812「OpenShift Container Platform 4.18.64 bug fix and security update」，Critical，Red Hat 的公告資料列 19 個 CVE。
  - RHSA-2026:116565「OpenShift Container Platform 4.17.62 bug fix and security update」，Critical，列 60 個 CVE。
  - RHSA-2026:115935「OpenShift Container Platform 4.16.79 bug fix and security update」，Critical，列 30 個 CVE。
  - 三份都有的、分數較高的 kernel 漏洞：CVE-2026-139120（blk-mq 的競爭條件，等級 Important，CVSS 9.8）、CVE-2026-99362（nfsd 的越界寫入，等級 Critical，CVSS 9.4）、CVE-2026-139281（IPv6 fragment 可以繞過防火牆規則，等級 Critical，CVSS 9.1）、CVE-2026-89972（8.8）、CVE-2026-90011（8.1）。這一組和昨天晨報寫的 4.14.81（RHSA-2026:113726）是同一批。
  - 個別版本另外列的：4.18.64 與 4.16.79 有 CVE-2026-47766（crun，8.4）；4.17.62 與 4.16.79 有 CVE-2026-94300（bind，8.1）；4.17.62 另有 CVE-2026-4892（dnsmasq，8.8）、CVE-2026-8458 與 CVE-2026-8286（curl，都是 8.1）。
  - 5.0、4.22、4.21、4.20、4.19 這五條線今天沒有新的修補版，最新仍是 5.0.6、4.22.27、4.21.47、4.20.51、4.19.60。
  - 2026-12-19 另有五份 RHBA（RHBA-2026:119033、RHBA-2026:119032、RHBA-2026:119031、RHBA-2026:119030、RHBA-2026:119026），標題是 4.12、4.22、5.0 的 dpdk-base 與 openperouter-operator extras update，不是安全公告，只看了標題。
  - Red Hat Security Bulletins 頁最上面多了一筆 RHSB-2026-024「kTLS Local Privilege Escalation - Linux Kernel (CVE-2026-145930)」，也就是 12-18 晨報寫過的 Dirty Wrap，等級 Important，狀態 Ongoing，清單上的日期是 December 16, 2026。
  - RHSB-2026-024 的摘要寫：Red Hat 正在加快修補；漏洞讓沒有特權的本機使用者改掉唯讀檔案在記憶體裡的內容，可以用來提升權限；不能從遠端觸發；磁碟上的檔案不變，重開機後恢復原狀。直接受影響的產品列了 Red Hat Enterprise Linux 10、9、8 與 Red Hat OpenShift Container Platform 5、4。公告特別點出多租戶與容器主機：沒有特權的工作負載有可能碰得到有問題的程式路徑。
- 對我們的影響：還在 4.16、4.17、4.18 的客戶今天要看這一則；已經在 5.0 到 4.19 的客戶今天沒有新的修補版要排。
  - 昨天才請 4.16、4.17、4.18 的客戶排 Important 那一份；今天同一個版本號多了一份 Critical。客戶升到 4.18.64、4.17.62、4.16.79 是不是就同時涵蓋兩份公告，我沒有逐一比對映像檔，客戶問到時要看兩份公告各自列的映像。
  - 節點有對外提供 NFS 服務、或是靠節點上的封包過濾做隔離的環境，優先排：CVE-2026-99362 在 nfsd，CVE-2026-139281 是 IPv6 fragment 繞過防火牆規則。
  - CVE-2026-139281 同時是 NKP 公告 #0069 的主題（昨天晨報寫過，NKP 的修正版還在等）。同一個客戶如果兩種平台都有，OpenShift 這邊已經可以修。
  - Dirty Wrap（CVE-2026-145930）：RHSB-2026-024 把 OpenShift 5 與 4 都列為直接受影響。修正的 kernel 出在哪一版 OpenShift，公告我讀到的部分沒有寫，今天的三份 RHSA 的 CVE 清單裡我也沒有核對有沒有它。客戶問到時請對方到公告頁按版本查，不要回答「已經修了」。
  - 離線環境的客戶要先把新版的映像同步進私有 registry 再升級。
  - 今天沒有實際安裝這些修補版。
- 來源：https://access.redhat.com/errata/RHSA-2026:116565 、https://access.redhat.com/errata/RHSA-2026:115812 、https://access.redhat.com/errata/RHSA-2026:115935 （都是 2026-12-18）；https://access.redhat.com/security/vulnerabilities/RHSB-2026-024 （清單上的日期 December 16, 2026）。讀了 Red Hat Product Errata 的清單、三份 RHSA 的公告資料（標題、等級、CVE 清單與分數），以及 RHSB-2026-024 的摘要與受影響產品兩段。各個 CVE 的 Red Hat 頁面沒有逐一打開；五份 RHBA 只看了標題；RHSB-2026-024 的緩解方法與修正版清單沒有讀。

### Concert：IBM 在 18 Dec 2026 發布兩份 IBM Concert Software 的安全公告，一份是 NGINX HTTP/2 的 CVE-2026-123633、CVE-2026-123007，一份是 Java4Shell 的 CVE-2026-114938，三個的 CVSS 都是 8.1

→ [產品頁](../../products/concert.md)

- 類別：安全公告
- 內容：
  - IBM 安全公告查詢「IBM Concert Software」今天最上面多了兩筆，都是 2026-12-18，等級 High：node/7301647 與 node/7301650。兩份公告頁的 Change History 都寫「18 Dec 2026: Initial Publication」。
  - node/7301647：標題是 IBM Concert Software 受 NGINX HTTP/2 模組的漏洞影響，可能造成阻斷服務或遠端執行程式碼。列 CVE-2026-123633（use-after-free）與 CVE-2026-123007（流量控制視窗超過上限造成 heap buffer overflow），兩個的 CVSS Base score 都是 8.1，評分來源是 F5。公告引用的說明寫：這是 data plane 的問題，沒有 control plane 的曝露；在 ASLR 關閉或被繞過時才可能執行程式碼。
  - node/7301650：標題是 IBM Concert Software 受一個安全漏洞影響，摘要寫的是 Java4Shell。列 CVE-2026-114938（Oracle Java SE 與 GraalVM 的 Compiler 元件），CVSS 3.1 Base Score 8.1。
  - 兩份公告的受影響版本相同：IBM Concert Software 1.0.0 - 3.1.0.4-patch01。
  - 兩份公告的修正版也相同，公告的表格是：Platform(free-standing) 3.0.4.1；Platform (bundled with Protect) 3.0.4.1；Protect 3.1.0.5；Concert 2.4.0 for Sov Core 2.4.0-prerelease06。
  - Workarounds and Mitigations 一欄兩份都寫 None。取得方式寫的是從 IBM Entitled Registry（ICR）的 Container software library 下載。
  - IBM 文件站的 Concert 3.1.x What's new 頁今天仍是 Last Updated 2026-11-10、最上面是 3.1.0.3，沒有 3.1.0.5 的說明。
- 對我們的影響：Concert 是我們代理的產品，有裝的客戶與我們自己的 POC 環境都在受影響的版本範圍內（1.0.0 到 3.1.0.4-patch01）。
  - 公告的修正版用的是 Platform、Protect 這種分法，和文件站的版本編號（最新 3.1.0.3）對不起來。客戶的環境要升到哪一個，我沒辦法從今天讀到的內容判斷，不要自己猜；先問 IBM 支援或等文件站更新。
  - 這兩組 CVE 這幾天在別的產品也出現過：NGINX 的兩個是 NKP 公告 #0066（昨天晨報）與 Confluent 的通知的主題；Java4Shell 是 NKP 公告 #0064 的主題（NKP 不受影響）。客戶的弱點掃描報表上會看到同一組編號掛在好幾個產品上。
  - 沒有替代做法，只能升級。離線環境的客戶要先從 ICR 把新版映像搬進私有 registry；我們替客戶準備離線安裝包時要用新的版本。
  - NGINX 那兩個，F5 的說明寫要在 ASLR 關閉或被繞過時才可能執行程式碼，一般情況是讓 worker 當掉。對客戶說明風險時可以引用這一句，但分數仍是 8.1。
  - 今天沒有實際升級，也沒有確認新版映像已經在 ICR 上。
- 來源：https://www.ibm.com/support/pages/node/7301647 （18 December 2026）；https://www.ibm.com/support/pages/node/7301650 （18 December 2026）。讀了兩份公告的標題、CVE 說明、受影響版本、修正版、Workarounds 與 Change History；IBM 文件站的 What's new 頁只看了最上面的版本與日期；F5 與 Oracle 的原始公告沒有打開。

#### 今日無更新

22 項，名單與各產品目前的版本見 [26 項產品現況](../../products/README.md)。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。沒有嘗試登入。

以下是個別來源或個別項目沒能確認，或有變動但不算產品更新，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- OpenShift：同一版本號的 Critical 與 Important 兩份公告涵蓋的映像沒有逐一比對；Dirty Wrap 修在哪一版 OpenShift 沒有讀到；各個 CVE 的 Red Hat 頁面沒有逐一打開；五份 RHBA 只看了標題。
- Concert：公告的修正版編號（Platform、Protect）和文件站的版本（最新 3.1.0.3）怎麼對應沒有查到；沒有確認新版映像已經在 ICR 上；沒有實際升級。
- Coverity：Polaris 的 release notes 頁面日期仍是 12/18/2026，和昨天相同；地端的 Coverity 仍是 2026.9.1，當成無更新。
- Vault：最新仍是 2.2.2，當成無更新。HashiCorp 的安全公告清單用一般方式讀回 429，改用瀏覽器開；最上面仍是 HCSEC-2026-64（Updated December 17, 2026），和昨天相同。
- CI/CD：12 個工具今天都沒有新版本或新公告。
- Rancher / RKE2：RKE2 的 GitHub 發行頁出現 v1.38.0-rc1+rke2r1（2026-12-18），是候選版本（release candidate），不算產品更新；Rancher 與 RKE2 文件各頁的版本清單和昨天相同，當成無更新。
- NeuVector：舊的 SUSE 文件網址仍回 404，讀的是 https://open-docs.neuvector.com/releasenotes/5x ，最新仍是 5.7.0。
- Confluent Platform：安全公告頁用一般方式讀回 403，改用瀏覽器開，清單最上面和昨天相同。
- NKP：Nutanix 的安全公告清單和昨天相同，最上面五份的日期仍是 Dec 18, 2026。
- GCM：release notes 的網址轉到 2.0.0 的文件，頁面 Last Updated 仍是 2026-06-06。
- WebSphere Application Server、WebSphere Liberty、MQ 等 IBM 產品：IBM 安全公告的 10 個查詢裡，只有「IBM Concert Software」有新的，其餘 9 個的結果都和昨天相同。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：沒有；無法確認的：JFrog Artifactory（Self-Managed 的發行說明要登入才看得到）。
