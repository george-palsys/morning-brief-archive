# CVE 重大新聞｜2026-12-29

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 3 則，都沒有標【與我們的產品線相關】：Apache ActiveMQ Classic 的遠端程式碼執行、Vim 開檔即執行指令、Cacti 免登入建立管理員帳號（還沒有 CVE 編號，也還沒有修正版本）。前兩則寫出編號的 2 個 CVE 都查了 Red Hat、NVD、CISA KEV、EPSS（12/29 02:18 查）。

我們產品自己的安全公告今天有一份：GCM 的 IBM 公告 node/7302797，寫在[產品動態](products.md)，那裡寫出編號的 7 個 CVE 也都查了同樣四個來源。

CISA KEV 今天讀到的是 catalogVersion 2026.12.23，共 1867 筆，和昨天相同，沒有新增。提醒：2026-12-27 寫過的四筆（Google Chromium、Adobe Experience Manager、Grafana、Liferay）修補期限是明天 2026-12-30。

### Apache ActiveMQ Classic 的 WebSocket 連接器有不需登入的遠端程式碼執行漏洞：修在 5.19.13 與 6.4.1

- 發生什麼事：The Hacker News 2026-12-28 報導：Apache ActiveMQ Classic 修補 CVE-2026-149118。
  - 條件：broker 開了 WebSocket（WS 或 WSS）連接器，而且攻擊者連得到。符合時不需要登入就能在 broker 上執行程式碼。
  - 報導說這是 ActiveMQ Classic 這一批 17 筆 CVE 紀錄裡的一筆；其他 16 筆我沒有查，不寫。
- 受影響版本：ActiveMQ Classic 5.14.0 到 5.19.12，以及 6.0.0 到 6.4.0。
  - 預設值的變化：5.19.6 與 6.2.5 隨附的設定檔裡，這個連接器是開的，埠號 61614；從 5.19.7 與 6.2.6 起，設定檔把它註解掉了。
  - 所以用舊版設定檔一路升級上來的環境，要實際看設定檔，不能只看版本。
- 嚴重度：Apache 專案評為 critical；報導說 CVE 紀錄還沒有 CVSS 分數。
  - NVD 今天的狀態是 Awaiting Analysis，沒有分數。
- 是否已有修補：有。修正版本是 5.19.13 與 6.4.1。
  - 報導沒有提到暫時措施。把 WebSocket 連接器關掉能不能當成暫時措施，報導沒有寫，我不推測。
- 攻擊現況：報導說目前沒有已知的攻擊；CISA KEV 沒有列入。
  - ActiveMQ 以前的漏洞被大量利用過，所以報導提醒不要等。這是報導的說法。
- 影響：和我們代理的產品沒有直接關係：ActiveMQ Classic 不是 IBM MQ，也不是 JBoss EAP 內建的訊息元件（那是 ActiveMQ Artemis，是另一個專案）。
  - Red Hat 的 CVE 資料今天沒有這一筆（回 404），所以 Red Hat 的產品有沒有受影響，目前沒有資料。
  - 我們代理的產品有沒有內含 ActiveMQ Classic，今天沒有查，所以這一則沒有標【與我們的產品線相關】。
  - 客戶自己用 ActiveMQ Classic 當訊息中介的不少。可以提醒：查 broker 的設定檔有沒有 ws:// 或 wss:// 的連接器、61614 埠有沒有對外。
- 來源：https://thehackernews.com/2026/12/critical-apache-activemq-flaw-allows.html （2026-12-28）。讀了報導；Apache 的公告沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-149118：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Awaiting Analysis，沒有分數，CWE-470；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.01752，百分位 0.79244（分數日期 2026-12-28）（12/29 02:18 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 9 個 CVE 都查了 Red Hat 的 CVE 資料，8 個有資料，1 個回 404。

### Vim 開啟惡意文字檔就可能執行指令：終端機版在 patch 9.2.1608 之前受影響

- 發生什麼事：The Hacker News 2026-12-28 報導：Vim 修補 CVE-2026-160591。使用者用終端機版的 Vim 打開一個動過手腳的檔案，就可能被執行指令。
  - 問題在 modeline：檔案開頭或結尾可以寫幾行設定讓 Vim 自動套用。這個漏洞讓 modeline 裡的按鍵碼繞過 'modelinestrict' 這道限制。
  - 報導說同樣的問題也可以從沙箱與 tags 檔觸發。
  - 報導提到同一批共有六個修正；另外五個的編號我沒有查，不寫。
- 受影響版本：類 Unix 系統上的終端機版 Vim，patch 9.2.1608 之前。
  - 報導說 9.2.1611 包含全部六個修正。
- 嚴重度：報導寫 CVSS 8.5（High）。NVD 今天的狀態是 Received，有一筆 CVSS 4.0 的 8.5。
  - Red Hat 評為 Important，CVSS 3.1 是 7.8（draft）。
- 是否已有修補：有。上游修在 patch 9.2.1608；要拿到全部六個修正是 9.2.1611。
  - 各 Linux 發行版的套件什麼時候更新，今天沒有逐一查。Red Hat 的 CVE 資料有這一筆，哪些產品版本受影響、有沒有修補，今天沒有打開頁面逐項看。
- 攻擊現況：報導說沒有已知的攻擊。CISA KEV 沒有列入。
- 影響：和我們代理的產品沒有直接關係，但每一臺 Linux 主機上幾乎都有 Vim，維運人員每天在用。
  - 風險情境：工程師在伺服器上用 vim 打開別人給的檔案、從網路抓下來的設定檔或紀錄檔。
  - RHEL 與 SLES 都帶 Vim。Red Hat 有這一筆的資料（Important），代表 Red Hat 有產品帶到；受影響的產品與版本今天沒有逐項看，所以這一則沒有標【與我們的產品線相關】。
  - 等套件更新之前，可以在 vimrc 關掉 modeline（`set nomodeline`）。這是 Vim 一般的設定；報導有沒有把它列為暫時措施，我沒有讀到，不當成報導的說法。
- 來源：https://thehackernews.com/2026/12/vim-flaw-can-run-commands-when-users.html （2026-12-28）。讀了報導；Vim 的公告沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-160591：Red Hat：Important，CVSS 3.1 7.8（分數狀態 draft）；NVD：Received，NVD 上的另一個來源（1ac3178b） 的 CVSS 4.0 8.5，CWE-78；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.00823，百分位 0.59189（分數日期 2026-12-28）（12/29 02:18 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 9 個 CVE 都查了 Red Hat 的 CVE 資料，8 個有資料，1 個回 404。

### Cacti 在特定 nginx 設定下可被不需登入的人建立管理員帳號：還沒有修正版本，概念驗證已公開

- 發生什麼事：The Hacker News 2026-12-28 報導：開源監控工具 Cacti 有一個不需登入就能建立管理員帳號的漏洞。
  - 條件：前面的 nginx 把請求交給 PHP-FPM 之前，沒有先檢查檔案存不存在。
  - 這個漏洞還沒有 CVE 編號，報導說目前用 GitHub 的公告編號 GHSA-qpc4-4j9q-wc9g 追蹤。
- 受影響版本：Cacti 1.2.0 到 1.2.31。1.2.31（6月15日發布）是目前最新的版本。
- 嚴重度：公告給 9.8；報導說如果把「要有那種 nginx 設定」算成門檻，是 8.1。
- 是否已有修補：還沒有修正版本。
  - 報導列的緩解做法有兩個：在 nginx 設定加上 `if (!-f $document_root$fastcgi_script_name) { return 404; }`；或在 PHP 設定 `cgi.fix_pathinfo=0`。
- 攻擊現況：概念驗證（PoC）已經公開。報導說查過公開的報告，到報導當天沒有確認的實際攻擊。
- 影響：和我們代理的產品沒有關係；Cacti 是很多機房還在用的網路監控工具。
  - 沒有 CVE 編號，所以 NVD、KEV、EPSS 都沒有資料可以查，弱點掃描工具也可能還掃不到。
  - 客戶有 Cacti 的話，先確認它是不是只在內網，再依上面兩個做法改設定。
  - 同樣的 nginx 加 PHP-FPM 設定問題不只影響 Cacti，其他 PHP 應用也可以順便檢查。這一句是我的判斷。
- 來源：https://thehackernews.com/2026/12/critical-cacti-flaw-lets-attackers.html （2026-12-28）。讀了報導；Cacti 的 GitHub 公告沒有打開。
- 查證：來源沒有 CVE 編號，這一則沒有要查的 CVE。
