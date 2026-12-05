# CVE 重大新聞｜2026-12-06

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 4 則，第一則落在我們的產品線上（OpenShift 的節點作業系統），是昨天那一則的後續。四則依序是 Linux kernel 防火牆繞過漏洞的修補進度、CISA 新列入已遭利用清單的三個漏洞（PingIDM 兩個、Azure API Management 一個）、加拿大示警已遭利用的 Veeam Service Provider Console 與 OpenEMR 漏洞、Zimbra 五個還沒有公開修補的漏洞。

CISA KEV 今天有新增 3 筆（catalogVersion 2026.12.04，共 1814 筆，昨天是 1811 筆）：CVE-2026-139934、CVE-2026-80325、CVE-2026-80326，就是下面第二則。

預告兩件，和前幾天相同：Node.js 預定在 2026-12-09 當天或稍後發布安全更新（https://seclists.org/oss-sec/2026/q4/973 ）；Samba 預告 2026-12-10 發布安全更新（https://seclists.org/oss-sec/2026/q4/972 ）。這兩個連結今天沒有重新打開。

### 【與我們的產品線相關】CVE-2026-139281 後續：RHEL 7 ELS 與 RHEL 8.4 多了修補，RHEL 9、10 與 OpenShift 的 RHCOS 仍列為受影響、還沒有修補

- 發生什麼事：這是 2026-12-05 晨報 CVE 第一則的後續，漏洞本身沒有新的說法：Linux kernel 的 Netfilter 連線追蹤（nf_conntrack）重組 IPv6 分片時算錯位置，不需登入就能讓有狀態防火牆的規則被繞過。今天重新讀 Red Hat 的 CVE 資料，變動在修補進度：比昨天多了兩張 errata，但 OpenShift 還是沒有。
- 受影響版本：今天 Red Hat 的 CVE 資料裡仍列為受影響（Affected）、沒有對應 errata 的有：Red Hat Enterprise Linux 9 的 kernel、Red Hat Enterprise Linux 10 的 kernel、Red Hat Enterprise Linux 7、8、9 的 kernel-rt、Red Hat OpenShift Container Platform 4 的 RHCOS（openshift/ose-rhel-coreos-8 與 openshift/ose-rhel-coreos-9），以及 Red Hat OpenShift Container Platform 5 的 RHCOS（openshift/ose-rhel-coreos-10 與 openshift/ose-rhel-coreos-9）。昨天的晨報只寫到 OpenShift 4 的 ose-rhel-coreos-8；其餘幾項是今天才列上去的，還是昨天漏看，無法確認。
- 嚴重度：沒有變。Red Hat 評 Critical，CVSS 3.1 為 9.1（AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N）。昨天寫過 iThome 轉述 Canonical 評 6.9，今天沒有重新查。
- 是否已有修補：部分有，共五張 errata。昨天已經有的三張：RHSA-2026:107608（Red Hat Enterprise Linux 8，2026-12-03）、RHSA-2026:107921（Red Hat Enterprise Linux 6 Extended Lifecycle Support，2026-12-03）、RHSA-2026:108619（Red Hat Enterprise Linux 8.6 的延長支援版本，2026-12-04）。今天多的兩張：RHSA-2026:108700（Red Hat Enterprise Linux 7 Extended Lifecycle Support，2026-12-04）、RHSA-2026:108721（Red Hat Enterprise Linux 8.4 的 AUS 與 EUS 延長支援版本，2026-12-04）。Red Hat Enterprise Linux 9、10 與 OpenShift Container Platform 4、5 還沒有。緩解做法仍是昨天寫的停用 IPv6（https://access.redhat.com/solutions/8709 ，那篇文章今天也沒有打開）。
- 攻擊現況：今天讀到的 Red Hat 資料沒有提到實際攻擊；不在 CISA KEV（今天的清單查過）。
- 影響：和 OpenShift、Rancher / RKE2 的節點直接相關，跑在 RHEL 上的 JBoss EAP、WebSphere、MQ 也在同一台機器上。和昨天相比，可以對客戶更新的只有一句：還在用 RHEL 7 並且買了 Extended Lifecycle Support 的，現在有修補可以排（RHSA-2026:108700）；RHEL 8 的照昨天說的排 RHSA-2026:107608。客戶最多的 RHEL 9 與 OpenShift 仍然沒有修補，能做的還是確認節點有沒有啟用 IPv6，並持續看 OpenShift 的 z-stream errata。OpenShift 5 今天也在受影響清單裡，跑 5.0 的客戶不要以為新版本線不受影響。
- 來源：https://access.redhat.com/security/cve/CVE-2026-139281 。讀的是 CVE 資料的機器可讀版本；五張 errata 的內容沒有打開。

### CVE-2026-139934、CVE-2026-80325、CVE-2026-80326：CISA 12-04 把 Azure API Management 與 PingIDM 的三個漏洞列入 KEV，期限只給到 12-07

- 發生什麼事：CISA 在 2026-12-04（星期五）把三個漏洞加入已遭利用漏洞清單（KEV），要求美國聯邦文職機關在 2026-12-07 前處理，只給三天。The Hacker News 2026-12-05 的報導整理如下：
  - CVE-2026-139934：Microsoft Azure API Management（APIM）的授權錯誤。不需登入的遠端攻擊者送出特製請求，就能對受影響的 APIM Classic 執行管理操作，包含管理 secret 的操作。
  - CVE-2026-80325：Ping Identity PingIDM（前身是 ForgeRock Identity Management）對關鍵資源的權限指派錯誤。已登入的使用者可以利用 policy object 的驗證功能，在 IDM 伺服器上執行任意 script。
  - CVE-2026-80326：PingIDM 的權限保留不當。較低權限的使用者可以透過複製 managed object 繞過欄位層級的存取控制，取得更高的權限。
- 受影響版本：APIM 只有 Classic 層級受影響，v2 與 Consumption 層級不受影響。PingIDM 受影響的版本範圍，報導沒有寫。
- 嚴重度：報導列的 CVSS 分數，CVE-2026-139934 是 9.8，CVE-2026-80325 與 CVE-2026-80326 都是 9.3；報導沒有寫 CVSS 的版本。
- 是否已有修補：APIM 是平台端修正，Microsoft 表示已在 2026-11-19 處理，沒有可下載的安全更新；但 Microsoft 提醒，修正不會讓先前已經外洩的憑證失效，曾經曝露的 APIM 要輪替存在 APIM 裡的憑證與 secret，以及 APIM 參照的 Azure Key Vault 裡的 secret，並調查這些憑證能存取的系統有沒有異常活動。PingIDM 的修正版本，報導沒有寫。
- 攻擊現況：三個都已遭利用（CISA KEV，2026-12-04 加入，到期日 2026-12-07，是否用於勒索軟體攻擊標為 Unknown）。APIM 這一個，報導寫挪威國家安全局（NSM）在一個多星期前揭露它被用來攻擊該國的能源公司。PingIDM 的兩個，CISA 與 Ping Identity 都沒有公布入侵指標、受害者或攻擊者。
- 影響：和我們的產品線沒有直接關係（我們的 API 管理產品是 3scale，不是 Azure APIM），所以不標成相關。會碰到的是在 Azure 上用 APIM Classic 的客戶，重點不是「要不要更新」，因為平台已經修了，而是「修好之前有沒有被拿走東西」：APIM 裡通常放著後端服務的金鑰與憑證，Microsoft 明說要輪替。這也是 Vault 這類產品的一個說明例子：secret 集中管理、能快速輪替，出事時才做得完。PingIDM 是身分管理產品，金融業有在用 ForgeRock 系列的客戶可以提醒去看 Ping Identity 的公告。
- 來源：https://thehackernews.com/2026/12/cisa-warns-of-3-critical-pingidm-and.html （2026-12-05）；CISA KEV 清單 https://www.cisa.gov/known-exploited-vulnerabilities-catalog （catalogVersion 2026.12.04，三筆的加入日期與到期日讀自清單）。Microsoft 與 Ping Identity 的公告、挪威 NSM 的說明沒有打開，分數與修補說法出自報導。

### CVE-2026-58072、CVE-2026-58073：加拿大示警 Veeam Service Provider Console 兩個漏洞已遭利用；OpenEMR 另有八個漏洞被拿來攻擊

- 發生什麼事：來自 The Hacker News 2026-12-05 的報導，兩件事。
  - Veeam Service Provider Console：加拿大網路安全中心（Canadian Centre for Cyber Security）示警，兩個已修補的漏洞正在被利用，依據是公開來源的報導。CVE-2026-58072 可以在管理伺服器上寫入任意檔案，進而遠端執行程式碼；CVE-2026-58073 讓不需登入的攻擊者冒充受管理的 agent，拿到該 agent 的憑證。怎麼被利用、有沒有成功，目前沒有細節。
  - OpenEMR（開源的電子病歷系統）：過去一個月有八個漏洞被利用，是在一百多個漏洞公開揭露的隔天就開始。VulnCheck 的誘捕網路從 2026-11-09 起記錄到超過 1,000 次針對 OpenEMR 的攻擊，來自 12 個 IP。八個是：CVE-2026-24849（任意檔案讀取）、CVE-2026-32238（命令注入）、CVE-2026-126443（Patient Finder 驗證繞過）、CVE-2026-124446（任意檔案讀寫）、CVE-2026-124450（任意檔案讀寫）、CVE-2026-124469（SQL injection）、CVE-2026-124488（Encounter form 繞過）、CVE-2026-124490（任意檔案讀寫）。VulnCheck 說攻擊者偷資料庫憑證、放 web shell、裝帶 SSH 後門的植入程式；其中一波從偷到資料庫憑證到放好 web shell 不到四分鐘。
- 受影響版本：Veeam Service Provider Console 在 9.3.0.35057 之前的版本（報導只寫修正版本）；OpenEMR 在 8.5.0 之前的版本（同樣只寫修正版本）。
- 嚴重度：報導列的 CVSS 分數（沒有寫版本）：CVE-2026-58072 是 9.0，CVE-2026-58073 是 9.5；OpenEMR 的八個依上面的順序是 9.9、9.1、6.5、8.7、9.3、9.4、8.6、9.4。
- 是否已有修補：都有。Veeam 在 2026 年 8 月的 9.3.0.35057 修正；OpenEMR 是 2026-10-26 發布的 8.5.0。OpenEMR 暫時不能更新的，報導建議不要讓系統直接曝露在網際網路上，已經曝露的要檢查有沒有 web shell 與多出來的 SSH 金鑰。
- 攻擊現況：已遭利用。Veeam 的兩個在 2026-11-23 被列入歐盟的 KEV 目錄；今天查 CISA KEV 清單，這兩個不在裡面。OpenEMR 的攻擊數字出自 VulnCheck 的誘捕網路。
- 影響：和我們的產品線沒有直接關係。Veeam Service Provider Console 是代管服務商用來集中管理多個客戶備份的主控台，不是一般企業裝的 Veeam Backup & Replication，要先分清楚；會受影響的是替別人管備份的服務商，一台主控台被打下來，底下所有客戶的備份 agent 憑證都有風險。修補在 8 月就有了，現在才被示警，代表有人四個月沒有更新。OpenEMR 在台灣的醫療院所用得多不多，今天沒有資料，不能說有或沒有。
- 來源：https://thehackernews.com/2026/12/hackers-exploit-10-veeam-and-openemr.html （2026-12-05）。加拿大網路安全中心的示警、Veeam 與 OpenEMR 的公告、VulnCheck 的原文都沒有打開。

### CVE-2026-137843、CVE-2026-93648、CVE-2026-93627、CVE-2026-93628、CVE-2026-93629：Rapid7 公開 Zimbra 九個漏洞，五個還沒有公開修補，其中一個讓攻擊者在使用者改密碼之後仍能進信箱

- 發生什麼事：來自 The Hacker News 2026-12-04 的報導。Rapid7 在 12-02（星期三）公開 Zimbra Collaboration Suite 的九個漏洞，其中五個列為沒有公開修補。Zimbra 同一天發布 10.1.22，但這一版只修內含的 NGINX proxy 的五個漏洞，研究人員說沒有修到這五個。
  - CVE-2026-137843（委派繞過）：Zimbra 有一種叫 loginAs 的信箱權限，讓一個帳號用自己的帳密打開另一個人的信箱。Rapid7 發現，在受害者的 webmail 工作階段裡執行的 script 可以把這個權限授給攻擊者控制的本機帳號。因為被授權的一方用的是自己的帳密，受害者改密碼、撤銷工作階段都切不斷。Zimbra 在 10.1.20（2026-07-20）擋了主要的授權路徑，但另一條舊的請求路徑仍然接受同樣的權限。這個授權在 Classic 介面的 Delegates 畫面上也看不到。限制是：要先有一個對目標信箱有權限的帳號，而且被授權的必須是同一台伺服器上的本機帳號。
  - CVE-2026-93648（Classic Scheduler 的 stored XSS）：收件人有開 Group Calendar、打開邀請並點選 Propose New Time 時觸發。這是拿到上面那個立足點的入口之一；另外三個 XSS 已在 10.1.21（2026-09-24）修掉。
  - CVE-2026-93627、CVE-2026-93628、CVE-2026-93629（行事曆）：不需要帳號、也不需要收件人操作，偽造的 iCalendar 訊息在送達時就自動處理。分別是取消或更改收件人行事曆上既有的會議、偽造另一位與會者的回覆、插入一場看起來是別人發起的會議（要開啟自動加入邀請才會成立）。它們碰得到的是行事曆，不是信箱內容。
- 受影響版本：CVE-2026-93648 與 CVE-2026-137843 的 CVE 紀錄列 10.1.0 到 10.1.21。三個行事曆漏洞的版本範圍，報導沒有寫。Zimbra 的公告頁另外提醒，已經不支援的舊版本通常有同樣的漏洞。
- 嚴重度：報導列的 CVSS 分數（沒有寫版本）：CVE-2026-93648 是 9.3，CVE-2026-137843 是 8.1，三個行事曆漏洞各是 5.3。
- 是否已有修補：這五個沒有公開的修補。10.1.22 只修 NGINX。
- 攻擊現況：九個漏洞的概念驗證程式都已經公開在研究人員的 GitHub；報導寫目前沒有利用這些漏洞的攻擊通報。報導另外提醒 Zimbra 今年已經是實際的攻擊目標（另一個漏洞 CVE-2026-73570 在 8 月進了 KEV，和這次的研究無關）。
- 影響：和我們的產品線沒有直接關係。客戶有自己架 Zimbra 的，可以轉述的處置是報導整理的三點：先更新到目前的版本（至少拿到 9 月修掉的三個 XSS）；逐一檢查每個信箱的存取控制清單裡有沒有不是刻意授出去的 loginAs，有就移除；懷疑被入侵時，不要只做重設密碼與撤銷工作階段，因為這個授權兩者都撐得過去。最後這一點對任何郵件系統的事件處理都適用：清查要包含「委派與轉寄規則」，不是只換密碼。Rapid7 說這個系列還有兩篇，預定 12-09 與 12-16 公開。
- 來源：https://thehackernews.com/2026/12/new-unpatched-zimbra-flaw-lets-hackers.html （2026-12-04）。Rapid7 的報告、Zimbra 的 release notes 與各個 CVE 紀錄沒有打開；「12-02」是從報導的「Wednesday」換算的日期。
