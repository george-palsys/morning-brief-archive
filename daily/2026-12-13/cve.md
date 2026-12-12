# CVE 重大新聞｜2026-12-13

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 4 則，其中 1 則和我們的產品線相關（第一則，JBCS httpd）。四則依序是 Apache HTTP Server mod_http2 漏洞 CVE-2026-137827 的後續（RHEL 已修、JBCS httpd 還沒有修補）、NemesIIS 攻擊裡 AI 攻擊框架 ARTEX 的行為、GitHub 5 月資安事件的更新、Intel 公開的 Etherscape 虛擬機逃逸手法。後兩則不是單一產品的漏洞公告。

直接影響我們產品、原廠已經發布產品公告的 CVE，寫在產品動態，這裡不重複：

- CVE-2026-123633、CVE-2026-123634、CVE-2026-123007、CVE-2026-113425（IBM Turbonomic 與 IBM Concert Optimize 內含的 NGINX，CVSS 都是 8.1）：IBM 安全公告 12 December 2026 的修訂，見[產品動態](products.md)。
- CVE-2026-139281「ConntrackFrag6」（Nutanix 安全公告 #0069）、CVE-2026-123007 與 CVE-2026-123633（Nutanix 安全公告 #0066）、CVE-2026-91403、CVE-2026-114820、CVE-2026-114406、CVE-2026-111943（Nutanix 安全公告 #0060）：見[產品動態](products.md)。
- CVE-2026-127925、CVE-2026-123146、CVE-2026-124957（Red Hat Security Bulletin RHSB-2026-022 的 Operator 對照表）：見[產品動態](products.md)。

CISA KEV 今天讀到的是 catalogVersion 2026.12.11，共 1826 筆，比上一次讀到的多 1 筆，是昨天晨報已經寫過的：

- CVE-2026-140097：Vite，加入日期 2026-12-11，到期日 2026-12-14。The Hacker News 更新後的報導補充：只影響明確把 Vite 開發伺服器對外開放（`--host` 或 `server.host`）的應用程式；修正版是 vite 8.3.7、8.2.5、8.1.7、7.3.8、6.4.6 與 vite-plus 1.5.1。來源：https://thehackernews.com/2026/12/hackers-exploit-critical-vite-flaw-to.html

另外提醒一筆今天到期的：CVE-2026-105519（Microsoft Windows，IIS）的 KEV 到期日是 2026-12-13，2026-12-12 的晨報寫過。這是 12 月 10 日的頻外 Windows 更新，下面第二則的處理建議也提到它。

### 【與我們的產品線相關】CVE-2026-137827（後續）：Red Hat 在 2026-12-11 一天內發布十一份 RHEL 的 httpd 修補，JBCS httpd 仍列為受影響、還沒有修補；Red Hat 說明實際能穩定做到的是讓子行程當掉

- 發生什麼事：這是 2026-12-11 晨報弱點段那一則的後續，來自 Red Hat 的 CVE 頁面。Apache HTTP Server 的 mod_http2 漏洞 CVE-2026-137827，Red Hat 評為 Critical。
  - 漏洞：mod_http2 做主機名稱查詢時有競爭條件（race condition），造成 heap 記憶體損壞，可能遠端執行程式。Apache HTTP Server 2.4.17 到 2.4.71 受影響，2.4.72 已修。
  - 要同時符合兩個條件才會中：啟用 HTTP/2，而且設定會對用戶端位址做反向 DNS 查詢，包括 `Require host`、`HostnameLookups On` 或 `Double`、用主機名稱的 `Allow from`、`UseCanonicalName DNS`。
  - Red Hat 的說明：能穩定重現的影響是子行程當掉（阻斷服務）；回報者展示的遠端執行，是在關掉 ASLR 而且事先知道記憶體位址的實驗環境做到的。
  - RHEL 的修補：RHEL 10 是 RHSA-2026:112930（2026-12-10）。2026-12-11 再發布十一份：RHSA-2026:113732（RHEL 10.0 EUS）、RHSA-2026:113684（RHEL 10.2 EUS）、RHSA-2026:113680（RHEL 8）、RHSA-2026:113783（RHEL 8.4）、RHSA-2026:113785（RHEL 8.6）、RHSA-2026:113768（RHEL 8.8）、RHSA-2026:113232（RHEL 9）、RHSA-2026:113683（RHEL 9.2）、RHSA-2026:113681（RHEL 9.4）、RHSA-2026:113766（RHEL 9.6 EUS）、RHSA-2026:113682（RHEL 9.8 EUS）。
  - Red Hat JBoss Core Services：`jbcs-httpd24-httpd` 與 `jbcs-httpd24-mod_http2` 兩個套件仍寫「Affected」，還沒有對應的 errata。Red Hat Product Errata 的 JBCS 篩選最上面仍是 RHSA-2026:106969。
  - RHEL 6、RHEL 7 與 Hardened Images 寫不受影響。
  - 緩解：有那個設定組合的伺服器先停用 HTTP/2。Red Hat 的說明文章是 KCS 7150986。
- 受影響版本：Apache HTTP Server 2.4.17 到 2.4.71；RHEL 8、9、10 的 httpd；Red Hat JBoss Core Services 的 httpd 與 mod_http2。
- 嚴重度：Red Hat 評為 Critical，CVSS 3.1 是 9.8（CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H）。
- 是否已有修補：RHEL 8、9、10 有；JBCS httpd 還沒有。上游的修正版是 Apache HTTP Server 2.4.72。
- 攻擊現況：Red Hat 的頁面沒有寫已經被利用。
- 影響：JBCS httpd 是我們的產品，目前最新的 2.4.62 SP8 還沒有這個修補。可以先請客戶檢查兩件事：httpd 有沒有開 HTTP/2（`Protocols` 裡有 `h2` 或 `h2c`）；設定裡有沒有 `Require host`、`HostnameLookups`、用主機名稱的 `Allow from` 或 `UseCanonicalName DNS`。兩個都有的才在範圍內，可以先停用 HTTP/2 或把主機名稱的規則改成 IP。兩個條件沒有同時成立的，等 JBCS 的 errata 出來再排更新。JBCS 的來源明天會繼續看。
- 來源：https://access.redhat.com/security/cve/CVE-2026-137827 （公開日期 2026-12-08；errata 清單讀到 2026-12-11）。讀了 CVE 頁面的說明、緩解與 errata 清單；KCS 7150986 與各份 errata 的內容沒有逐一打開。

### NemesIIS（CVE-2026-142748）後續：攻擊者用 AI 攻擊框架 ARTEX 在被入侵的伺服器上搜尋金鑰與憑證，其中一台被翻找 HashiCorp Vault 的 token；Huntress 統計 3,374 台伺服器受害

- 發生什麼事：來自 The Hacker News 2026-12-12 的報導，引用 Microsoft Threat Intelligence 在 12 月 11 日發表的分析，以及 Sophos、Bitdefender、eSentire、Huntress 的觀察。
  - Microsoft 描述了四台被入侵伺服器上的行為。攻擊者用的是 ARTEX，一個用 AI agent 驅動一般滲透測試工具的攻擊框架。
  - 第一台：伺服器編譯完被注入的程式碼之後大約 1 秒就執行第一個指令，接著探索了 21 分鐘，搜尋 machineKey 設定、資料庫帳密與其他機密。
  - 第二台：翻找設定檔與執行檔裡 HashiCorp Vault 的參照、token 與連線字串，並做 DNS 與網域探查，查看 IPC、NETLOGON、SYSVOL 共用。
  - 第三台：試圖在 Office Web Apps 的網站根目錄放 web shell `sh.aspx`。第四台：嘗試用 GodPotato、PrintSpoofer 提權，掃 SMB 並探測 Redis。防護機制擋下了其中一部分，包括 GodPotato。
  - Microsoft 沒有說這些搜尋有沒有成功。
  - Bitdefender 檢視了 62 個國家的 655 個組織，其中 100 個評為疑似有 AI agent 式的活動。eSentire 看到一個 ARTEX 控制台在大約四小時內嘗試攻擊它 15 個客戶的 27 台伺服器。
  - Huntress 的統計：到星期五深夜（UTC）有 3,374 台伺服器、約 3,051 個組織受害；新增的入侵從星期三晚上每小時約 145 台降到星期五下午每小時約 3 台。沒有修補就重新上線的伺服器，5 到 15 分鐘內再次被打。
  - 處理建議：裝 12 月 8 日的 .NET Framework 更新（CVE-2026-142748）與 12 月 10 日的頻外 Windows 更新（CVE-2026-105519），裝完要重開機，只重啟 IIS 不算完成；懷疑被入侵的要更換 machine key，web farm 的每個節點要換成同一組新金鑰；可能外洩的其他機密也要輪替，包括資料庫帳密、Vault token 與連線字串。
  - Windows Server 2012 與 2012 R2 沒有列出更新。
- 受影響版本：.NET Framework 上的傳統 ASP.NET 應用程式（報導舉 Exchange Server、SharePoint Server 與第三方應用程式）；ASP.NET Core 與 .NET 5 以上不受影響。
- 嚴重度：今天的報導沒有寫 CVSS 分數。
- 是否已有修補：有。12 月 8 日的 .NET Framework 更新；修補不會更換 machine key，已經被偷走金鑰的伺服器只裝更新不夠。
- 攻擊現況：已被大量利用。誰在用 ARTEX 打 NemesIIS 還沒有定論，Sophos 與 Microsoft 的分析都沒有指名。
- 影響：和我們代理的產品沒有直接的漏洞關係，不標成與產品線相關。和我們有關的是那個 Vault 的細節：攻擊者進到 IIS 伺服器後，會直接翻設定檔找 Vault 的 token 與連線字串。客戶如果有 .NET 應用程式把 Vault token 寫在 `web.config` 或部署設定檔，而且那台 IIS 在這一週對外開放又沒有修補，那個 token 要當成已經外洩來處理：先撤銷並重新簽發，再查 Vault 的 audit log 有沒有不認得的來源。
- 來源：https://thehackernews.com/2026/12/nemesiis-hackers-use-artex-ai-to-hunt.html （2026-12-12）。讀了報導全文；Microsoft 12 月 11 日的分析原文，以及 Sophos、Bitdefender、eSentire、Huntress 的原始報告都沒有打開。

### GitHub 更新 5 月的資安事件：被複製的內部 repository 從約 3,800 個上修到約 4,300 個，部分含有少量客戶提供的資料，12 月 10 日已通知受影響的企業客戶

- 發生什麼事：來自 GitHub 官方部落格 2026-12-10 的文章。這不是產品漏洞，沒有 CVE 編號，是 GitHub 自己被入侵事件的後續說明。
  - 起因：2026 年 5 月 18 日，VS Code 擴充套件 Nx Console 的惡意版本 v18.95.0 被發布到 Visual Studio Marketplace。一位 GitHub 員工裝了這個擴充套件，自動更新到惡意版本，GitHub CLI 的 OAuth token 被偷走。
  - 攻擊者幾分鐘內就用這個 token 把 GitHub Actions workflow 推到內部的 repository，把 workflow 拿得到的 secrets 印出來，再刪掉執行紀錄。一共 11 個內部 repository 被這樣處理。
  - 被複製的內部私有 repository 總數約 4,300 個，其中 3,566 個是在 5 月 18 日 16:48 到 17:47 UTC 之間以壓縮檔下載的。
  - 偵測：自動偵測在 16:45 UTC 因為「刪除 workflow 執行紀錄」加上「大量下載 repository」而觸發，距離最初入侵約 85 分鐘。之後攻擊者用偷到的憑證查詢內部 API 與 Slack 時，觸發了 GitHub 預先放的 canary token。
  - GitHub 說客戶的 enterprise、organization 與 repository 的資料沒有受影響。
  - 新的發現：第三方的檢視發現，部分內部 repository 含有少量客戶提供的資訊，屬於營運與行政性質，有些包含姓名與商務聯絡資料。受影響的企業客戶在 December 10, 2026 收到通知。
  - 5 月就已經輪替的憑證包含 GitHub Enterprise Server 更新套件的簽章金鑰；GitHub 在 May 26, 2026 給過 GHES 管理員更換 GPG 公鑰的指引。
  - GitHub 說大多數客戶不需要做任何事；裝過 Nx Console v18.95.0 的人要照 Nx 的公告處理並輪替憑證。
- 受影響版本：GitHub 的內部 repository。裝過 Nx Console v18.95.0 的開發者環境另外受那次供應鏈攻擊影響。
- 嚴重度：沒有 CVE 與 CVSS，這是事件說明。
- 是否已有修補：不適用。GitHub 說事件在 May 23, 2026 已經控制住，相關憑證已輪替。
- 攻擊現況：已發生的入侵事件。
- 影響：GitHub Actions 在我們的 CI/CD 工具清單裡，但這不是產品更新，CI/CD 產品頁今天維持無更新。對客戶有用的是兩件事。第一，用 GitHub Enterprise Server 的客戶，確認 5 月那次更換 GPG 公鑰的指引有沒有做；離線環境驗證更新套件靠的就是這把金鑰。第二，這次的入口是開發者筆電上自動更新的 IDE 擴充套件，偷的是 CLI 的 token，再用 CI 的 workflow 把 secrets 倒出來。客戶在談 CI/CD 的安全時，可以拿這個流程對照自己的環境：擴充套件會不會自動更新、CLI token 的權限有多大、有沒有人監看 workflow 執行紀錄被刪除。
- 來源：https://github.blog/security/update-on-the-may-2026-github-security-incident/ （2026-12-10）。讀了事件經過、偵測與時間表的段落；文章後半的改善措施沒有讀完，Nx 的公告沒有打開。

### Intel 公開 Etherscape：虛擬機裡的租戶可以經由網卡驅動程式的漏洞控制實體主機，針對 SR-IOV；後續找出超過 25 個高風險與重大漏洞

- 發生什麼事：來自 SecurityWeek 2026-12-11 的報導。Intel 的內部研究團隊 INT31 在倫敦的 Black Hat Europe 發表這個攻擊手法。
  - 情境：沒有特權的虛擬機裡的惡意租戶，利用網路卡驅動程式的漏洞，取得實體主機的控制權，進而影響同一台主機上的其他虛擬機。
  - 針對的是 SR-IOV：一張實體網卡切成多個 virtual function 直接給虛擬機用，管理類的請求由主機上的驅動程式處理，這段主機端的程式就是攻擊面。
  - Intel 形容這是「practical, hypervisor-agnostic VM escape」，不限定哪一種 hypervisor，可以用主機核心的權限執行任意程式。
  - 研究團隊後續的搜尋找出超過 25 個高風險與重大等級的漏洞。Intel 說已經在公開之前和合作夥伴準備好修補與緩解。
  - 報導點名的例子是 CVE-2024-23497，Intel 800 Series Ethernet 的 Linux 驅動程式，2024 年 8 月已修。其餘漏洞的編號報導沒有列。
  - Intel 說攻擊面不只網卡，其他用硬體輔助直通的加速器（GPU、DPU）也有同樣的結構。Intel 會開源一個 fuzzing 工具。
- 受影響版本：使用 SR-IOV 把網卡的 virtual function 直通給虛擬機的主機。報導沒有列出完整的受影響驅動程式與版本。
- 嚴重度：報導沒有寫 CVSS 分數；只寫後續找到的漏洞是高風險與重大等級。
- 是否已有修補：部分有。CVE-2024-23497 在 2024 年 8 月已修；其餘超過 25 個漏洞的修補狀況報導沒有逐一列出。
- 攻擊現況：研究團隊展示的手法，報導沒有寫有實際的攻擊。
- 影響：和我們代理的產品沒有直接的漏洞公告，不標成與產品線相關。有關的情境是 OpenShift Virtualization 或其他平台上，客戶用 SR-IOV 給虛擬機或 Pod 高速網路（電信、低延遲交易系統常見）。可以先問客戶有沒有用 SR-IOV、virtual function 是不是給了不受信任的工作負載；有的話，主機的網卡驅動程式與韌體更新要排進例行維護，不能只更新虛擬機裡面。完整的漏洞清單要等 Intel 的安全公告，今天沒有找到。
- 來源：https://www.securityweek.com/intels-etherscape-attack-turns-network-cards-into-a-vm-escape-route/ （2026-12-11）。讀了報導全文；Intel 的簡報與安全公告沒有打開。

