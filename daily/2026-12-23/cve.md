# CVE 重大新聞｜2026-12-23

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 3 則，都沒有標【與我們的產品線相關】：Samba、Apple 27.3.1，以及 CISA KEV 本週到期的提醒。每一個寫出編號的 CVE 都查了 NVD、CISA KEV、EPSS（12/23 02:12 查）；Red Hat 的 CVE 資料只查 Red Hat 自己發布公告的 CVE。

我們產品自己的 CVE（OpenShift、CI/CD、GCM 今天的安全公告）寫在 [產品動態](products.md)，不在這裡重複。

CISA KEV 今天讀到的是 catalogVersion 2026.12.22，共 1861 筆；版本號和昨天不同（昨天是 2026.12.18），筆數相同，沒有新增。

### Samba 修補 15 個漏洞，兩個 CVSS 9.8：不用登入就能讀出記憶體裡的密碼雜湊，或在 AD 網域控制站上執行程式

- 發生什麼事：iThome 2026-12-22 的報導。Samba 在 12月17日發布更新，4.25、4.24、4.23 三條線共修 15 個漏洞，其中兩個報導寫 CVSS 9.8。
  - CVE-2026-125632：Service Control Manager 的 RPC 介面會洩漏記憶體內容。預設可以用匿名的 SMB 連線觸發，可能讀到密碼雜湊、連線金鑰、網域控制站的機器帳號密碼。
  - CVE-2026-135113：當 AD 網域控制站用時，LDAP 服務有堆積緩衝區溢位，不用登入就可能以 root 執行程式。
- 受影響版本：CVE-2026-135113 影響 4.0.0 以上、64 位元、當 AD 網域控制站用的 Samba。CVE-2026-125632 的版本範圍報導沒有逐一列，我沒有查原廠公告。
- 嚴重度：報導寫兩個都是 CVSS 9.8。NVD 上的資料和報導不一致：CVE-2026-125632 目前只有 Red Hat 給的 7.5；CVE-2026-135113 在 NVD 查不到紀錄。見下面的查證。
- 是否已有修補：有。修正版是 4.25.4、4.24.11、4.23.15。
- 攻擊現況：報導寫目前沒有看到實際攻擊。兩個都不在 CISA KEV。
- 影響：不是我們代理的產品，但客戶環境裡很常見。
  - Linux 檔案伺服器、NAS、部分儲存設備都內建 Samba；拿 Samba 當 AD 網域控制站的比較少，但 CVE-2026-125632 不需要是網域控制站。
  - RHEL 與 SLES 都內附 Samba，修正要等各發行版自己的套件更新；Red Hat 與 SUSE 的公告今天沒有查。
  - 只讀了 iThome 的報導，Samba 的原廠公告沒有打開。
- 來源：https://www.ithome.com.tw/news/181549 （2026-12-22）。讀了報導；Samba 的原廠公告沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-125632：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Awaiting Analysis，CNA（secalert@redhat.com） 的 CVSS 3.1 7.5，CWE-126；KEV：未列入（catalogVersion 2026.12.22）；EPSS：尚無分數（12/23 02:12 查）
  - CVE-2026-135113：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：查無這一筆（API 回 totalResults 0）；KEV：未列入（catalogVersion 2026.12.22）；EPSS：尚無分數（12/23 02:12 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。Red Hat 的 CVE 資料只查了 Red Hat 自己發布公告的 CVE，其餘寫「沒有查」。

### Apple 發布 27.3.1：MobileBackup 的 CVE-2026-145459 已被用於針對特定人士的攻擊

- 發生什麼事：iThome 2026-12-22 的報導。Apple 在 12月21日發布 27.3.1 版的各作業系統，距離 27.3 大約一週。iOS 27.3.1 與 iPadOS 27.3.1 修 3 個漏洞。
  - CVE-2026-145459（MobileBackup）：處理備份裡的 SQLite 資料庫時，特製的資料庫有機會讓裝置執行任意程式碼。Apple 表示已接獲被利用的通報，疑似針對執行 iOS 27.3 以前版本的 iPhone、對特定人士的高度精密攻擊。
  - CVE-2026-145443（WebKit）：通報的研究人員指出，這個漏洞在 iOS 26.6.1 修過，到 iOS 27.3 又被帶回來；Apple 沒有證實這個說法。
  - CVE-2026-114015（BoringSSL）：除了 iOS 與 iPadOS 27，Apple 也替其他多個新舊系統發了更新。
- 受影響版本：iOS 與 iPadOS 27.3.1 之前的版本。CVE-2026-114015 另外影響多個系統，修正版包括 macOS 27.3.1、26.7.5、15.8.5、14.8.10，iOS 與 iPadOS 18.7.13，以及 tvOS、watchOS、visionOS、Safari 的 27.3.1。
- 嚴重度：報導寫的分數：CVE-2026-145459 是 7.0（CISA 評）、CVE-2026-145443 是 6.5、CVE-2026-114015 是 8.1。
- 是否已有修補：有，更新到 27.3.1 或各舊系統對應的版本。
- 攻擊現況：CVE-2026-145459 已有被利用的通報（針對性攻擊）。今天讀到的 CISA KEV（catalogVersion 2026.12.22）還沒有列入。攻擊者怎麼讓系統讀到惡意資料庫，Apple 沒有說。
- 影響：不是我們代理的產品，是每個人手上的裝置。
  - 團隊成員與客戶的 iPhone、iPad、Mac 更新到 27.3.1 或對應版本。
  - 有用 MDM 管理行動裝置的客戶，可以檢查更新的涵蓋率。
  - 只讀了 iThome 的報導，Apple 的安全公告沒有打開。
- 來源：https://www.ithome.com.tw/news/181558 （2026-12-22）。讀了報導；Apple 的安全公告沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-145459：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Undergoing Analysis，CISA-ADP 的 CVSS 3.1 7.0，CWE-89；KEV：未列入（catalogVersion 2026.12.22）；EPSS：0.00355，百分位 0.30893（分數日期 2026-12-22）（12/23 02:12 查）
  - CVE-2026-145443：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Awaiting Analysis，CISA-ADP 的 CVSS 3.1 6.5，CWE-693；KEV：未列入（catalogVersion 2026.12.22）；EPSS：0.00732，百分位 0.56151（分數日期 2026-12-22）（12/23 02:12 查）
  - CVE-2026-114015：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Awaiting Analysis，CISA-ADP 的 CVSS 3.1 8.1，CWE-295；KEV：未列入（catalogVersion 2026.12.22）；EPSS：0.00885，百分位 0.61091（分數日期 2026-12-22）（12/23 02:12 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。Red Hat 的 CVE 資料只查了 Red Hat 自己發布公告的 CVE，其餘寫「沒有查」。

### CISA KEV 本週到期的 3 筆：WhatsApp 與 F5 AI Guardrails 是今天（12-23），PAN-OS 是明天（12-24）

- 發生什麼事：CISA KEV（已知遭利用漏洞清單）今天讀到的是 catalogVersion 2026.12.22，共 1861 筆；版本號換了，筆數和昨天相同，沒有新增也沒有移除。下面 3 筆的修補期限在本週，先前的晨報寫過內容，今天只重新查四個來源的數值。
  - CVE-2026-23871：Meta Platforms WhatsApp，加入 2026-12-09，到期 2026-12-23。
  - CVE-2026-144435：F5 AI Guardrails and Red Team，加入 2026-12-09，到期 2026-12-23。
  - CVE-2026-0342：Palo Alto Networks PAN-OS，加入 2026-12-10，到期 2026-12-24。
- 受影響版本：各筆不同，今天沒有重新查，以先前晨報的原文為準。
- 嚴重度：見下面各筆的查證。
- 是否已有修補：今天沒有重新查修補狀態。
- 攻擊現況：三筆都在 CISA KEV 上，表示已有人實際利用。
- 影響：到期日是美國聯邦機關的期限，對我們的客戶沒有強制力，可以當成排修補順序的參考。
  - 客戶端有 PAN-OS 防火牆的最常見，提醒客戶確認已經更新。
  - 這三項都不是我們代理的產品。
- 來源：https://www.cisa.gov/known-exploited-vulnerabilities-catalog （catalogVersion 2026.12.22）。讀的是清單的 JSON 資料。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-23871：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Analyzed，CNA（cve-assign@fb.com） 的 CVSS 3.1 3.5，CWE-918；KEV：已列入（加入 2026-12-09，到期 2026-12-23，catalogVersion 2026.12.22）；EPSS：0.02656，百分位 0.86531（分數日期 2026-12-22）（12/23 02:12 查）
  - CVE-2026-144435：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Analyzed，CNA（f5sirt@f5.com） 的 CVSS 4.0 8.5、CNA（f5sirt@f5.com） 的 CVSS 3.1 6.5，CWE-918；KEV：已列入（加入 2026-12-09，到期 2026-12-23，catalogVersion 2026.12.22）；EPSS：0.05105，百分位 0.92791（分數日期 2026-12-22）（12/23 02:12 查）
  - CVE-2026-0342：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Analyzed，CNA（psirt@paloaltonetworks.com） 的 CVSS 4.0 8.3、NVD 的 CVSS 3.1 7.5，CWE-347；KEV：已列入（加入 2026-12-10，到期 2026-12-24，catalogVersion 2026.12.22）；EPSS：0.04342，百分位 0.91702（分數日期 2026-12-22）（12/23 02:12 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。Red Hat 的 CVE 資料只查了 Red Hat 自己發布公告的 CVE，其餘寫「沒有查」。
