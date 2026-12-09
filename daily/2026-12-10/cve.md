# CVE 重大新聞｜2026-12-10

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 5 則，都不是我們代理的產品。五則依序是 Microsoft 傳統 ASP.NET 的遠端執行漏洞 NemesIIS（已被利用）、Microsoft 12 月例行更新（一次 1,329 個 CVE，Exchange 零時差漏洞仍沒修）、Cisco Secure Email Gateway 收一封信就被拿下 root（已被利用）、F5 BIG-IP APM 不需登入的程式碼執行（已被利用）、Ivanti ITSM 的 CVSS 10 漏洞公開隔天出現疑似嘗試利用。

直接影響我們產品、原廠已經發布產品公告的 CVE，寫在產品動態，這裡不重複：

- CVE-2026-126533、CVE-2026-141373、CVE-2026-124275、CVE-2026-133354（OpenShift Container Platform，前兩個與最後一個是 CVSS 9.9）：Red Hat 2026-12-08 發布九張 errata，見[產品動態](products.md)。
- CVE-2026-148490 到 CVE-2026-148507 共 18 個（Jenkins 的 12 個外掛，CVE-2026-148490 是 High）：Jenkins Security Advisory 2026-12-09，見[產品動態](products.md)。
- HashiCorp 的 HCSEC-2026-64（CI 系統遭入侵的後續）沒有 CVE 編號，見[產品動態](products.md)。
- CVE-2026-139281（Linux kernel，Red Hat 評 Critical）後續：OpenShift 的 RHCOS 仍沒有修補，RHEL 的 errata 沒有增加，見[產品動態](products.md)。

CISA KEV 今天新增 4 筆（catalogVersion 2026.12.09，共 1819 筆，上一份晨報是 1815 筆），加入日期都是 2026-12-09：

- CVE-2026-142748：Microsoft .NET Framework，到期日 2026-12-12，下面第一則。
- CVE-2026-131530：Cisco Secure Email Gateway，到期日 2026-12-12，下面第三則。
- CVE-2026-145717：F5 BIG-IP APM，到期日 2026-12-12，下面第四則。
- CVE-2026-144435：F5 AI Guardrails and Red Team，到期日 2026-12-23，併在下面第四則說明。

### CVE-2026-142748（NemesIIS）：傳統 ASP.NET 不需登入、一個 HTTP 請求就能遠端執行程式，CVSS 9.8，已列入 CISA KEV

- 發生什麼事：來自 The Hacker News 2026-12-09 的兩篇報導與 CISA KEV 清單。Microsoft 在 12 月例行更新修補了 .NET Framework 的 CVE-2026-142748，研究單位 Searchlight Cyber 把它叫做 NemesIIS。
  - 問題在 ASP.NET 的動態編譯流程。CISA 的描述是：未經驗證的攻擊者送一個特製的 HTTP 請求路徑，就能在受影響的應用程式上執行任意程式。
  - Searchlight Cyber 的說法：不靠特定的應用程式、不需要非預設的設定、不需要事先有伺服器的存取權，一個 HTTP 請求就夠；是純邏輯問題，不是記憶體錯誤。可以讀到伺服器記憶體裡的內容（例如 web.config 裡的 machineKey 與連線字串），再用 machineKey 達成遠端執行，也能造成服務中斷。
  - 這個漏洞是 Searchlight Cyber 用 OpenAI 的 Daybreak 模型協助找到的，研究人員花了大約一個月檢視 IIS。
  - 完整的技術細節與可以用的攻擊程式已經公開。
- 受影響版本：.NET Framework 3.5，以及 4.6.2 到 4.8.1；涵蓋 Windows Server 2016 到 2025 與多個 Windows 10、11 版本。ASP.NET Core 與 .NET 5 之後的版本不受影響。用傳統 ASP.NET 寫的第三方應用程式也可能受影響。
- 嚴重度：CVSS 9.8（報導沒有寫 CVSS 的版本）。
- 是否已有修補：有，在 Microsoft 2026 年 12 月的例行更新裡。
- 攻擊現況：已被利用。威脅情報業者 Previdian 的感測器已看到 126 次嘗試利用，來自 16 個不同的 IP；這些嘗試多半是在測試能不能執行程式，Previdian 表示還沒有確認成功的案例。watchTowr 也證實看到嘗試利用。CISA KEV 的加入日期是 2026-12-09，到期日是 2026-12-12，只給三天。
- 影響：和我們代理的產品沒有直接關係，所以不標成相關；但金融業與公部門有大量跑在 IIS 上的傳統 ASP.NET 系統（很多是多年前委外開發的），這一則值得主動提醒客戶。對外的 IIS 先裝 12 月更新；裝之前先確認有沒有應用程式還停在很舊的 .NET Framework。如果客戶懷疑已被打，web.config 裡的 machineKey 與資料庫連線密碼要當成已外洩來更換，只裝修補不夠。
- 來源：https://thehackernews.com/2026/12/critical-microsoft-aspnet-flaw-enables.html （2026-12-09）；https://thehackernews.com/2026/12/critical-aspnet-nemesiis-flaw-draws.html （2026-12-09）；https://www.cisa.gov/known-exploited-vulnerabilities-catalog （catalogVersion 2026.12.09）。兩篇報導讀了主要段落；Microsoft 的公告與 Searchlight Cyber 的文章沒有打開。

### Microsoft 12 月例行更新：一次修 1,329 個 CVE，創下紀錄；Exchange 零時差漏洞 CVE-2026-145693 這個月仍沒有修

- 發生什麼事：來自 The Hacker News 2026-12-09 與 SecurityWeek 2026-12-08 的報導。Microsoft 在 12 月的 Patch Tuesday 修了 1,329 個 CVE，是歷來最多的一次。
  - The Hacker News 列的分布：Windows 811 個、Office 220 個、SQL Server 104 個、Developer Tools 78 個、SharePoint Server 43 個。另外有 197 個非 Microsoft 的 CVE，合計 1,526 個。
  - SecurityWeek 寫：這個月修的新漏洞，看起來沒有一個在修補當時已被利用。
  - 修補前就已經公開的有兩個：CVE-2026-135312（Windows Narrator，CVSS 6.8，能實際碰到機器的人可以從鎖定畫面繞過登入限制）與 CVE-2026-20961（Microsoft Entra Connect Sync，CVSS 7.2，可以從地端同步帳號的寫入權限提升到 Entra 雲端租戶的管理員）。
  - 12-08、12-09 兩天晨報寫過的 Exchange Server 零時差漏洞 CVE-2026-145693，這個月沒有修。SecurityWeek 寫：在修補出來之前，要維持 Microsoft 的緩解措施。
  - 報導另外提到 CVE-2026-139934（Azure API Management，CVSS 9.8），11 月中已經修補，之後才知道有攻擊者用它攻擊多個組織，包含挪威的能源公司。
- 受影響版本：涵蓋 Windows、Office、SQL Server、SharePoint Server、Exchange Server、Azure、Defender、.NET、Visual Studio、PowerShell 等，各產品的版本要看 Microsoft 的更新指南。
- 嚴重度：兩篇報導逐一列出分數的有 CVE-2026-142748（9.8，上一則）、CVE-2026-139934（9.8）、CVE-2026-20961（7.2）、CVE-2026-135312（6.8）。
- 是否已有修補：有，就是 12 月的例行更新。例外是 Exchange 的 CVE-2026-145693，仍只有緩解措施。
- 攻擊現況：這一批新修的漏洞修補當時沒有已知的攻擊；修補之後，上一則的 CVE-2026-142748 已經被利用。CVE-2026-145693 與 CVE-2026-139934 之前就在 CISA KEV 裡。
- 影響：和我們代理的產品沒有直接關係，所以不標成相關。對客戶有兩個實際的意思：一、數量太大，客戶的測試與上線時程會被拉長，這個月排 OpenShift 或中介軟體變更視窗時要先問 Windows 修補佔掉哪幾天；二、自建 Exchange 的客戶不要以為這個月的更新已經處理掉零時差漏洞，緩解措施要留著。有用 Entra Connect Sync 做地端與雲端帳號同步的客戶，CVE-2026-20961 要優先。
- 來源：https://thehackernews.com/2026/12/microsoft-patches-record-1329-security.html （2026-12-09）；https://www.securityweek.com/microsofts-december-patches-fix-1300-flaws-but-not-the-exchange-zero-day/ （2026-12-08）。兩篇報導讀了主要段落；Microsoft 的更新指南沒有打開。

### CVE-2026-131530：Cisco Secure Email Gateway 收到一封特製的信就可能被以 root 執行指令，已被利用，沒有替代的緩解方法

- 發生什麼事：來自 Cisco 的安全公告 cisco-sa-esa-code-inj-8zUTerfW（First Published 2026 December 9 16:00 GMT）與 CISA KEV 清單。
  - 問題在 Anti-Spam 引擎解析郵件標頭的邏輯。未經驗證的遠端攻擊者寄一封在特定 SMTP 標頭裡夾帶程式碼的信，可能在底層作業系統上以 root 權限執行指令。
  - 郵件閘道的工作就是收外面寄來的信，所以攻擊者不需要先連到管理介面，把信寄進來就可以。
- 受影響版本：Cisco Secure Email Gateway 的實體與虛擬設備，Anti-Spam 引擎早於 3.13.3-118 的版本。公告給的檢查指令是 `antispamstatus ironport` 與 `antispamstatus multiscan`。Cisco Secure Email and Web Manager 與 Cisco Secure Web Appliance 不受影響。
- 嚴重度：CVSS 基本分數 6.5，但 Cisco 自己把安全影響等級（SIR）定為 Critical，理由是可以串成完整的攻擊。看分數會低估這一則。
- 是否已有修補：有，把 Anti-Spam 引擎更新到 3.13.3-118 或之後的版本。公告寫沒有替代的緩解方法（no workarounds）。
- 攻擊現況：已被利用。Cisco PSIRT 表示已知 2026 年 12 月有實際的攻擊。CISA KEV 的加入日期是 2026-12-09，到期日是 2026-12-12。
- 影響：和我們代理的產品沒有直接關係，所以不標成相關；但 Cisco 的郵件閘道（以前叫 IronPort）在台灣金融業與公部門很常見。可以提醒客戶用上面兩個指令看引擎版本。引擎更新通常是自動下載的，離線或限制對外連線的環境可能沒有更新到，這種環境最需要確認。
- 來源：https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-esa-code-inj-8zUTerfW （2026-12-09）；https://www.cisa.gov/known-exploited-vulnerabilities-catalog （catalogVersion 2026.12.09）。Cisco 公告全文讀完。

### CVE-2026-145717：F5 BIG-IP APM 啟用 VDI profile 時，不需登入就能讓 TMM 執行攻擊者的程式碼，已列入 CISA KEV

- 發生什麼事：來自 CISA KEV 清單。F5 自己的公告 K000163963 我打開了但讀不到內文，所以這一則只寫 CISA 清單上有的內容。
  - 背景：BIG-IP 是 F5 的負載平衡與應用程式交付設備，放在網站與應用系統的最前面。APM（Access Policy Manager）是它上面的一個模組，做 SSL VPN、單一登入與存取控制。TMM（Traffic Management Microkernel）是 BIG-IP 處理所有流量的核心程序，等於設備的心臟。
  - CISA 的描述：BIG-IP APM 已啟用（provisioned），並且設定了虛擬桌面（Virtual Desktop Infrastructure，VDI）的 profile 時，未經驗證的遠端攻擊者送出特製的請求，可以讓 TMM 執行攻擊者提供的程式碼。弱點類型是 CWE-95（eval injection）。
  - 同一天 CISA 也加入了 F5 的另一個漏洞 CVE-2026-144435：F5 AI Guardrails 與 F5 AI Red Team 的伺服器端請求偽造（SSRF）。條件比較嚴：要開啟非預設的 CAI_MODERATOR_ALLOW_WORKFLOW_PRIVATE_URL 設定，而且攻擊者要先有高權限的管理帳號。到期日是 2026-12-23。F5 的公告編號是 K000163962，同樣沒有讀到內文。
- 受影響版本：CISA 的清單沒有寫版本；要看 F5 的 K000163963。
- 嚴重度：CISA 的清單沒有 CVSS 分數，F5 的公告沒有讀到，分數我無法確認。
- 是否已有修補：CISA 寫「依原廠指示套用緩解措施」；修正版本要看 F5 的公告，我沒有讀到。
- 攻擊現況：已被利用（列入 KEV 就代表 CISA 有被利用的證據）。CVE-2026-145717 的加入日期是 2026-12-09，到期日是 2026-12-12；CISA 並要求做鑑識檢查（forensic triage）。勒索軟體是否使用這一欄是 Unknown。
- 影響：和我們代理的產品沒有直接關係，所以不標成相關；但客戶環境裡 F5 很常擺在 OpenShift Route、WebSphere 與 JBoss 的前面，設備被拿下的話，後面的流量與憑證都看得到。要先問客戶兩件事：BIG-IP 有沒有啟用 APM 模組；有的話，有沒有設 VDI profile（通常是拿 BIG-IP 當 Citrix 或 VMware Horizon 的入口時才會設）。只用 LTM 做負載平衡、沒有啟用 APM 的，依 CISA 的描述不在這個條件裡。修正版本請客戶直接看 F5 的 K000163963。
- 來源：https://www.cisa.gov/known-exploited-vulnerabilities-catalog （catalogVersion 2026.12.09）。F5 的公告 https://my.f5.com/manage/s/article/K000163963 打開後讀不到內文，沒有採用任何內容；K000163962 沒有打開。

### CVE-2026-126124：Ivanti ITSM 的 CVSS 10 漏洞公開隔天，誘捕系統就看到疑似的嘗試利用

- 發生什麼事：來自 SecurityWeek 2026-12-09 的報導。Ivanti 的 IT 服務管理產品（ITSM）有一個不安全的還原序列化（insecure deserialization）漏洞 CVE-2026-126124，未經驗證的攻擊者可以遠端執行程式。
  - Previdian 的誘捕系統在漏洞公開的隔天看到一次嘗試利用，但分不出打的是這個漏洞，還是 9 月修補的 CVE-2026-12744、CVE-2026-12745（CVSS 9.8）。
  - Ivanti 表示沒有證據顯示這個漏洞已經被利用。
- 受影響版本：報導寫影響 Ivanti ITSM，包含地端部署；從修補的寫法看，地端的 2025.3、2025.4、2026.1、2026.2 都在範圍內。完整的受影響版本清單報導沒有列。
- 嚴重度：CVSS 10（報導沒有寫 CVSS 的版本）。
- 是否已有修補：有。ITSM 2026.3.1.3；地端的 2025.3、2025.4、2026.1、2026.2 另有 2026 年 11 月的安全更新。
- 攻擊現況：有疑似的嘗試利用，但無法確定是不是針對這個漏洞；原廠說沒有被利用的證據。今天不在 CISA KEV。
- 影響：和我們代理的產品沒有直接關係，所以不標成相關。Ivanti ITSM（以前的 HEAT）在台灣有企業用來做服務台與資產管理，裡面通常存著全公司的設備清單與帳號資訊。有用地端版本的客戶請對一下版號。這一則也再一次說明現在的節奏：重大漏洞公開後一天內就有人開始試。
- 來源：https://www.securityweek.com/hackers-target-ivanti-itsm-a-day-after-max-severity-flaw-comes-to-light/ （2026-12-09）。報導讀了主要段落；Ivanti 的公告沒有打開。
