# CVE 重大新聞｜2026-12-11

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 5 則，前兩則與我們的產品線相關。五則依序是 Apache HTTP Server 的 mod_http2 重大漏洞（JBCS httpd 受影響，Red Hat 還沒有修補）、Linux TCP/IP 的兩個本機提權漏洞（OpenShift 的 RHCOS 受影響，還沒有修補，攻擊程式已公開）、Fortinet FortiManager 不需登入的遠端執行（已被利用）、NemesIIS 的後續（攻擊量大增，只裝修補不夠）、Linux kernel 的 BPF 漏洞被列入 CISA KEV。

直接影響我們產品、原廠已經發布產品公告的 CVE，寫在產品動態，這裡不重複：

- CVE-2026-133354（OpenShift Container Platform 的 OLMv0 角色聚合，CVSS 9.9）：Red Hat 安全通報 RHSB-2026-022，OpenShift 4 也受影響、修補還沒出，見[產品動態](products.md)。
- CVE-2026-114406、CVE-2026-45445、CVE-2026-99999、CVE-2026-4892、CVE-2026-13321、CVE-2026-94300、CVE-2026-45447、CVE-2026-99284、CVE-2026-39821、CVE-2026-33814、CVE-2026-35469、CVE-2026-97417、CVE-2026-97313、CVE-2026-96888（OpenShift 4.15.72 與 4.13.74 的安全更新）：見[產品動態](products.md)。
- CVE-2025-56005（IBM Concert Software，CVSS 9.8）與 CVE-2025-68121、CVE-2026-33937、CVE-2026-22732、CVE-2026-32635、CVE-2026-23949、CVE-2026-24842 等 85 個（IBM Concert Software 的 Concert Workflows）：IBM 2026-12-10 的兩張安全公告，見[產品動態](products.md)。
- CVE-2026-98432「TCP Ghost」（Nutanix 安全公告 #0062，列 All Products）：見[產品動態](products.md)。
- CVE-2026-109113、CVE-2026-137111、CVE-2026-137112、CVE-2026-1006、CVE-2026-13349、CVE-2026-100167、CVE-2026-144707、CVE-2026-92884、CVE-2026-137740、CVE-2026-141365、CVE-2026-145260、CVE-2026-141181（GitLab Patch Release 19.6.3、19.5.10、19.4.12）：見[產品動態](products.md)。
- CVE-2026-77299、CVE-2026-78659（OpenShift GitOps 的三張安全更新）：見[產品動態](products.md)。

CISA KEV 今天新增 3 筆（catalogVersion 2026.12.10，共 1824 筆），加入日期都是 2026-12-10：

- CVE-2026-147577：Fortinet FortiAnalyzer and FortiManager，到期日 2026-12-13，下面第三則。
- CVE-2026-136858：JetBrains TeamCity，到期日 2026-12-13。TeamCity On-Premises 的 build agent 註冊有授權繞過，未經驗證的遠端攻擊者可以冒充並接管已授權的 build agent。這個漏洞 12-04 與 12-09 的晨報寫過，今天是正式列入 KEV。
- CVE-2026-0342：Palo Alto Networks PAN-OS，到期日 2026-12-24。SAML 驗證沒有正確檢查密碼學簽章，未經驗證的攻擊者可以造成服務中斷，或讓防火牆對內部服務發出未經授權的請求。Palo Alto 的公告今天沒有打開，受影響版本與修補版本沒有寫。

更正昨天的數字：昨天晨報寫 catalogVersion 2026.12.09 共 1819 筆、新增 4 筆。今天的清單裡，加入日期是 2026-12-09 的有 6 筆，多出來的兩筆是 CVE-2026-52910（Linux Kernel，到期日 2026-12-12，下面第五則）與 CVE-2026-23871（Meta Platforms WhatsApp，到期日 2026-12-23），是昨天讀完之後才加進去的。所以 1819 加 2 再加今天的 3，是 1824 筆。

### 【與我們的產品線相關】CVE-2026-137827：Apache HTTP Server 的 mod_http2 重大漏洞，可能遠端執行程式；2.4.72 已修，Red Hat 列 JBCS httpd 受影響、還沒有修補

- 發生什麼事：來自 The Hacker News 2026-12-10 的報導與 Red Hat 的 CVE 頁面。Apache 在 2026-12-09 發布 HTTP Server 2.4.72，一次修 14 個安全問題，最嚴重的是 CVE-2026-137827。
  - 問題在 mod_http2：做反向 DNS 查詢時有競爭條件（race condition），會造成 heap 記憶體損壞，子行程當掉，並且可能被用來遠端執行程式。
  - 要同時符合兩個條件才會中：啟用 HTTP/2，而且設定會觸發反向 DNS 查詢。報導列的是 `Require host` 或 `HostnameLookups On`；Red Hat 的說明另外列了 `HostnameLookups Double`、用主機名稱的 `Allow from`、`UseCanonicalName DNS`。這些都不是預設值。
  - 單獨發行的 mod_http2 模組所有版本也受影響。
  - 由 striga.ai 的 Bartlomiej Dmitruk 在 11 月 24 日通報。
  - 同一版還修了 CVE-2026-130807（Apache 評 important；mod_ssl 在 HTTP/2 連線發生 TLS 錯誤時的 use-after-free，Red Hat 評 Important、CVSS 7.5）。報導另外提到 11 月 11 日修過的 CVE-2026-119618。
- 受影響版本：Apache HTTP Server 2.4.17 到 2.4.71。Red Hat 的 CVE 頁面列 RHEL 8、9、10 的 httpd 與 mod_http2 為 Affected，Red Hat JBoss Core Services 的 jbcs-httpd24-httpd 與 jbcs-httpd24-mod_http2 也是 Affected。
- 嚴重度：Red Hat 評 Critical，CVSS 9.8（CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H）。
- 是否已有修補：上游有，2.4.72。Red Hat 的 RHEL 與 JBCS 今天還沒有修補的 errata。報導沒有列替代的緩解方法。
- 攻擊現況：報導寫目前沒有已知的攻擊程式或實際攻擊。
- 影響：我們代理 JBCS httpd，很多客戶把它放在 JBoss EAP 或 WebSphere 前面當反向代理，這一則要主動通知。
  - 先做的事是盤點設定，不是等修補：在 httpd 的設定檔裡找 `Protocols` 有沒有 `h2` 或 `h2c`，再找 `HostnameLookups`、`Require host`、`Allow from`（後面接主機名稱的）、`UseCanonicalName DNS`。兩邊都有才在風險範圍內。
  - 兩個條件都符合的，在 Red Hat 出修補前，可以把反向 DNS 相關的設定改掉（例如 `Require host` 改成 `Require ip`），或暫時關掉 HTTP/2。這是從觸發條件推出來的做法，不是原廠公告的緩解措施，改之前要在測試環境確認。
  - IBM HTTP Server 也是以 Apache HTTP Server 為基礎，但 IBM 有沒有受影響，今天沒有查，不要對客戶下結論。
- 來源：https://thehackernews.com/2026/12/apache-patches-critical-http2-flaw-that.html （2026-12-10）；https://access.redhat.com/security/cve/CVE-2026-137827 （讀取日 2026-12-11）。報導讀了全文；Red Hat 的資料讀的是 CVE 資料介面回的內容；Apache 的官方公告頁沒有打開。

### 【與我們的產品線相關】CVE-2026-143204、CVE-2026-143466：Linux TCP/IP 兩個本機提權漏洞「Use-After-Rebirth」，一般使用者可以拿到 root，攻擊程式已公開；RHEL 與 OpenShift 的 RHCOS 還沒有修補

- 發生什麼事：來自 The Hacker News 2026-12-10 的報導與 Red Hat 的 CVE 頁面。研究人員 Hyunwoo Kim 公開 Linux kernel TCP/IP 的一系列問題，共七項發現，其中兩個有 CVE 編號。
  - 本機的一般使用者可以提升到 root，不需要 user namespace。
  - 有問題的程式碼從 kernel 2.6.12（2005 年）就在。
  - 修補會改到對使用者空間的介面（UAPI），並拿掉 `IPV6_ADDRFORM`。
  - 針對 Ubuntu 26.04（kernel 7.0.0-30-generic）的攻擊程式已經公開。研究人員宣稱可以用來逃出容器，報導寫這一點還沒有被獨立驗證。
- 受影響版本：Red Hat 的 CVE 頁面列 RHEL 8、9、10 的 kernel 為 Affected；OpenShift 4 的 RHCOS 8、9 與 OpenShift 5 的 RHCOS 9、10 也是 Affected。Debian 已修：Debian 12 是 6.1.194-1，Debian 13 是 6.12.121-1。報導寫 Ubuntu 還沒有解決，5.10 與 5.15 這兩條長期維護線已經退役。
- 嚴重度：兩個都是 CVSS 7.8（CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H）。Red Hat 資料裡的嚴重度欄位是 Important，但同一頁的說明文字寫的是 Moderate、只會造成阻斷服務，兩者不一致，以 Red Hat 之後更新的為準。
- 是否已有修補：上游與 Debian 有；Red Hat 的 RHEL 與 OpenShift 今天都還沒有修補的 errata。
- 攻擊現況：報導寫沒有已知的實際攻擊，但攻擊程式已公開。
- 影響：OpenShift 與 RKE2 的節點都是 Linux，這一則和我們的平台產品線直接相關。
  - 這是本機提權，攻擊者要先能在節點或容器裡執行程式。風險最高的是多租戶叢集、讓使用者跑自己映像的環境（CI runner、Jupyter、開發用的 namespace）。
  - 目前沒有 Red Hat 的修補可以裝。先確認限制性的 SCC 或 Pod Security 設定有沒有落實，不要讓不受信任的工作負載用特權容器或 host network。
  - 容器逃逸的說法還沒有被驗證，對客戶說明時要講是「研究人員宣稱」。
  - 這和 12-09 晨報寫的 CVE-2026-143532（搶 TCP port）是不同的漏洞。
- 來源：https://thehackernews.com/2026/12/two-new-linux-tcpip-bugs-give-low.html （2026-12-10）；https://access.redhat.com/security/cve/CVE-2026-143204 （讀取日 2026-12-11）；https://access.redhat.com/security/cve/CVE-2026-143466 （讀取日 2026-12-11）。報導讀了全文；Red Hat 的資料讀的是 CVE 資料介面回的內容；研究人員的原始文章沒有打開。

### CVE-2026-147577：Fortinet FortiManager 與 FortiAnalyzer 不需登入就能遠端執行，CVSS 9.6，已被利用並列入 CISA KEV

- 發生什麼事：來自 SecurityWeek 2026-12-10 的報導與 CISA KEV 清單。Fortinet 在星期三（2026-12-09）一次修補 17 個漏洞，其中 CVE-2026-147577 已經在實際攻擊中被用在 FortiManager 上。
  - 未經驗證的攻擊者送特製的 HTTP 或 HTTPS 請求，就能在設備上執行管理指令。Fortinet 的公告編號是 FG-IR-26-290，並公布了入侵指標（IOC）。
  - 同一批還有三個 CVSS 9 以上的：CVE-2026-149137（CVSS 9.8，路徑穿越；8.0.2、7.6.8、7.4.12、7.2.13 之前的版本受影響）、CVE-2026-142383（FortiWeb 的管理介面，CVSS 9.8；修正版 8.0.6、7.6.10、7.4.14、7.2.13）、CVE-2026-149138（FortiAuthenticator，CVSS 9.1；修正版 8.0.5、6.6.12）。
- 受影響版本：FortiManager 與 FortiAnalyzer（含 Cloud 版）8.0.3 之前與 7.6.9 之前的版本。
- 嚴重度：CVSS 9.6（報導沒有寫 CVSS 的版本）。
- 是否已有修補：有，8.0.3 與 7.6.9。暫時的緩解方法：管理介面只允許管理者的 IP 連線，或關掉 HTTP/HTTPS 管理介面。
- 攻擊現況：已被利用。CISA KEV 的加入日期是 2026-12-10，到期日 2026-12-13，只給三天，並要求做鑑識檢查。
- 影響：和我們代理的產品沒有直接關係，不標成相關。但台灣金融業與公部門用 Fortinet 的很多，FortiManager 管的是整批防火牆的設定，被拿下等於整個防火牆群都有風險。可以提醒客戶：FortiManager 的管理介面不應該從網際網路連得到；已經對外開放的，除了更新還要用 Fortinet 公布的 IOC 檢查有沒有被入侵過。
- 來源：https://www.securityweek.com/fortinet-warns-of-exploited-fortimanager-vulnerability/ （2026-12-10）；https://www.cisa.gov/known-exploited-vulnerabilities-catalog （catalogVersion 2026.12.10）。報導讀了全文；Fortinet 的公告 FG-IR-26-290 沒有打開。

### CVE-2026-142748（NemesIIS）後續：嘗試利用從 126 次增加到 12,390 次以上，攻擊者偷走 machine key，只裝修補擋不住再次進入

- 發生什麼事：來自 The Hacker News 2026-12-10 的報導，是昨天第一則的後續。
  - Previdian 的感測器已看到 12,390 次以上的嘗試利用，來自 47 個國家的 773 個 IP。昨天的數字是 126 次、16 個 IP。
  - CrowdStrike：在多起事件裡看到 machine key 被偷走；裝了修補之後，攻擊者仍然可以用偷到的 machine key 再進來，所以 machine key 一定要更換。也看到 web shell 與 Cobalt Strike。截至 12 月 9 日，確認被入侵的案例大約一半在美國。
  - GreyNoise：有 2,190 個 IP 帶有 ARTEX（AI 攻擊框架）的特徵。
  - Cynet：看到完整的攻擊鏈，包括用 GodPotato 提權、尋找 SQL Server、勒索軟體的前置準備、FleetAgent V8，以及一個叫「avkiller_2d.zip」的檔案。
  - iThome 同一天的標題寫：超過 2,200 台主機、2,000 個以上的組織受害，FBI 建議把還沒修補的 IIS 先下線。這一段只讀了標題。
- 受影響版本：Acronis 的整理是 Windows Server 2012 到 2025，有裝 IIS 並跑 ASP.NET（.NET Framework 3.5 或 4.x）的主機。
- 嚴重度：CVSS 9.8（昨天的報導，沒有寫 CVSS 的版本）。
- 是否已有修補：有，在 Microsoft 2026 年 12 月的例行更新裡。Windows Server 2012 與 2012 R2 沒有修補，見今天[台灣 IT](taiwan.md) 第一則資安院的說明。
- 攻擊現況：已被大量利用，而且已經有確認被入侵的案例；昨天寫的「還沒有確認成功的案例」今天不再成立。
- 影響：和我們代理的產品沒有直接關係，不標成相關。昨天建議主動提醒客戶，今天要再提醒一次，而且說法要更新：對外的 IIS 如果在裝修補之前已經暴露了幾天，要當成 machine key 已經外洩來處理，更換 machine key、資料庫連線密碼，並檢查有沒有 web shell。只裝修補不算處理完。
- 來源：https://thehackernews.com/2026/12/critical-aspnet-nemesiis-flaw-under.html （2026-12-10）。讀了全文；CrowdStrike、GreyNoise、Cynet、Acronis 各家的原始報告沒有打開；iThome 那一篇只讀了標題，沒有列為來源。

### CVE-2026-52910：Linux kernel 的 BPF reuseport 競爭條件被列入 CISA KEV，10 月有人在 LLM 輔助的攻擊裡試著用它

- 發生什麼事：來自 SecurityWeek 2026-12-10 的報導與 CISA KEV 清單。CISA 在星期三（2026-12-09）把 CVE-2026-52910 加進 KEV，給三天期限，並要求做鑑識檢查。
  - 問題：cBPF 程式被卸下時沒有等 RCU grace period，還在讀它的地方會碰到已釋放的記憶體（use-after-free）。本機的攻擊者可以造成當機、提升權限，或以 root 執行程式。
  - 由 Eulgyu Kim 通報，6 月公開，上游已經修正。
  - NVD 引用 CrowdStrike 12 月 7 日的報告：10 月時，有人在一場用 LLM 輔助、針對 Apereo CAS 的攻擊行動裡，嘗試在 Ubuntu 24.04 上利用這個漏洞，看起來沒有成功。這和 12-09 晨報新知識寫的 Apereo CAS 事件是同一場行動。
- 受影響版本：報導沒有列出受影響的 kernel 版本範圍；各 Linux 發行版的狀態要看各自的公告。
- 嚴重度：CVSS 7.8（報導沒有寫 CVSS 的版本）。
- 是否已有修補：上游已修正。Red Hat 的 RHEL 與 OpenShift 有沒有受影響、修了沒，今天沒有查。
- 攻擊現況：已有嘗試利用的紀錄（CISA 因此列入 KEV）；報導寫那一次看起來沒有成功。CISA KEV 到期日 2026-12-12。
- 影響：今天沒有查 Red Hat 與 SUSE 對這個 CVE 的狀態，所以不標成與我們的產品線相關。這是本機提權，處理方式和上面第二則一樣：限制誰能在節點上執行程式。客戶問到時，請對方到 Red Hat 或 SUSE 的 CVE 頁面查自己版本的狀態。
- 來源：https://www.securityweek.com/linux-kernel-flaw-targeted-in-llm-assisted-attacks-added-to-cisa-kev/ （2026-12-10）；https://www.cisa.gov/known-exploited-vulnerabilities-catalog （catalogVersion 2026.12.10）。報導讀了全文；NVD 與 CrowdStrike 的報告沒有打開。
