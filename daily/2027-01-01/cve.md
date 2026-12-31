# CVE 重大新聞｜2027-01-01

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 2 則，都沒有標【與我們的產品線相關】：CISA KEV 新增一筆 HaloPSA 的漏洞（Halo2Shell），以及 Ubiquiti 修補 UniFi OS 的 10 個漏洞。這兩則寫出編號的 5 個 CVE 都查了 Red Hat、NVD、CISA KEV、EPSS（01/01 02:11 查）。

我們產品自己的安全公告今天有六份：Instana 一份、Concert 四份、Bob 一份，寫在[產品動態](products.md)，那裡寫出編號的 9 個 CVE 也都查了同樣四個來源。

CISA KEV 今天讀到的是 catalogVersion 2026.12.31，共 1883 筆，比昨天（2026.12.30，1882 筆）多 1 筆，2026-12-31 加入。

### CISA KEV 新增一筆 HaloPSA 的 CVE-2026-160777（Halo2Shell）：不用登入就能拿到管理權限，期限只有三天，1月3日到期

- 發生什麼事：CISA 的已知遭利用漏洞清單（KEV）今天讀到 catalogVersion 2026.12.31，共 1883 筆，比昨天（2026.12.30，1882 筆）多 1 筆，沒有移除的。新增的是 Halo Service Solutions 的 HaloPSA（給 IT 服務商用的工單與服務管理軟體）。
  - CVE-2026-160777：2026-12-31 加入，期限 2027-01-03。KEV 的分類是「Authentication Bypass Using an Alternate Path or Channel」。
  - KEV 的說明：/api/Tickets 這個端點讓不用登入的攻擊者使用原本只給受信任來源的工單匯入功能，以 HaloPSA 的資料庫帳號執行攻擊者控制的 SQL 操作。可以建立有管理員權限的 API 應用程式、重設管理員密碼、刪除工單。
  - The Hacker News 的報導把整串手法叫做 Halo2Shell（研究人員 Sean Bales 在 2026-12-28 公開）：對 /api/Tickets 送幾個不用登入的請求拿到管理員的 API 金鑰；再用 /api/EmailStore 寫檔案；最後用 /api/EmailTemplate/preview 執行，在 Windows 伺服器上跑指令。
  - 報導提到的第二個漏洞是 CVE-2026-160778：不用登入的 /api/kbarticle/vote 端點缺少授權檢查。這一筆不在 KEV。
- 受影響版本：報導與 KEV 都沒有讓我讀到受影響的版本範圍，不寫。Halo 的公告今天沒有打開。
- 嚴重度：兩筆的分數都來自 VulnCheck（通報的單位），NVD 還沒有自己的分析。
  - CVE-2026-160777：CVSS 4.0 的 9.3、CVSS 3.1 的 9.8。NVD 的狀態是 Undergoing Analysis。
  - CVE-2026-160778：CVSS 4.0 的 9.2、CVSS 3.1 的 8.1。NVD 的狀態是 Received。
- 是否已有修補：報導寫建議更新到最新版；版本號我沒有讀到。Halo 另外建議在強化工作完成前，先把不用登入的功能關掉。
  - Halo 把試用環境暫時下線到 2027-01-05，作為預防措施。
  - 報導建議的清查：搜尋 2026-12-01 以後的工單標題與內容有沒有「numa」或「authorized assessment」；檢查電子郵件範本與工作流程階段有沒有不明的變動。
- 攻擊現況：CVE-2026-160777 已列入 KEV，「已知用於勒索軟體」欄位是 Unknown。Halo 確認有少量的實際攻擊。
  - 資安公司 Lupovis 觀察到的第一起：2026-12-03，一個代號 Numa 的 AI 代理框架（操作者說俄語），拿 Halo 公開的 OpenAPI 文件逐一重放，送了 1,506 個請求，其中 48 個不用登入就有回應；再對唯一接受匿名寫入的端點試各種欄位名稱。Lupovis 說沒有證據顯示這群人事先知道這個漏洞。
  - 第二起：另一群攻擊者同時打 HaloPSA、Apache ActiveMQ、PaperCut NG/MF，目的是裝 Monero 挖礦程式並留下後門。報導在這一段提到的其他 CVE 今天沒有查證，不寫編號。
  - 今天的 EPSS：CVE-2026-160777 是 0.01446，CVE-2026-160778 是 0.01049。
- 影響：HaloPSA 不是我們代理的產品，所以沒有標【與我們的產品線相關】。值得看的是攻擊的方法。
  - 方法的重點：廠商自己公開的 API 文件，被 AI 代理拿來一條一條試「哪些不用登入也有回應」。Lupovis 的說法是，這對代理來說很便宜，而且比人工測試徹底。
  - 這和 2026-12-30、12-31 寫的 MyData 事件是同一類：API 的身分驗證有漏網的端點，被 AI 工具找出來。
  - 可以給客戶的提醒：對外公開 OpenAPI 文件的系統，自己先做一次同樣的事——把文件裡每一個端點不帶憑證打一遍，看哪些不是回 401。3scale 這類 API 管理產品可以在閘道統一要求憑證，但後端自己漏掉的檢查還是要後端補；這一句是一般的架構觀念，不是原廠說法。
  - 報導也提到 ActiveMQ 被同一批人攻擊。客戶環境裡有 ActiveMQ Classic 的要留意修補；編號今天沒有查證，不寫。
  - 期限是對美國聯邦機關的要求，對台灣的客戶沒有約束力。台灣有沒有客戶在用 HaloPSA，我不知道。
  - KEV 上今天 2027-01-01 到期的有六筆（Nu.Validator、GLPI 兩筆、CAREL boss，2026-12-31 寫過；Acronis Backup 兩筆，2026-12-20 寫過），明天 2027-01-02 到期的有六筆（Trellix HX Console 三筆、VMware vCenter、PaperCut 兩筆，2026-12-31 寫過）。今天只提名稱。
- 來源：https://www.cisa.gov/known-exploited-vulnerabilities-catalog （catalogVersion 2026.12.31；2026-12-31 加入）；https://thehackernews.com/2026/12/ai-assisted-hackers-abused-halopsa.html （2026-12-31）。讀的是 KEV 的 JSON 清單與 The Hacker News 的報導全文；Halo 的公告、Lupovis 的報告沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-160777：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Undergoing Analysis，CNA（disclosure@vulncheck.com） 的 CVSS 4.0 9.3、CNA（disclosure@vulncheck.com） 的 CVSS 3.1 9.8，CWE-288；KEV：已列入（加入 2026-12-31，到期 2027-01-03，catalogVersion 2026.12.31）；EPSS：0.01446，百分位 0.74947（分數日期 2026-12-31）（01/01 02:11 查）
  - CVE-2026-160778：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Received，CNA（disclosure@vulncheck.com） 的 CVSS 4.0 9.2、CNA（disclosure@vulncheck.com） 的 CVSS 3.1 8.1，CWE-862；KEV：未列入（catalogVersion 2026.12.31）；EPSS：0.01049，百分位 0.66153（分數日期 2026-12-31）（01/01 02:11 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 14 個 CVE 都查了 Red Hat 的 CVE 資料，8 個有資料，6 個回 404。

### Ubiquiti 修補 UniFi OS 的 10 個漏洞：三個 9 分以上，能拿到敏感資訊或繞過身分驗證，還沒有被利用的證據

- 發生什麼事：The Hacker News 2026-12-30 的報導：Ubiquiti 為 UniFi OS（UniFi 的路由器、閘道、防火牆、錄影主機等設備的系統）釋出安全更新，修補 10 個漏洞。報導列了 7 個高分的，今天查證並寫出編號的是最高的三個：
  - CVE-2026-162355（9.6）：檔名或路徑可被外部控制。連得到網路、有低權限的攻擊者可以取得敏感資訊，進而對外部目錄服務裡的使用者帳號做未經授權的變更。
  - CVE-2026-162356（9.6）：缺少授權檢查，後果和上一個相同。
  - CVE-2026-162357（9.0）：連線階段（session）的隔離有問題。連得到網路的攻擊者在特定條件下可以繞過身分驗證，取得主機的存取權。
  - 另外四個是 7.1 到 7.8 分，今天沒有查證，不寫編號。
- 受影響版本：報導只列修正後的版本，沒有列受影響的範圍。
- 嚴重度：三筆在 NVD 的狀態都是 Received，NVD 上只有通報單位給的 CVSS 3.1 分數：9.6、9.6、9.0，和報導一致。Red Hat 沒有這三筆。
- 是否已有修補：已有。報導列的修正版本：
  - UniFi OS 6.1.13 以上：Cloud Keys、Network Video Recorders、Enterprise Network Video Recorders、Network Attached Storage、Enterprise Network Attached Storage、Dream Machines、Dream Routers、Dream Wall、Cloud Gateways、Enterprise Firewalls。
  - Express 7：5.2.18 以上。
  - UniFi OS Server：6.0.27 以上。
- 攻擊現況：報導寫目前沒有被利用的證據。三筆都不在 CISA KEV。今天的 EPSS 是 0.00641、0.00546、0.00948。
- 影響：UniFi 不是我們代理的產品，所以沒有標【與我們的產品線相關】。
  - UniFi 常見於中小型辦公室、分行或門市的網路，也常見於 IT 人員自己的實驗環境。金融業客戶的核心網路比較少用，但分點與辦公區不一定。
  - 三個高分的都要「連得到網路」，其中兩個還要低權限帳號。管理介面沒有對外開放的話風險低很多；重點是確認管理介面沒有暴露在網際網路上，然後更新。
  - 我們自己辦公室或 POC 環境如果有 UniFi 設備，一樣要更新。
  - 只讀了 The Hacker News 的報導，Ubiquiti 的公告沒有打開。
- 來源：https://thehackernews.com/2026/12/ubiquiti-patches-critical.html （2026-12-30）。讀了報導全文；Ubiquiti 的安全公告沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-162355：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Received，NVD 上的另一個來源（fe490ce8） 的 CVSS 3.1 9.6，CWE-73；KEV：未列入（catalogVersion 2026.12.31）；EPSS：0.00641，百分位 0.52186（分數日期 2026-12-31）（01/01 02:11 查）
  - CVE-2026-162356：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Received，NVD 上的另一個來源（fe490ce8） 的 CVSS 3.1 9.6，CWE-862；KEV：未列入（catalogVersion 2026.12.31）；EPSS：0.00546，百分位 0.47098（分數日期 2026-12-31）（01/01 02:11 查）
  - CVE-2026-162357：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Received，NVD 上的另一個來源（fe490ce8） 的 CVSS 3.1 9.0，CWE-488；KEV：未列入（catalogVersion 2026.12.31）；EPSS：0.00948，百分位 0.63155（分數日期 2026-12-31）（01/01 02:11 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 14 個 CVE 都查了 Red Hat 的 CVE 資料，8 個有資料，6 個回 404。
