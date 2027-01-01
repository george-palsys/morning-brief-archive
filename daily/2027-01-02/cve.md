# CVE 重大新聞｜2027-01-02

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 2 則，都沒有標【與我們的產品線相關】：Forgejo 的 workflow 漏洞，以及 TWCERT/CC 兩份公告的四個 CVE（內容寫在台灣段，這裡列查證結果）。寫出編號的 5 個 CVE 都查了 Red Hat、NVD、CISA KEV、EPSS（01/02 02:10 查）。

今天 26 項產品都沒有新的安全公告。

CISA KEV 今天讀到的是 catalogVersion 2026.12.31，共 1883 筆，和昨天相同，沒有新增也沒有移除。清單上今天 2027-01-02 到期的有六筆（Trellix HX Console 三筆、VMware vCenter 一筆、PaperCut 兩筆，2026-12-31 寫過），明天 2027-01-03 到期的有一筆（HaloPSA，2027-01-01 寫過）；今天只提名稱。期限是對美國聯邦機關的要求。

The Hacker News 同一篇彙整還提到 OpenSSH 10.7 修了很多錯誤，其中一些有安全上的影響；文章沒有給 CVE 編號，所以沒有另外寫成一則。OpenSSH 10.7 的後量子變動 2026-12-30 的深入主題寫過。

### Forgejo 的 CVE-2026-159194（CVSS 9.9）：攻擊者送的 workflow 能拿到 repo 的機密，12 月已被用來攻擊 Codeberg 上的 Forgejo 組織

- 發生什麼事：The Hacker News 2027-01-01 的每週彙整（ThreatsDay）其中一則。Forgejo 是開源的自架 Git 服務，內建類似 GitHub Actions 的 CI。
  - CVE-2026-159194：攻擊者提供的 workflow 可以用 pull_request_target 事件執行，而這個事件拿得到 repository 的機密（secrets）。
  - 原因依報導：pull request 可以用一個不該被接受的 Git 參照當成 base branch 來建立。
  - NVD 的說明和報導一致：Forgejo before 15.0.15 and 16.x before 17.0.5 allows execution of an attacker-supplied workflow with a pull_request_target event。
- 受影響版本：15.0.15 之前的版本，以及 16.x 到 17.0.5 之前的版本（依 NVD 的說明）。
- 嚴重度：CVSS 3.1 的 9.9，分數是 MITRE（cve@mitre.org）給的；NVD 沒有自己的分析，狀態是 Deferred。NVD 的公開日期是 2026-12-24。
- 是否已有修補：有。修正版本是 v15.0.15 與 v17.0.5。
- 攻擊現況：報導寫 2026 年 12 月已經被利用：對象是 Codeberg 上的 Forgejo 組織，動手的是一名 Forgejo 的貢獻者。Codeberg 表示沒有其他組織或使用者受影響。
  - 不在 CISA KEV（今天的清單 catalogVersion 2026.12.31）。
  - 今天的 EPSS 是 0.01204。
- 影響：Forgejo 不是我們代理的產品，CI/CD 產品線追蹤的 12 個工具裡也沒有它，所以沒有標【與我們的產品線相關】。
  - 客戶有自架 Forgejo 的，確認版本在 15.0.15 或 17.0.5 以上。Gitea 有沒有同樣的問題，報導沒有寫，今天沒有查。
  - 值得記的是類型：「外部送進來的 PR，在拿得到機密的環境裡執行」。今天新知識第二則（Nuclei 範本庫）的入口也是這一類。
  - 只讀了 The Hacker News 彙整裡的這一段與 NVD 的紀錄；Forgejo 的安全公告與 Codeberg 的說明沒有打開。
- 來源：https://thehackernews.com/2027/01/threatsday-fbi-data-breach-record.html （2027-01-01）；NVD 的 CVE-2026-159194 紀錄。讀的是彙整文章裡的這一段與 NVD API 的回應；Forgejo 的安全公告、Codeberg 的說明沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-159194：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Deferred，CNA（cve@mitre.org） 的 CVSS 3.1 9.9，CWE-843；KEV：未列入（catalogVersion 2026.12.31）；EPSS：0.01204，百分位 0.70119（分數日期 2027-01-01）（01/02 02:10 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 5 個 CVE 都查了 Red Hat 的 CVE 資料，5 個都回 404。

### TWCERT/CC 兩份公告的四個 CVE：元大證券 OneAPI 一個、哈瑪星科技 MeetingHub 三個，最高 CVSS 3.1 的 9.8

- 發生什麼事：TWCERT/CC 在 2026-12-29、2026-12-30 發布兩份漏洞公告（TVN-202612015、TVN-202612016）。兩份的內容寫在今天的[台灣 IT 重大事件](taiwan.md)，這裡只列四個編號的查證結果。
  - CVE-2026-162317：元大證券 OneAPI，加密強度不足（Inadequate Encryption Strength）。
  - CVE-2026-161467：哈瑪星科技 MeetingHub 無紙化會議系統，Sensitive Data Exposure。
  - CVE-2026-161468：哈瑪星科技 MeetingHub 無紙化會議系統，SQL Injection。
  - CVE-2026-161469：哈瑪星科技 MeetingHub 無紙化會議系統，使用固定的加密金鑰。
- 受影響版本：OneAPI v1.0.2025.0115；MeetingHub v2.1。
- 嚴重度：分數都是 TWCERT/CC 給的；NVD 的狀態都是 Received，還沒有自己的分析。
  - CVE-2026-162317：CVSS 4.0 的 8.2、CVSS 3.1 的 5.9。
  - CVE-2026-161467：CVSS 4.0 的 8.7、CVSS 3.1 的 7.5。
  - CVE-2026-161468：CVSS 4.0 的 8.7、CVSS 3.1 的 7.5。
  - CVE-2026-161469：CVSS 4.0 的 9.3、CVSS 3.1 的 9.8。
- 是否已有修補：都有。OneAPI 更新到 1.0.2026.1214；MeetingHub 更新到 v2.2（含）以後。
- 攻擊現況：兩份公告都沒有寫有沒有被利用。四個都不在 CISA KEV。
  - 今天的 EPSS：CVE-2026-162317 是 0.00273，CVE-2026-161467 是 0.00658，CVE-2026-161468 是 0.00675，CVE-2026-161469 是 0.00677。
- 影響：兩個都是台灣廠商的產品，不是我們代理的，所以沒有標【與我們的產品線相關】。對客戶的意義寫在台灣段。
- 來源：https://www.twcert.org.tw/tw/cp-132-11709-f0c00-1.html （2026-12-30）；https://www.twcert.org.tw/tw/cp-132-11634-1bfc8-1.html （2026-12-29）。讀了兩份公告全文與 NVD API 的回應；兩家廠商自己的公告沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-162317：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Received，CNA（twcert@cert.org.tw） 的 CVSS 4.0 8.2、CNA（twcert@cert.org.tw） 的 CVSS 3.1 5.9，CWE-326；KEV：未列入（catalogVersion 2026.12.31）；EPSS：0.00273，百分位 0.20178（分數日期 2027-01-01）（01/02 02:10 查）
  - CVE-2026-161467：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Received，CNA（twcert@cert.org.tw） 的 CVSS 4.0 8.7、CNA（twcert@cert.org.tw） 的 CVSS 3.1 7.5，CWE-497；KEV：未列入（catalogVersion 2026.12.31）；EPSS：0.00658，百分位 0.53069（分數日期 2027-01-01）（01/02 02:10 查）
  - CVE-2026-161468：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Received，CNA（twcert@cert.org.tw） 的 CVSS 4.0 8.7、CNA（twcert@cert.org.tw） 的 CVSS 3.1 7.5，CWE-89；KEV：未列入（catalogVersion 2026.12.31）；EPSS：0.00675，百分位 0.53833（分數日期 2027-01-01）（01/02 02:10 查）
  - CVE-2026-161469：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Received，CNA（twcert@cert.org.tw） 的 CVSS 4.0 9.3、CNA（twcert@cert.org.tw） 的 CVSS 3.1 9.8，CWE-321；KEV：未列入（catalogVersion 2026.12.31）；EPSS：0.00677，百分位 0.53942（分數日期 2027-01-01）（01/02 02:10 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 5 個 CVE 都查了 Red Hat 的 CVE 資料，5 個都回 404。
