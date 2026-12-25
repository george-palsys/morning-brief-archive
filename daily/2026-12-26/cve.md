# CVE 重大新聞｜2026-12-26

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 3 則，都沒有標【與我們的產品線相關】：Debian 與 Ubuntu 的 anacron 套件被放後門、Adminer 登入前可執行程式的漏洞、PaperCut 的零時差漏洞遭利用。三則裡只有第一則有 CVE 編號，查了 Red Hat、NVD、CISA KEV、EPSS（12/26 02:12 查）；另外兩則來源沒有 CVE 編號，沒有東西可以查。

我們產品自己的 CVE（Instana 自架版公告裡 IBM 寫 9.8 的六個）寫在 [產品動態](products.md)，不在這裡重複。

CISA KEV 今天讀到的是 catalogVersion 2026.12.23，共 1867 筆，和昨天相同，沒有新增。昨天寫的四筆（Quantum CatDV 兩筆、Movable Type 兩筆）修補期限是今天（2026-12-26），編號見昨天的晨報。

### Debian 與 Ubuntu 的 anacron 套件被放了後門（CVE-2026-159651）：2.3-46 到 2.3-53 受影響，會以 root 執行 /tmp 裡的特定檔案

- 發生什麼事：The Hacker News 2026-12-25 的報導（標題寫是 Google 發現的）。Debian 的 anacron 套件（補跑錯過的排程工作的工具）被加進一段後門：它會把 /tmp 底下一個約 4 KB、SHA-256 符合特定值的檔案，用 root 身分執行。
  - 報導寫這段程式是 2025-12-16 的一個 commit 加進去的，在套件裡待了大約一年。
  - 要利用需要先有本機存取權（能在 /tmp 放檔案），所以這是提權用的後門，不是從網路直接打進來的入口。
- 受影響版本：Debian 的 anacron 2.3-46 到 2.3-53；報導另外點名 Ubuntu 26.10 裡的 2.3-50ubuntu1。
- 嚴重度：報導寫 CVSS 7.0。Red Hat 的 CVE 資料評 Moderate、7.0（分數狀態 draft）。見下面的查證。
- 是否已有修補：有。2.3-53.1 把那段程式還原。
- 攻擊現況：報導沒有寫有實際攻擊；不在 CISA KEV。EPSS 是 0.00176。
- 影響：不是我們代理的產品；影響的是跑 Debian、Ubuntu 的主機與以它們為基底的容器映像。
  - 客戶的 RHEL 主機：RHEL 的 anacron 來自 cronie 套件，和 Debian 的 anacron 套件是不同的來源。Red Hat 有這個 CVE 的資料頁，但 RHEL 受不受影響我沒有讀到結論，不替它下判斷。
  - 容器這一側：用 Debian、Ubuntu 當基底的映像，如果裝了 anacron 才受影響；多數精簡映像不會裝。Black Duck SCA、NeuVector 的映像掃描在資料庫收錄後應該對得到這個 CVE，今天沒有驗證。
  - 這是又一個「後門藏在發行版套件維護流程裡」的例子，和 2024 年的 xz 事件是同一類。後半句是我的比較，不是報導的內容。
  - 只讀了 The Hacker News 的報導與 Red Hat 的 CVE 資料；Debian 的安全公告沒有打開。
- 來源：https://thehackernews.com/2026/12/google-uncovers-linux-backdoor-hidden.html （2026-12-25）；Red Hat 的 CVE 資料 https://access.redhat.com/security/cve/CVE-2026-159651 。讀了報導與 CVE 資料；Debian 的安全公告沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-159651：Red Hat：Moderate，CVSS 3.1 7.0（分數狀態 draft）；NVD：Received，CNA（cve@mitre.org） 的 CVSS 3.1 7.0，CWE-506；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.00176，百分位 0.07054（分數日期 2026-12-25）（12/26 02:12 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 7 個 CVE 都查了 Red Hat 的 CVE 資料，7 個都有資料。

### 資料庫管理工具 Adminer 修正不用登入就能執行程式的漏洞（維護者評 9.8，沒有 CVE 編號）：要更新到 6.3.4

- 發生什麼事：The Hacker News 2026-12-25 的報導。Adminer 是單一 PHP 檔的資料庫管理工具，常被放在網站目錄下當臨時的管理介面。6.3.4 修正一個登入前就能觸發的遠端程式碼執行漏洞。
  - 這個漏洞沒有 CVE 編號，GitHub 的公告編號是 GHSA-ppcf-545x-q33p。
  - 同一版也修了另一個公告 GHSA-g58q-jvwr-x3pg。
- 受影響版本：6.3.3 以前的所有版本。
  - 要成立有幾個條件：PHP 有載入 pdo_pgsql、主機可以對外連線、暫存目錄可以執行檔案、OpenSSL 是 3.x 而且可用 engine 機制。
- 嚴重度：維護者自己評 9.8。沒有 CVE，所以 NVD、EPSS、KEV 都沒有對應的紀錄可以查。
- 是否已有修補：有，6.3.4。報導寫到 12月25日 15:30（UTC）左右，官方 Docker 映像的 latest 仍是 6.3.2，還沒有跟上。
- 攻擊現況：公告裡附了概念驗證（PoC）；報導寫沒有看到實際攻擊。
- 影響：不是我們代理的產品，但它很容易被遺忘在主機上。
  - 客戶的網站主機、測試機上有沒有留著 adminer.php，可以順手找一次；找到就更新或移除。
  - 用官方 Docker 映像的，latest 還是舊版，要自己確認映像裡的版本，不能只看標籤。
  - 沒有 CVE 的漏洞，靠 CVE 比對的掃描工具可能對不到；要用版本號或 GHSA 編號查。
  - 只讀了 The Hacker News 的報導，GitHub 的公告沒有打開。
- 來源：https://thehackernews.com/2026/12/adminer-fixes-critical-pre-auth-rce.html （2026-12-25）。讀了報導；GitHub 的公告沒有打開。
- 查證：來源沒有 CVE 編號，這一則沒有要查的 CVE。

### 列印管理軟體 PaperCut NG/MF 有零時差漏洞正被利用，還沒有 CVE 編號；修補版 26.0.8 與 25.0.15 預定 12月28日釋出

- 發生什麼事：The Hacker News 2026-12-24 的報導（iThome 也有報導）。PaperCut 警告 NG 與 MF 兩個產品有漏洞正在被攻擊；標題寫攻擊程式看起來是 AI 產生的。漏洞還沒有 CVE 編號。
- 受影響版本：報導寫的是 PaperCut NG 與 MF；確切的版本範圍我沒有記下來，不寫。
- 嚴重度：還沒有 CVE 編號與分數，NVD、EPSS、KEV 都沒有紀錄可以查。
- 是否已有修補：還沒有。修補版 26.0.8 與 25.0.15 預定在 2026-12-28 23:00（UTC）釋出，換算臺灣時間是 12月29日早上 7 點。
  - 24 版與更早的版本不會有回補的修正。
  - 修補出來之前，PaperCut 的建議是不要讓伺服器從網際網路連得到。公告附了入侵指標（IoC）清單。
- 攻擊現況：已遭利用，PaperCut 自己證實。
- 影響：不是我們代理的產品，但 PaperCut 在學校、公部門與企業的列印管理很常見，2023 年也有過被勒索軟體集團大量利用的漏洞（那一次的編號今天沒有查，不寫）。
  - 客戶有 PaperCut 的：今天就確認伺服器有沒有對網際網路開放，有的話先擋掉；12月29日修補出來後排更新。
  - 還在 24 版以前的要升級到有修補的版本線。
  - 只讀了 The Hacker News 的報導，PaperCut 的公告沒有打開。
- 來源：https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html （2026-12-24）；https://www.ithome.com.tw/news/181677 。讀了 The Hacker News 的報導；PaperCut 的公告沒有打開。
- 查證：來源沒有 CVE 編號，這一則沒有要查的 CVE。
