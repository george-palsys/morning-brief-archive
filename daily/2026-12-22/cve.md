# CVE 重大新聞｜2026-12-22

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 3 則，都沒有標【與我們的產品線相關】：SonicWall SMA 1000、ServiceNow AI Platform，以及 CISA KEV 本週到期的提醒。每一個寫出編號的 CVE 都查了 NVD、CISA KEV、EPSS（12/22 02:18 查）；Red Hat 的 CVE 資料只查 Red Hat 自己發布公告的 CVE。

我們產品自己的 CVE（OpenShift、Instana、Concert、GCM 今天的安全公告）寫在 [產品動態](products.md)，不在這裡重複。

CISA KEV 今天讀到的是 catalogVersion 2026.12.18，共 1861 筆，和昨天讀到的相同，沒有新增。

### SonicWall SMA 1000 的管理介面可以繞過身分驗證（CVE-2026-152654，CVSS 9.8）：已出現疑似利用的嘗試，修正版 12.4.3-04052

- 發生什麼事：iThome 2026-12-21 與 The Hacker News 2026-12-18 的報導。SonicWall 在 12月17日發布公告：SMA 1000 系列（遠端存取用的 SSL VPN 設備）管理主控台的 REST API 有身分驗證繞過的漏洞，編號 CVE-2026-152654。
  - 影響的型號：SMA 6210、SMA 7210、SMA 8200v。
  - 報導寫 SonicWall 已經看到疑似利用的嘗試；到 2026-12-18 為止，沒有確認任何客戶被入侵。
  - 要查的跡象（報導列的）：從外部打到管理 API 的請求、不明的設定匯出、SSH 設定被改、不認得的 authorized_keys、root 的 SSH 登入、新的帳號或排程工作。
  - 通報者是 Anthropic 的 Vlad Stolyarov。
- 受影響版本：韌體 12.4.x：12.4.3-03670（platform-hotfix）與更舊的版本。不受影響：12.5.0-03082 與 12.5 系列，以及 SMA 100 系列。
- 嚴重度：報導寫 CVSS 9.8。
- 是否已有修補：有。12.4.3-04052（platform-hotfix）。
- 攻擊現況：有疑似利用的嘗試，沒有確認的入侵（到 2026-12-18）。今天查 CISA KEV，沒有列入。
- 影響：SonicWall 不是我們代理的產品。客戶端有 SMA 1000 的話，是對外的設備，要優先處理。
  - 先更新到 12.4.3-04052。
  - 來不及更新的緩解方法（報導寫的）：在前面的防火牆或 ACL 限制 TCP 8443 只給受信任的管理網段；擋掉或限制 SSH 的 TCP 22；不要只靠設備自己的 SSH 設定。
  - 管理介面不該對網際網路開放，這是所有 VPN 設備共通的做法。
  - 只讀了兩篇報導，SonicWall 的公告原文沒有打開。
- 來源：https://www.ithome.com.tw/news/181526 （2026-12-21）；https://thehackernews.com/2026/12/sonicwall-warns-of-suspected.html （2026-12-18）。讀了兩篇報導；SonicWall 的公告原文沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-152654：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Awaiting Analysis，CISA-ADP 的 CVSS 3.1 9.8，CWE-288；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.01991，百分位 0.81772（分數日期 2026-12-21）（12/22 02:18 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。Red Hat 的 CVE 資料只查了 Red Hat 自己發布公告的 CVE，其餘寫「沒有查」。

### ServiceNow AI Platform 的沙箱逃逸（CVE-2026-138442，CVSS 9.3）：不用登入就能執行任意程式，修補前已有少量利用

- 發生什麼事：The Hacker News 2026-12-18 的報導。ServiceNow 修補 AI Platform 的三個漏洞，最嚴重的是 CVE-2026-138442：沙箱逃逸，不用通過身分驗證就能執行任意程式。
  - ServiceNow 的說法（原文）：「ServiceNow detected limited exploitation of this vulnerability prior to remediation」，也就是修補之前已經有少量的利用。
  - 另外兩個：CVE-2026-133518（存取控制，6.9）與 CVE-2026-129922（XSS，8.7）。
  - ServiceNow 代管的執行個體已經更新；自架的客戶要自己更新。
- 受影響版本：報導列的是修正版，沒有另外列受影響的版本範圍：Zurich 是 Patch 12a W48，以及 W46 之後的 Patch 12、12m、12a、13；Australia 是 Patch 5b W48、Patch 5c、Patch 9，以及 W46 之後的 Patch 5a、5b、6、6m、7、8；Brazil 是 W46 之後的 Patch 2 與 Patch 2m。
- 嚴重度：報導寫 CVE-2026-138442 是 9.3，CVE-2026-129922 是 8.7，CVE-2026-133518 是 6.9。NVD 上這三個分數都是 CVSS 4.0，由 ServiceNow 給的。
- 是否已有修補：有，版本見上。代管的執行個體已經更新。
- 攻擊現況：CVE-2026-138442 在修補前已有少量利用（ServiceNow 自己的說法）。今天查 CISA KEV，三個都沒有列入。
- 影響：ServiceNow 不是我們代理的產品，但金融業與公部門客戶用它做 IT 服務管理的不少，裡面有資產清單與工單。
  - 用 ServiceNow 代管服務的客戶：報導寫已經更新，請客戶向 ServiceNow 確認自己的執行個體。
  - 自架的客戶：對照上面的修正版更新。
  - 我們的產品（例如 Concert、Instana、Turbonomic）有和 ServiceNow 整合時，整合用的帳號權限要確認是最小權限。這三個漏洞會不會影響到整合用的憑證，報導沒有寫。
  - 只讀了 The Hacker News 的報導，ServiceNow 的公告原文沒有打開。
- 來源：https://thehackernews.com/2026/12/critical-servicenow-ai-platform-bug.html （2026-12-18）。讀了報導；ServiceNow 的公告原文沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-138442：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Awaiting Analysis，CNA（psirt@servicenow.com） 的 CVSS 4.0 9.3，CWE-470；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.01582，百分位 0.76908（分數日期 2026-12-21）（12/22 02:18 查）
  - CVE-2026-133518：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Awaiting Analysis，CNA（psirt@servicenow.com） 的 CVSS 4.0 6.9，CWE-306；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.01005，百分位 0.64767（分數日期 2026-12-21）（12/22 02:18 查）
  - CVE-2026-129922：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Awaiting Analysis，CNA（psirt@servicenow.com） 的 CVSS 4.0 8.7，CWE-79；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.00914，百分位 0.61918（分數日期 2026-12-21）（12/22 02:18 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。Red Hat 的 CVE 資料只查了 Red Hat 自己發布公告的 CVE，其餘寫「沒有查」。

### CISA KEV 本週到期的 3 筆：WhatsApp 與 F5 AI Guardrails 是 12-23，PAN-OS 是 12-24

- 發生什麼事：CISA KEV（已知遭利用漏洞清單）今天讀到的仍是 catalogVersion 2026.12.18，共 1861 筆，沒有新增。下面 3 筆的修補期限在本週，先前的晨報寫過內容，今天只重新查四個來源的數值。
  - CVE-2026-23871：Meta Platforms WhatsApp，加入 2026-12-09，到期 2026-12-23。
  - CVE-2026-144435：F5 AI Guardrails and Red Team，加入 2026-12-09，到期 2026-12-23。
  - CVE-2026-0342：Palo Alto Networks PAN-OS，加入 2026-12-10，到期 2026-12-24。
  - Mitel MiCollab 與 MiVoice 的 8 筆昨天（2026-12-21）已經到期。
- 受影響版本：各筆不同，今天沒有重新查，以先前晨報的原文為準。
- 嚴重度：見下面各筆的查證。
- 是否已有修補：今天沒有重新查修補狀態。
- 攻擊現況：三筆都在 CISA KEV 上，表示已有人實際利用。
- 影響：到期日是美國聯邦機關的期限，對我們的客戶沒有強制力，可以當成排修補順序的參考。
  - 客戶端有 PAN-OS 防火牆的最常見，提醒客戶確認已經更新。
  - 這三項都不是我們代理的產品。
- 來源：https://www.cisa.gov/known-exploited-vulnerabilities-catalog （catalogVersion 2026.12.18）。讀的是清單的 JSON 資料。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-23871：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Analyzed，CNA（cve-assign@fb.com） 的 CVSS 3.1 3.5，CWE-918；KEV：已列入（加入 2026-12-09，到期 2026-12-23，catalogVersion 2026.12.18）；EPSS：0.02656，百分位 0.86516（分數日期 2026-12-21）（12/22 02:18 查）
  - CVE-2026-144435：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Analyzed，CNA（f5sirt@f5.com） 的 CVSS 4.0 8.5、CNA（f5sirt@f5.com） 的 CVSS 3.1 6.5，CWE-918；KEV：已列入（加入 2026-12-09，到期 2026-12-23，catalogVersion 2026.12.18）；EPSS：0.05105，百分位 0.92782（分數日期 2026-12-21）（12/22 02:18 查）
  - CVE-2026-0342：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Analyzed，CNA（psirt@paloaltonetworks.com） 的 CVSS 4.0 8.3、NVD 的 CVSS 3.1 7.5，CWE-347；KEV：已列入（加入 2026-12-10，到期 2026-12-24，catalogVersion 2026.12.18）；EPSS：0.04342，百分位 0.91691（分數日期 2026-12-21）（12/22 02:18 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。Red Hat 的 CVE 資料只查了 Red Hat 自己發布公告的 CVE，其餘寫「沒有查」。
