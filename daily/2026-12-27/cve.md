# CVE 重大新聞｜2026-12-27

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 2 則，都沒有標【與我們的產品線相關】：iOS 的憑證驗證漏洞（AirDrop 可以被冒充），以及 CISA KEV 本週到期的四筆提醒。兩則寫出編號的 5 個 CVE 都查了 Red Hat、NVD、CISA KEV、EPSS（12/27 02:09 查）。

今天 26 項產品都沒有新的安全公告，沒有我們產品自己的 CVE 要寫。

CISA KEV 今天讀到的是 catalogVersion 2026.12.23，共 1867 筆，和昨天相同，沒有新增。

### iOS 的憑證驗證漏洞可以讓附近的人冒充機主用 AirDrop 送檔案：Apple 已在 iOS 27.3.1 修補

- 發生什麼事：The Hacker News 2026-12-25 報導：資安公司 Calif（研究員 Stefan Esser）公開一個 iOS 憑證驗證漏洞的利用方式。
  - 問題出在 Apple 自己建置的 BoringSSL：一張解析失敗的憑證會被無聲地丟掉，下一張就被當成最末端的憑證。
  - 結果是 AirDrop 用 TLS 確認對方身分的檢查可以被繞過。在附近的攻擊者可以冒充機主本人的另一臺裝置，送來的檔案會被自動接收、開啟，即使設定是「只限聯絡人」。
  - 上游的 BoringSSL 不受影響，報導說問題只在 Apple 的版本。
- 受影響版本：報導的示範用的是 iPhone 18 Pro（iOS 27.3）與 iPhone 15 Pro（iOS 27.2.1）。
  - 完整的受影響版本清單要看 Apple 的安全性公告，今天沒有打開。
- 嚴重度：GitHub 公告資料庫給 CVSS 8.1；報導說這個分數只涵蓋憑證驗證的問題本身。
  - 攻擊條件：要在附近，而且要先拿到機主帳號的憑證與已簽署的驗證紀錄（不需要私鑰）。
  - 研究人員說另外還有三個利用方式沒有公開；「可以接管裝置」的說法沒有獨立的第三方驗證。
- 是否已有修補：有。Apple 在 2026-12-21（星期一）發布 iOS 27.3.1 修補；舊裝置是 iOS／iPadOS 18.7.13。
  - 更新沒有關掉的部分（報導引述研究人員）：AirDrop 的 RSA 私鑰仍可以被 sharingd 這個程序讀到；被偷走的驗證紀錄有效期 30 天。
  - 研究人員說在 27.3.1 上還有另一個沒有通報的問題，沒有細節。
- 攻擊現況：研究人員有可用的示範；報導沒有提到實際攻擊。CISA KEV 沒有列入。
  - 封閉模式（Lockdown Mode）下會跳出確認畫面，不會自動接收。
- 影響：和我們代理的產品沒有關係；影響的是客戶與同事手上的 iPhone 與 iPad。
  - 同一個 Apple 帳號底下的裝置都要更新，不是只更新主要的那一臺。
  - 暫時不能更新的裝置，把 AirDrop 的接收設成關閉。
  - 2026-12-23 的晨報寫過 iOS 27.3.1 修的另一個漏洞（MobileBackup），是同一個更新。
- 來源：https://thehackernews.com/2026/12/researchers-exploit-ios-certificate.html （2026-12-25）。讀了報導；Apple 的安全性公告與 Calif 的原文沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-114015：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Awaiting Analysis，CISA-ADP 的 CVSS 3.1 8.1，CWE-295；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.01527，百分位 0.76196（分數日期 2026-12-26）（12/27 02:09 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 5 個 CVE 都查了 Red Hat 的 CVE 資料，1 個有資料，4 個回 404。

### CISA KEV 本週到期提醒：Chromium、Adobe Experience Manager、Grafana、Liferay 四筆的修補期限是 2026-12-30

- 發生什麼事：CISA 的已知遭利用漏洞清單（KEV）今天沒有新增（catalogVersion 2026.12.23，共 1867 筆）。這一則是提醒：2026-12-16 加入的那一批裡，有四筆的修補期限在這個星期三（2026-12-30）。
  - CVE-2024-3157：Google Chromium 的 Compositing 元件越界寫入。已經攻破 GPU 程序的遠端攻擊者，可能藉特定的操作手勢逃出沙箱。
  - CVE-2025-54249：Adobe Experience Manager 的伺服器端請求偽造（SSRF）。低權限的攻擊者可以操縱伺服器發出的請求、繞過安全控制、取得未授權的讀取。
  - CVE-2025-4123：Grafana 的跨站指令碼加開放式轉址。攻擊者可以把使用者導到放了惡意前端外掛的網站，在使用者的瀏覽器執行任意 JavaScript。
  - CVE-2024-25608：Liferay Portal 與 Liferay DXP 的開放式轉址。遠端攻擊者可以繞過轉址檢查，把使用者送到任意的外部網址。
  - 以上是 KEV 清單上的說明。2026-12-16 那一批共 22 筆，2026-12-18 的晨報寫過。
- 受影響版本：KEV 清單不寫版本；各原廠的公告今天沒有打開。
- 嚴重度：四筆的分數差很多，見下面的查證。
  - EPSS 最高的是 Grafana 那一筆（0.98810），代表模型估計它被利用的機率在所有 CVE 裡排在最前面。
  - Chromium 那一筆 NVD 評 9.6。
- 是否已有修補：KEV 的要求是依原廠指示套用緩解措施。各原廠的修補版本今天沒有逐一打開確認。
- 攻擊現況：四筆都在 KEV 上，代表 CISA 有證據顯示已被利用。四筆的「已知用於勒索軟體」欄位都是 Unknown。
- 影響：期限是對美國聯邦機關的要求，對台灣的客戶沒有約束力，可以當成修補優先順序的參考。
  - Grafana：很多監控平台都帶 Grafana。Red Hat 的 CVE 資料有這一筆（Important，7.6），代表 Red Hat 有產品帶到這個元件；哪些產品、哪些版本受影響，今天沒有打開 Red Hat 的頁面逐項看，所以這一則沒有標【與我們的產品線相關】。客戶自己裝的 Grafana 要對版本。
  - Liferay 與 Adobe Experience Manager：公部門與金融業的入口網站常見，不是我們代理的產品。
  - Chromium：2024 年的漏洞，瀏覽器有照常更新的環境早就修掉了；要注意的是內嵌舊版 Chromium 的應用程式。這是我的判斷，KEV 沒有寫。
  - 接下來的期限：2027-01-01 有 Acronis Backup 的兩筆（2026-12-20 的晨報寫過）。
- 來源：https://www.cisa.gov/known-exploited-vulnerabilities-catalog （catalogVersion 2026.12.23，四筆都是 2026-12-16 加入）。讀的是 KEV 的 JSON 清單；各原廠的公告沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2024-3157：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Analyzed，NVD 的 CVSS 3.1 9.6、CISA-ADP 的 CVSS 3.1 8.3，CWE-787；KEV：已列入（加入 2026-12-16，到期 2026-12-30，catalogVersion 2026.12.23）；EPSS：0.01891，百分位 0.80809（分數日期 2026-12-26）（12/27 02:09 查）
  - CVE-2025-54249：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Analyzed，CNA（psirt@adobe.com） 的 CVSS 3.1 6.5，CWE-918；KEV：已列入（加入 2026-12-16，到期 2026-12-30，catalogVersion 2026.12.23）；EPSS：0.28867，百分位 0.98248（分數日期 2026-12-26）（12/27 02:09 查）
  - CVE-2025-4123：Red Hat：Important，CVSS 3.1 7.6（分數狀態 verified，沒有標 draft）；NVD：Analyzed，CNA（security@grafana.com） 的 CVSS 3.1 7.6、NVD 的 CVSS 3.1 6.1，CWE-79、CWE-601；KEV：已列入（加入 2026-12-16，到期 2026-12-30，catalogVersion 2026.12.23）；EPSS：0.98810，百分位 0.99928（分數日期 2026-12-26）（12/27 02:09 查）
  - CVE-2024-25608：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Analyzed，CNA（security@liferay.com） 的 CVSS 3.1 6.1、NVD 的 CVSS 3.1 6.1，CWE-601；KEV：已列入（加入 2026-12-16，到期 2026-12-30，catalogVersion 2026.12.23）；EPSS：0.02058，百分位 0.82423（分數日期 2026-12-26）（12/27 02:09 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 5 個 CVE 都查了 Red Hat 的 CVE 資料，1 個有資料，4 個回 404。
