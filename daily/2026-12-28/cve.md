# CVE 重大新聞｜2026-12-28

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 2 則，都沒有標【與我們的產品線相關】：CISA KEV 本週到期的六筆，以及週末補看裡兩個 CVE 的重查結果。寫出編號的 8 個 CVE 都查了 Red Hat、NVD、CISA KEV、EPSS（12/28 02:11 查）。

今天 26 項產品都沒有新的安全公告，沒有我們產品自己的 CVE 要寫。我看的新聞來源（The Hacker News、SecurityWeek、iThome）在 2026-12-26 之後沒有看到新的重大 CVE 報導。

CISA KEV 今天讀到的是 catalogVersion 2026.12.23，共 1867 筆，和昨天相同；dateAdded 落在 2026-12-25 到 2026-12-28 的項目是 0 筆。

### CISA KEV 本週到期的六筆：2026-12-30 四筆（Chromium、Adobe Experience Manager、Grafana、Liferay），2027-01-01 兩筆（Acronis Backup）

- 發生什麼事：CISA 的已知遭利用漏洞清單（KEV）從上週五到今天沒有新增（catalogVersion 2026.12.23，共 1867 筆）。這一則列出修補期限落在本週一到本週五（2026-12-28 到 2027-01-01）的六筆。
  - CVE-2024-3157（2026-12-16 加入，2026-12-30 到期）：Google Chromium 的 Compositing 元件越界寫入。已經攻破 GPU 程序的遠端攻擊者，可能藉特定的操作手勢逃出沙箱。
  - CVE-2025-54249（2026-12-16 加入，2026-12-30 到期）：Adobe Experience Manager 的伺服器端請求偽造（SSRF）。低權限的攻擊者可以操縱伺服器發出的請求、繞過安全控制、取得未授權的讀取。
  - CVE-2025-4123（2026-12-16 加入，2026-12-30 到期）：Grafana 的跨站指令碼加開放式轉址。攻擊者可以把使用者導到放了惡意前端外掛的網站，在使用者的瀏覽器執行任意 JavaScript。
  - CVE-2024-25608（2026-12-16 加入，2026-12-30 到期）：Liferay Portal 與 Liferay DXP 的開放式轉址。遠端攻擊者可以繞過轉址檢查，把使用者送到任意的外部網址。
  - CVE-2026-152070（2026-12-18 加入，2027-01-01 到期）：Acronis Backup 的 cPanel 與 WHM 外掛，系統紀錄蒐集功能的授權檢查不當，可以在本機提升權限。
  - CVE-2026-152079（2026-12-18 加入，2027-01-01 到期）：Acronis Backup 的 cPanel 與 WHM 外掛，作業系統指令注入，可以在本機提升權限。
  - 以上是 KEV 清單上的說明。前四筆 2026-12-18 與 2026-12-27 的晨報寫過，後兩筆 2026-12-20 寫過。
- 受影響版本：KEV 清單不寫版本；各原廠的公告今天沒有打開。
- 嚴重度：六筆的分數差很多，見下面的查證。
  - EPSS 最高的是 Grafana 那一筆（0.98810），代表模型估計它被利用的機率在所有 CVE 裡排在最前面。
  - Chromium 那一筆 NVD 評 9.6。
  - Acronis 的兩筆，原廠自己都給 8.8（CVSS 3.0），NVD 沒有另外給分數。
- 是否已有修補：KEV 的要求是依原廠指示套用緩解措施。各原廠的修補版本今天沒有逐一打開確認。
  - Acronis 兩筆在 KEV 上附的原廠公告編號是 SEC-12765 與 SEC-12778，公告頁今天沒有打開。
- 攻擊現況：六筆都在 KEV 上，代表 CISA 有證據顯示已被利用。六筆的「已知用於勒索軟體」欄位都是 Unknown。
- 影響：期限是對美國聯邦機關的要求，對台灣的客戶沒有約束力，可以當成修補優先順序的參考。
  - Grafana：很多監控平台都帶 Grafana。Red Hat 的 CVE 資料有這一筆（Important，7.6），代表 Red Hat 有產品帶到這個元件；哪些產品、哪些版本受影響，今天沒有打開 Red Hat 的頁面逐項看，所以這一則沒有標【與我們的產品線相關】。客戶自己裝的 Grafana 要對版本。
  - Liferay 與 Adobe Experience Manager：入口網站常用的產品，不是我們代理的。
  - Chromium：2024 年的漏洞，瀏覽器有照常更新的環境早就修掉了；要注意的是內嵌舊版 Chromium 的應用程式。這是我的判斷，KEV 沒有寫。
  - Acronis Backup 的 cPanel 與 WHM 外掛：用在主機代管的環境，不是我們代理的產品。
- 來源：https://www.cisa.gov/known-exploited-vulnerabilities-catalog （catalogVersion 2026.12.23；前四筆 2026-12-16 加入，後兩筆 2026-12-18 加入）。讀的是 KEV 的 JSON 清單；各原廠的公告沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2024-3157：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Analyzed，NVD 的 CVSS 3.1 9.6、CISA-ADP 的 CVSS 3.1 8.3，CWE-787；KEV：已列入（加入 2026-12-16，到期 2026-12-30，catalogVersion 2026.12.23）；EPSS：0.01891，百分位 0.80820（分數日期 2026-12-27）（12/28 02:11 查）
  - CVE-2025-54249：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Analyzed，CNA（psirt@adobe.com） 的 CVSS 3.1 6.5，CWE-918；KEV：已列入（加入 2026-12-16，到期 2026-12-30，catalogVersion 2026.12.23）；EPSS：0.28867，百分位 0.98249（分數日期 2026-12-27）（12/28 02:11 查）
  - CVE-2025-4123：Red Hat：Important，CVSS 3.1 7.6（分數狀態 verified，沒有標 draft）；NVD：Analyzed，CNA（security@grafana.com） 的 CVSS 3.1 7.6、NVD 的 CVSS 3.1 6.1，CWE-79、CWE-601；KEV：已列入（加入 2026-12-16，到期 2026-12-30，catalogVersion 2026.12.23）；EPSS：0.98810，百分位 0.99928（分數日期 2026-12-27）（12/28 02:11 查）
  - CVE-2024-25608：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Analyzed，CNA（security@liferay.com） 的 CVSS 3.1 6.1、NVD 的 CVSS 3.1 6.1，CWE-601；KEV：已列入（加入 2026-12-16，到期 2026-12-30，catalogVersion 2026.12.23）；EPSS：0.02058，百分位 0.82432（分數日期 2026-12-27）（12/28 02:11 查）
  - CVE-2026-152070：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Analyzed，CNA（security@acronis.com） 的 CVSS 3.0 8.8，CWE-863；KEV：已列入（加入 2026-12-18，到期 2027-01-01，catalogVersion 2026.12.23）；EPSS：0.00916，百分位 0.62037（分數日期 2026-12-27）（12/28 02:11 查）
  - CVE-2026-152079：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Analyzed，CNA（security@acronis.com） 的 CVSS 3.0 8.8，CWE-78；KEV：已列入（加入 2026-12-18，到期 2027-01-01，catalogVersion 2026.12.23）；EPSS：0.03171，百分位 0.88771（分數日期 2026-12-27）（12/28 02:11 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 8 個 CVE 都查了 Red Hat 的 CVE 資料，2 個有資料，6 個回 404。

### 週末補看裡的兩個 CVE 今天重查：anacron 後門 CVE-2026-159651（Red Hat 寫明旗下產品不受影響）、iOS AirDrop 憑證漏洞 CVE-2026-114015

- 發生什麼事：這兩筆是 2026-12-26 與 2026-12-27 的晨報寫過的，摘要的「週末補看」列出了它們的編號，所以今天把 Red Hat、NVD、CISA KEV、EPSS 重查一次。沒有新的報導。
  - CVE-2026-159651：Debian 的 anacron 套件被加進後門，會以 root 執行 /tmp 裡符合特定 SHA-256 的檔案（2026-12-26 寫過）。
  - CVE-2026-114015：iOS 的憑證驗證漏洞，附近的人可以冒充機主用 AirDrop 送檔案並自動接收（2026-12-27 寫過）。
- 受影響版本：和原來寫的相同：anacron 是 Debian 的 2.3-46 到 2.3-53（含 Ubuntu 26.10 的 2.3-50ubuntu1）；iOS 的完整受影響版本清單要看 Apple 的公告，沒有打開。
  - 今天多確認的一點：Red Hat 的 CVE 資料寫明，Red Hat 出的 anacron 都不含受影響的程式，沒有 Red Hat 產品受影響。RHEL 的 anacron 功能來自 cronie 專案的 cronie-anacron，不是 Debian 的那個套件。
  - 2026-12-26 那一則寫「RHEL 受不受影響我沒有讀到結論」，今天讀了 Red Hat 的說明，結論是不受影響。
- 嚴重度：分數和前兩天相同，見下面的查證。
  - CVE-2026-159651：Red Hat 評 Moderate、7.0（分數狀態仍是 draft）；NVD 的狀態是 Received，還沒有 NVD 自己的分數。
  - CVE-2026-114015：NVD 的狀態是 Awaiting Analysis，8.1 是 CISA-ADP 給的分數；Red Hat 的 CVE 資料沒有這一筆。
- 是否已有修補：有，和原來寫的相同：anacron 2.3-53.1 把後門還原；iOS 27.3.1 與 iOS／iPadOS 18.7.13。
- 攻擊現況：兩筆今天都不在 CISA KEV（catalogVersion 2026.12.23）。沒有看到新的攻擊報導。
- 影響：都不是我們代理的產品。
  - 客戶的 RHEL 主機與以 Red Hat 映像為基底的容器不受 anacron 後門影響（依 Red Hat 的說明）。要處理的是 Debian、Ubuntu 的主機，以及以它們為基底、裝了 anacron 的映像。
  - iPhone、iPad 的建議不變：同一個 Apple 帳號底下的裝置都要更新。
- 來源：Red Hat 的 CVE 資料 https://access.redhat.com/security/cve/CVE-2026-159651 （今天讀的是它的 JSON 資料，含 Red Hat 的說明）；NVD https://nvd.nist.gov/vuln/detail/CVE-2026-114015 。原來的報導見 2026-12-26 與 2026-12-27 的 CVE 段落，今天沒有重讀。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-159651：Red Hat：Moderate，CVSS 3.1 7.0（分數狀態 draft）；NVD：Received，CNA（cve@mitre.org） 的 CVSS 3.1 7.0，CWE-506；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.00428，百分位 0.38506（分數日期 2026-12-27）（12/28 02:11 查）
  - CVE-2026-114015：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Awaiting Analysis，CISA-ADP 的 CVSS 3.1 8.1，CWE-295；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.01527，百分位 0.76209（分數日期 2026-12-27）（12/28 02:11 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 8 個 CVE 都查了 Red Hat 的 CVE 資料，2 個有資料，6 個回 404。
