# CVE 重大新聞｜2026-12-05

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 4 則，第一則落在我們的產品線上（OpenShift 的節點作業系統）。四則依序是 Linux kernel 存在 21 年的防火牆繞過漏洞（Red Hat 評 9.1）、被 CISA 列入已遭利用清單的 Acronis Backup 外掛漏洞、IBM AIX 與 VIOS 的兩個 9.8 分漏洞、OpenVPN 2.7.10 修的三個漏洞。

CISA KEV 今天有新增 1 筆（catalogVersion 2026.12.03，共 1811 筆，昨天是 1810 筆）：CVE-2026-87887，就是下面第二則。

預告兩件，和前兩天相同：Node.js 預定在 2026-12-09 當天或稍後發布安全更新（https://seclists.org/oss-sec/2026/q4/973 ）；Samba 預告 2026-12-10 發布安全更新（https://seclists.org/oss-sec/2026/q4/972 ）。這兩個連結今天沒有重新打開。

### 【與我們的產品線相關】CVE-2026-139281：Linux kernel 的 Netfilter 連線追蹤處理 IPv6 分片有誤，不需登入就能繞過防火牆規則，Red Hat 評 Critical、9.1，OpenShift 4 的 RHCOS 列為受影響

- 發生什麼事：Linux kernel 的 Netfilter 連線追蹤（nf_conntrack）在重組 IPv6 分片封包時，把「Fragment header 前一個 Next Header 欄位的位置」存進一個只有 8 位元的變數。攻擊者送出延伸標頭鏈很長的 IPv6 分片，讓這個位置超過 255，數值就會繞回去，重組時改寫到錯的位元組，conntrack 於是把封包當成另一種傳輸層連線來記錄。結果是有狀態防火牆的規則可以被繞過，原本被擋在內部的服務可能收到不該進來的流量。iThome 2026-12-04 的報導寫，這個錯誤從 2006 年的 2.6.15 版就存在，約 21 年。
- 受影響版本：Red Hat 的 CVE 資料列為受影響（Affected）的有 Red Hat Enterprise Linux 7、8（kernel-rt）、9、10、Red Hat Enterprise Linux for NVIDIA 26，以及 Red Hat OpenShift Container Platform 4 的 RHCOS（套件名稱 openshift/ose-rhel-coreos-8）。iThome 另寫 Debian 12 與 13 受影響。
- 嚴重度：Red Hat 評 Critical，CVSS 3.1 為 9.1（AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N），公開日期 2026-11-30。iThome 寫 Canonical 評 6.9，兩家的分數差很多；Debian 沒有給分數。
- 是否已有修補：部分有。Red Hat 已發的 errata：RHSA-2026:107608（Red Hat Enterprise Linux 8，2026-12-03）、RHSA-2026:107921（Red Hat Enterprise Linux 6 Extended Lifecycle Support，2026-12-03）、RHSA-2026:108619（Red Hat Enterprise Linux 8.6 的延長支援版本，2026-12-04）。Red Hat Enterprise Linux 9、10 與 OpenShift Container Platform 4 在今天讀到的資料裡還沒有修補 errata。Red Hat 給的緩解做法是停用 IPv6（https://access.redhat.com/solutions/8709 ），並註明這會讓整台機器失去 IPv6 連線，只適用於不需要 IPv6 的系統。
- 攻擊現況：讀到的 Red Hat 資料與 iThome 報導都沒有提到實際攻擊；不在 CISA KEV。
- 影響：和 OpenShift、Rancher / RKE2 這類容器平台的節點直接相關，JBoss EAP、WebSphere、MQ 等跑在 RHEL 上的中介軟體也在同一台機器上。要先分清楚兩件事：第一，要有 IPv6 流量能送到這台機器才打得到，Red Hat 的緩解做法就是停用 IPv6；客戶的節點如果本來就沒有啟用 IPv6，風險低很多，但要實際確認，不能用猜的。第二，受影響的是「靠 conntrack 做有狀態過濾」的地方，包含主機防火牆與部分容器網路的規則。OpenShift 的客戶目前沒有修補可以裝，可以做的是確認節點有沒有啟用 IPv6（單一 IPv4 的叢集與 dual-stack 的叢集情況不同），並留意接下來幾天的 OpenShift z-stream errata；RHEL 8 的客戶可以先排 RHSA-2026:107608。OpenShift 節點上能不能照 Red Hat 那篇文章停用 IPv6，那篇是寫給 RHEL 的，今天沒有打開，也沒有查 OpenShift 的做法，不能直接照做。
- 來源：https://access.redhat.com/security/cve/CVE-2026-139281 ；https://www.ithome.com.tw/news/181021 （2026-12-04）。Red Hat 的內容讀的是 CVE 資料的機器可讀版本；三張 errata 與 Canonical、Debian 的頁面沒有打開，Canonical 的分數出自 iThome。

### CVE-2026-87887：Acronis Backup 給 cPanel & WHM 與 Plesk 用的外掛授權檢查有誤，已有針對性攻擊，CISA 12-03 列入 KEV

- 發生什麼事：來自 iThome 2026-12-04 的報導。Acronis Backup plugin for cPanel & WHM 與 Acronis Backup extension for Plesk 有授權不正確（incorrect authorization）的漏洞 CVE-2026-87887。CISA 在 2026-12-03 把它列入已遭利用漏洞清單（KEV），要求美國聯邦文職機關在 2026-12-17 前處理。Acronis 同一天發布公告，表示看到針對少數 cPanel & WHM 環境的攻擊。
- 受影響版本：Acronis Backup plugin for cPanel & WHM 與 Acronis Backup extension for Plesk；報導寫 1.9.3 build 1.9.3.1031 已修正，而 1.9.4 還沒有修正版。更早的受影響版本範圍，報導沒有寫清楚。
- 嚴重度：CVSS 7.5（報導沒有寫版本）。
- 是否已有修補：有，但要注意方向。修正版是 1.9.3 build 1.9.3.1031；Acronis 建議已經在 1.9.4 的使用者先暫時降回 1.9.3，等 1.9.4 的修正版出來。
- 攻擊現況：已遭利用。CISA KEV 在 2026-12-03 新增這一筆（到期日 2026-12-17，是否用於勒索軟體攻擊標為 Unknown）；Acronis 說是針對少數 cPanel & WHM 環境的攻擊。
- 影響：和我們的產品線沒有直接關係。會碰到的是自己經營主機代管、或把對外網站放在 cPanel、Plesk 主機上的客戶。這一則特別的地方是「較新的 1.9.4 反而沒有修」，照一般「升到最新版」的習慣會做錯，要照 Acronis 的說法降版。備份外掛通常拿得到整台主機的資料，授權被繞過的後果比一般外掛大。
- 來源：https://www.ithome.com.tw/news/181010 （2026-12-04）；CISA KEV 清單 https://www.cisa.gov/known-exploited-vulnerabilities-catalog （catalogVersion 2026.12.03）。Acronis 的公告原文沒有打開，版本與降版的說法出自 iThome。

### CVE-2026-119106、CVE-2026-121835：IBM 修補 AIX 7.2、7.3 與 VIOS 4.1 的 20 個漏洞，其中兩個不需登入就能遠端攻擊，CVSS 3.1 都是 9.8

- 發生什麼事：來自 iThome 2026-12-04 的報導。IBM 在 2026-11-30 發布安全公告，一次修補 AIX 7.2、AIX 7.3 與 VIOS 4.1 的 20 個漏洞。最嚴重的兩個：CVE-2026-119106 是 NFS 用戶端的堆積溢位，可遠端執行程式碼；CVE-2026-121835 是 NIM（Network Installation Management）的命令注入。兩個都不需要登入就能從遠端利用。
- 受影響版本：AIX 7.2、AIX 7.3、VIOS 4.1。各版本對應的修正層級，報導沒有逐一列出。
- 嚴重度：兩個都是 CVSS 3.1 的 9.8。
- 是否已有修補：有，IBM 已提供修正。報導寫 NFS 那一個的修正套用後要重新開機。
- 攻擊現況：報導沒有提到實際攻擊；不在 CISA KEV。
- 影響：AIX 不在我們追蹤的 26 項產品裡，所以不標成與產品線相關。但我們的客戶以金融業為主，核心系統跑在 IBM Power 與 AIX 上的不少，WebSphere Application Server 與 MQ 也常裝在 AIX 上，客戶很可能來問。可以提醒的兩點：NFS 的修正要重新開機，得排停機時間；NIM 是集中安裝與更新用的伺服器，一台 NIM master 管很多台 LPAR，被打進去的影響面比單一主機大，應該優先確認 NIM 的服務埠沒有開放給不必要的網段。
- 來源：https://www.ithome.com.tw/news/181012 （2026-12-04）。IBM 的安全公告原文沒有打開，內容出自 iThome。

### CVE-2026-142094、CVE-2026-135412、CVE-2026-142125：OpenVPN 2.7.10 修三個漏洞，2.4.0 到 2.7.9 受影響

- 發生什麼事：來自 iThome 2026-12-04 的報導。OpenVPN 在 2026-12-02 發布 2.7.10，修補三個漏洞：CVE-2026-142094 是特製的 UDP 封包可造成阻斷服務；CVE-2026-135412 出在用 mbedTLS 編譯的版本，憑證序號過長會耗盡 CPU；CVE-2026-142125 在 POSIX 系統上的 DNS 腳本，特定設定下本機使用者可以把權限提升到 root。
- 受影響版本：OpenVPN 2.4.0 到 2.7.9。
- 嚴重度：報導寫目前還沒有 CVSS 分數。
- 是否已有修補：有，升級到 2.7.10。較舊的版本線有沒有對應的修補版，報導沒有寫。
- 攻擊現況：報導沒有提到實際攻擊；不在 CISA KEV。
- 影響：和我們的產品線沒有直接關係。OpenVPN 常被內建在防火牆、NAS 與各種網路設備裡，客戶自己架的遠端維運通道也常用它；設備內建的版本要等各家廠商更新，不是自己升 2.7.10 就好。三個漏洞裡對外最有感的是 UDP 封包造成的阻斷服務，VPN 一斷，遠端維運與在家工作都會受影響。
- 來源：https://www.ithome.com.tw/news/181020 （2026-12-04）。OpenVPN 的發布公告沒有打開，內容出自 iThome。
