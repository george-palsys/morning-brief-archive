# CVE 重大新聞｜2026-12-19

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 4 則，其中一則和我們的產品線有關。第一則是 CISA KEV 新增的 3 筆（PingAM、Barracuda、Drupal）。第二則是 Node.js 26 的 CVE-2026-143945（CVSS 9.8）。第三則是 VMware 一次修補 13 個漏洞，很多客戶的平台就跑在 vSphere 上，標為相關。第四則是 Apache Traffic Server 修補 39 個漏洞。四則都只讀了媒體報導，原廠的公告沒有打開。

直接影響我們產品、原廠已經發布產品公告的 CVE，寫在產品動態，這裡不重複。今天有兩批：OpenShift 4.17.62 等的 CVE-2026-140094、CVE-2026-133354 等，見 [產品動態](products.md) 第一則；NKP 的 CVE-2026-123007、CVE-2026-123633、CVE-2026-139281，見第四則。

CISA KEV 今天讀到的是 catalogVersion 2026.12.17，共 1853 筆，比昨天讀到的 1850 筆多 3 筆，寫在第一則。

提醒一筆到期日：CVE-2026-0342（Palo Alto Networks PAN-OS）的 KEV 到期日是 2026-12-24。

### CISA KEV 在 2026-12-17 新增 3 筆：Ping Identity PingAM（CVE-2026-133146）、Barracuda Email Security Gateway（CVE-2026-151754）、Drupal core（CVE-2026-154269），到期日都是 2026-12-20；同時移除 2 筆

- 發生什麼事：CISA 的 KEV（已知被利用的漏洞清單）今天讀到的是 catalogVersion 2026.12.17，共 1853 筆，比昨天讀到的 1850 筆多 3 筆。三筆的到期日都是 2026-12-20。細節來自 The Hacker News Dec 18, 2026 與 SecurityWeek 2026-12-18 的報導。
  - CVE-2026-133146，Ping Identity PingAM（身分驗證與單一登入的伺服器）：報導寫 CVSS 9.5。攻擊者可以註冊一個和系統保留身分同名的使用者名稱。條件是自行架設、沒有做過強化設定、而且在最上層的 realm 開放使用者自助註冊。
  - CVE-2026-133146 受影響的版本，報導列的是 7.0.0 到 7.0.2、7.1.0 到 7.1.4、7.2.0 到 7.2.2、7.3.0 到 7.3.3、7.4.0 到 7.4.2、7.5.0 到 7.5.3、8.0.0 到 8.0.2、8.1.0 到 8.1.1。報導寫沒有公開確認的修正版，原廠的公告要登入才看得到。
  - CVE-2026-151754，Barracuda Email Security Gateway（郵件安全閘道設備）：報導寫 CVSS 9.2。不用帳號就能從網頁管理介面注入作業系統指令，以 root 執行。報導寫 Barracuda 在 12 月 11 日確認，五天後推出修正並自動派送；韌體 9.1.x 以及更舊的設備收不到自動修正，要先升級。報導引用 Censys 的數字，網路上大約有 3,400 台這種設備。
  - CVE-2026-154269，Drupal core：JSON:API 模組少了授權檢查。The Hacker News 寫 CVSS 5.3。報導寫修補釋出的同一天就出現攻擊；修正版涵蓋 Drupal 11、12，以及 10.6.24。報導寫這個漏洞是用 Anthropic 的開源掃描工具找到的。
  - 移除的 2 筆：The Hacker News 寫 CISA 把 CVE-2026-80325 與 CVE-2026-80326（Ping Identity PingIDM）從 KEV 拿掉。拿掉的原因我沒有讀到。
- 受影響版本：PingAM 7.0.0 到 8.1.1 的上述各版；Barracuda Email Security Gateway（韌體 9.1.x 以及更舊的要手動升級）；Drupal 10、11、12 在修正版之前的版本，報導我讀到的部分只寫出 10.6.24 這一個版號。
- 嚴重度：CVE-2026-133146：9.5；CVE-2026-151754：9.2；CVE-2026-154269：5.3。都是報導引用的分數，沒有寫 CVSS 版本。
- 是否已有修補：Barracuda 與 Drupal 有修正；PingAM 報導寫沒有公開確認的修正版。
- 攻擊現況：三筆都已被實際利用，CISA KEV 在 2026-12-17 收錄。
- 影響：三個產品都不是我們代理的，沒有直接的漏洞關係。對我們有兩個用處。
  - PingAM 這一筆：客戶用 PingAM 做單一登入的，我們的產品（例如 OpenShift、Vault、Concert 的登入）可能就接在它後面。身分來源被冒用，後面接的系統都會受影響。到客戶端做整合時，可以問一句對方的 PingAM 有沒有開放自助註冊。
  - Drupal 這一筆的分數只有 5.3，卻在修補當天就被利用並進了 KEV。對客戶說明「排修補順序不能只看 CVSS 分數，要看有沒有被利用」時，這是一個現成的例子；今天新知識第三則的 CWE Top 25 也是同一個方向。
  - KEV 的到期日是對美國聯邦機關的要求，對台灣的客戶沒有約束力，但金融業稽核常拿它當參考。
  - 只讀了媒體報導與 CISA 的清單，三家原廠的公告都沒有打開。
- 來源：https://www.cisa.gov/known-exploited-vulnerabilities-catalog （catalogVersion 2026.12.17）；https://thehackernews.com/2026/12/cisa-flags-21-flaws-under-active-attack.html （Dec 18, 2026）；SecurityWeek 2026-12-18 的三篇報導（Ping Identity、Barracuda、Drupal 各一篇，網址沒有記下來）。讀了 CISA 清單的筆數與新增的三筆、The Hacker News 的報導全文、SecurityWeek 三篇的重點；三家原廠的公告沒有打開。

### CVE-2026-143945 Node.js 26：JSON.parse 在 V8 裡的 use-after-free（CVSS 9.8），修正版 26.15.1；Node.js 22 與 24 不受影響

- 發生什麼事：來自 The Hacker News Dec 17, 2026 的報導。CVE-2026-143945 是 Node.js 26 內建的 JavaScript 引擎 V8 在處理 JSON.parse 時的記憶體錯誤（use-after-free，用到已經釋放的記憶體）。JSON.parse 是幾乎每一支 Node.js 服務收到請求都會呼叫的函式。
  - 受影響的版本：Node.js 26.x 在 26.15.1 之前的所有版本；27 的 alpha 版到 27.0.0-alpha.0.3.0 為止，修在 27.0.0-alpha.0.4.0。
  - 不受影響：報導寫 Node.js 22 與 24 不受影響。
  - 分數：OpenJS 評 CVSS 9.8。
  - 能做到什麼程度：研究人員示範過一次遠端執行程式，但條件很窄，報導列的是：服務會把收到的內容原樣回傳、執行檔剛好是 26.15.0 那一版、前面沒有反向代理。報導寫前面放一層 nginx 就擋住了那一次示範。
  - 報導寫目前沒有已知的攻擊，也不在 CISA KEV 裡。
  - 發現者：報導寫是 Tyler Nighswander 與 Claude 以及 Anthropic Research。
- 受影響版本：Node.js 26.x 在 26.15.1 之前的版本；27.0.0-alpha.0.3.0 以及更早的 alpha 版。Node.js 22 與 24 不受影響。
- 嚴重度：CVSS 9.8（OpenJS 評，The Hacker News 引用，沒有寫 CVSS 版本）。
- 是否已有修補：有。Node.js 26.15.1；alpha 版是 27.0.0-alpha.0.4.0。
- 攻擊現況：報導寫沒有已知的攻擊；有一次在特定條件下成功的遠端執行示範。不在 CISA KEV 裡。
- 影響：客戶自己開發的系統有用 Node.js 26 的才受影響；我們代理的產品裡哪些元件內含 Node.js 26，今天沒有查，各原廠也還沒有看到公告。
  - 客戶用 Black Duck SCA 掃容器映像，接下來幾天含 Node.js 26 的映像會多出這一筆 9.8。先知道兩件事可以回答客戶：修正版是 26.15.1；還在 22 或 24 這兩條線的不受影響。
  - 報導裡「前面有 nginx 就擋住了示範」不能當成緩解措施轉述給客戶，那只是那一次示範的結果，不是原廠的建議。
  - 只讀了媒體報導，Node.js 的發行公告沒有打開。
- 來源：https://thehackernews.com/2026/12/critical-nodejs-26-jsonparse-flaw-could.html （Dec 17, 2026）。讀了報導全文；Node.js 的發行公告沒有打開。

### 【與我們的產品線相關】VMware：Broadcom 一次修補 13 個漏洞，其中 CVE-2026-149556（9.3）可以從虛擬機跳到 ESX 主機；另有 vCenter 的 CVE-2026-149565（8.8）

- 發生什麼事：來自 The Hacker News Dec 18, 2026 的報導。Broadcom 為 VMware 的 ESX、Workstation、Fusion、vCenter 等產品修補 13 個漏洞，其中幾個可以讓虛擬機裡的攻擊者跑到外面的主機上（VM escape）。
  - CVE-2026-149556（9.3）：虛擬顯示卡 SVGA 的問題，影響 ESX、Workstation、Fusion。條件是攻擊者在虛擬機裡有本機管理員權限，而且那台虛擬機有開 3D 繪圖。
  - CVE-2026-149557（9.3）：共用資料夾（9PFS）的問題，影響 Workstation 與 Fusion。
  - CVE-2026-149558（9.3）：虛擬網卡 VMXNET3 的問題，影響 Workstation 與 Fusion。
  - 另外三個報導有寫分數的：CVE-2026-149568（8.8）、CVE-2026-149559（8.1，HGFS）、CVE-2026-149565（8.8，vCenter 的 SMB 備份功能有指令注入）。
  - 修正版，報導列的是：ESXi-9.1.2.0-25946735、ESXi-9.0.2.0200-25953133、ESXi80U3m-25926933、VCF 5.x 的 5.2.5、VCF 9.1 的 9.1.2.0100、vCenter 8.0 U3n、Workstation 與 Fusion 的 26H2、VMRC 13.1.2。報導寫 VCF 9.0 的修補還在等。
  - 13 個裡面其餘 7 個的編號我沒有記下來。報導有沒有寫攻擊現況，我沒有讀到。
- 受影響版本：VMware ESX（ESXi）、Workstation、Fusion、vCenter、VCF、VMRC 在上述修正版之前的版本。確切的版本清單要看 Broadcom 的公告。
- 嚴重度：最高 9.3（CVE-2026-149556、CVE-2026-149557、CVE-2026-149558）。The Hacker News 引用，沒有寫 CVSS 版本。
- 是否已有修補：大部分有，見上面的修正版清單；VCF 9.0 的修補報導寫還在等。
- 攻擊現況：報導我讀到的部分沒有寫攻擊現況。
- 影響：很多客戶的 OpenShift、RKE2 節點，以及我們裝的 WebSphere、JBoss、Vault 都是跑在 vSphere 的虛擬機上，底層主機的漏洞會影響到上面所有的東西。
  - 三個 9.3 裡只有 CVE-2026-149556 影響 ESX，而且要虛擬機有開 3D 繪圖。伺服器用途的虛擬機通常不會開，但 VDI 或有圖形工作站的環境會。客戶要自己確認。
  - vCenter 那一個（CVE-2026-149565）和 SMB 備份功能有關，確切的觸發條件報導我讀到的部分沒有寫。
  - 客戶如果要更新 ESXi，上面的 OpenShift 或 RKE2 節點要先 drain 再輪流重開。我們有 POC 或安裝行程排在客戶更新期間的，要先和客戶確認時間。
  - 只讀了媒體報導，Broadcom 的公告沒有打開。
- 來源：https://thehackernews.com/2026/12/four-critical-vmware-flaws-could-enable.html （Dec 18, 2026）。讀了報導裡的 CVE、分數與修正版；Broadcom 的公告沒有打開。

### Apache Traffic Server 一次修補 39 個漏洞，兩個在 CVSS 3.1 是 10.0（CVE-2026-150577、CVE-2026-150543）；修正版 9.2.17 與 10.2.2

- 發生什麼事：來自 The Hacker News Dec 18, 2026 的報導。Apache Traffic Server（ATS，開源的反向代理與快取伺服器，常用在 CDN 與大型網站前端）發布新版，一次修補 39 個漏洞。
  - 修正版：9.2.17 與 10.2.2。
  - CVE-2026-150577 與 CVE-2026-150543：報導寫用 CVSS 3.1 算是 10.0，用 CVSS 4.0 算是 7.8。同一個漏洞兩種算法差這麼多，報導有特別提。
  - CVE-2026-150536：報導寫的分數是 9.3 與 9.2 兩個，哪一個對應哪一版 CVSS，我沒有記清楚。
  - 報導另外點名 CVE-2026-150582，分數我沒有記下來。
  - 報導寫目前沒有被利用的跡象。
- 受影響版本：Apache Traffic Server 9.2 線在 9.2.17 之前、10 線在 10.2.2 之前的版本。
- 嚴重度：CVE-2026-150577、CVE-2026-150543：CVSS 3.1 是 10.0，CVSS 4.0 是 7.8（The Hacker News 引用）。
- 是否已有修補：有。9.2.17 與 10.2.2。
- 攻擊現況：報導寫沒有被利用的跡象。
- 影響：我們代理的產品沒有用到 Apache Traffic Server，客戶環境裡也不常見，直接影響小。值得記的是那兩個分數：同一個漏洞在 CVSS 3.1 是 10.0、在 CVSS 4.0 是 7.8。客戶的修補規定如果寫「9.0 以上幾天內修完」，用哪一版 CVSS 就會得到不同的結論。Black Duck 與 NeuVector 的報表上兩種分數都可能出現，交付文件與報告裡寫分數時要標明版本。只讀了媒體報導，Apache 的公告沒有打開。
- 來源：https://thehackernews.com/2026/12/apache-traffic-server-patches-39.html （Dec 18, 2026）。讀了報導裡的修正版與點名的四個 CVE；Apache 的公告沒有打開。

