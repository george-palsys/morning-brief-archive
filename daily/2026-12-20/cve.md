# CVE 重大新聞｜2026-12-20

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 4 則，其中一則和我們的產品線有關。第一則是 CISA KEV 新增的 Mitel 8 筆。第二則是 KEV 同一天新增的 Acronis 2 筆，以及清單少掉的 2 筆。第三則是 Linux kernel 的 CVE-2026-98432（CVSS 9.8），Google Project Zero 示範不靠 Multipath TCP 也能觸發；我們裝的平台底下都是 Linux kernel，標為相關。第四則是 LiteLLM proxy 的五份安全公告。四則都只讀了媒體報導與 CISA 的清單，原廠的公告沒有打開。

直接影響我們產品、原廠已經發布產品公告的 CVE，寫在產品動態，這裡不重複。今天有兩批：OpenShift 4.18.64 等的 CVE-2026-99362、CVE-2026-139281、CVE-2026-139120 等，見 [產品動態](products.md) 第一則；Concert 的 CVE-2026-123633、CVE-2026-123007、CVE-2026-114938，見第二則。

CISA KEV 今天讀到的是 catalogVersion 2026.12.18，共 1861 筆。昨天讀到的是 1853 筆；2026-12-18 新增 10 筆、少了 2 筆，寫在第一、二則。

提醒兩個到期日：今天第一則 Mitel 的 8 筆是 2026-12-21；CVE-2026-0342（Palo Alto Networks PAN-OS）是 2026-12-24。

### CISA KEV 在 2026-12-18 新增 Mitel MiCollab 與 MiVoice 的 8 筆，到期日 2026-12-21；最高的是 CVE-2026-146868（9.9）

- 發生什麼事：CISA 的 KEV（已知被利用的漏洞清單）今天讀到的是 catalogVersion 2026.12.18，共 1861 筆。2026-12-18 加入的有 10 筆，其中 8 筆是 Mitel 的企業通訊產品 MiCollab 與 MiVoice，到期日都是 2026-12-21。細節來自 The Hacker News Dec 18, 2026 的報導：Mitel 在星期四確認這八個漏洞正被利用。
  - CVE-2026-146868（CVSS 9.9）：MiCollab Client Service 可以上傳任意檔案，已登入的攻擊者可以在網頁伺服器的權限下執行程式碼。CISA 的清單把這一筆列在 MiCollab and MiVoice。
  - CVE-2026-146888（9.0）：會議元件 AWV（Audio, Web and Video Conferencing）的指令注入，不用登入，但要事先知道一場進行中會議的識別碼。
  - CVE-2026-146879（6.5）：AWV 裡寫死的服務帳號密碼，不用登入就能建立與排定會議。
  - CVE-2026-146859（7.2）：AWV 的指令注入，要管理員權限。
  - CVE-2026-146857（7.2）：AWV 的 SQL injection，要管理員權限，可以執行作業系統指令。
  - CVE-2026-155117（7.8）：報導寫是權限提升；CISA 的清單寫的類型是 Untrusted Search Path。
  - CVE-2026-155111（8.1）：CISA 的清單寫的類型是 Initialization of a Resource with an Insecure Default。這一筆的說明我沒有讀。
  - CVE-2026-155112（8.8）：AWV 的指令注入，已登入的攻擊者可以執行任意指令。
  - Mitel 同一批另外修了沒有被利用的漏洞，報導列的有 CVE-2026-155121（10.0）、CVE-2026-155120（10.0）、CVE-2026-155119（9.8），都是語音信箱元件 NuPoint Unified Messaging 的指令注入，不用登入。
  - 修正版，報導列的是：MiCollab 10.3 HF1（10.3.0.105）或更新；MiVoice Business Solution Virtual Instance（MiVB SVI）R2.1.0.9-6 或更新。報導寫 Mitel 幾天前先發過一份更新的強化腳本。
- 受影響版本：MiCollab 10.3（10.3.0.18）以及更早的版本；MiVB SVI R2.1.0.9-5 以及更早的版本。
- 嚴重度：八筆被利用的分別是 9.9、9.0、8.8、8.1、7.8、7.2、7.2、6.5；同一批沒有被利用的最高是 10.0。都是 The Hacker News 引用的分數，沒有寫 CVSS 版本。
- 是否已有修補：有。MiCollab 10.3 HF1（10.3.0.105）或更新；MiVB SVI R2.1.0.9-6 或更新。
- 攻擊現況：八筆都已被實際利用，Mitel 確認，CISA KEV 在 2026-12-18 收錄。是誰在攻擊、規模多大，我讀到的部分沒有寫。
- 影響：Mitel 不是我們代理的產品，沒有直接的漏洞關係。金融業與公部門客戶的總機與客服系統有些是 Mitel。
  - 到期日 2026-12-21 離收錄只有三天，是 CISA 給得很短的期限，代表它認為情況緊急。KEV 的到期日是對美國聯邦機關的要求，對台灣的客戶沒有約束力，但金融業稽核常拿它當參考。
  - 客戶如果有 MiCollab，它通常和內部的目錄服務、郵件相連。到客戶端時聽到對方在忙這件事，就是這一則。
  - 只讀了媒體報導與 CISA 的清單，Mitel 的公告沒有打開。
- 來源：https://www.cisa.gov/known-exploited-vulnerabilities-catalog （catalogVersion 2026.12.18）；https://thehackernews.com/2026/12/hackers-exploit-eight-mitel-micollab.html （Dec 18, 2026）。讀了 CISA 清單的筆數與新增的各筆、The Hacker News 報導裡的 CVE 清單與修正版；Mitel 的公告沒有打開。

### CISA KEV 同一天新增 Acronis Backup 外掛的 2 筆：CVE-2026-152070、CVE-2026-152079（都是 8.8），到期日 2027-01-01；清單同時少了 PingIDM 的 2 筆

- 發生什麼事：同一版 KEV（catalogVersion 2026.12.18）另外兩筆新增的是 Acronis Backup plugin for cPanel & WHM（裝在 Linux 主機代管伺服器上的備份外掛）。細節來自 The Hacker News Dec 18, 2026 與 SecurityWeek 2026-12-19 的報導。
  - CVE-2026-152070：收集系統 log 的功能授權檢查不當。CVE-2026-152079：作業系統指令注入。SecurityWeek 寫兩個的 CVSS 都是 8.8，結果都是本機權限提升。
  - 時間：SecurityWeek 寫 Acronis 在 December 15 發公告，December 17 更新，說這兩個漏洞已經在有限、鎖定特定對象的攻擊裡被利用，沒有公布細節。
  - 修正版：1.9.3.1039（HF5）。SecurityWeek 寫，用 1.9.4 版外掛的人，Acronis 建議先降回 1.9.3，等 1.9.4 的修補出來。
  - 更新之後：Acronis 請使用者檢查保護計畫有沒有被改過、Backup Options 裡有沒有不認得的 pre-command 或 post-command；懷疑被入侵的話，換掉 API client 的憑證。
  - 星期五 Acronis 又出了 1.9.3.1040（HF6），修另外三個漏洞，其中兩個是高風險的本機權限提升。SecurityWeek 寫 Acronis 表示沒有證據顯示這三個被利用。
  - KEV 的筆數：昨天讀到 1853 筆，今天 1861 筆。新增 10 筆，同時少了 2 筆：CVE-2026-80325 與 CVE-2026-80326（Ping Identity PingIDM，2026-12-04 加入），昨天的清單裡還有，今天沒有了。昨天晨報已經引用 The Hacker News 寫過 CISA 把這兩筆拿掉；原因我沒有讀到。
- 受影響版本：Acronis Backup plugin for cPanel & WHM 在 1.9.3.1039（HF5）之前的版本；1.9.4 還沒有修補。
- 嚴重度：CVE-2026-152070 與 CVE-2026-152079 都是 8.8（SecurityWeek 引用，沒有寫 CVSS 版本）。
- 是否已有修補：有。1.9.3.1039（HF5）；1.9.3.1040（HF6）再修另外三個。1.9.4 的修補還沒有出。
- 攻擊現況：兩筆都已被實際利用（Acronis 說是有限、鎖定特定對象的攻擊），CISA KEV 在 2026-12-18 收錄，到期日 2027-01-01。
- 影響：這個外掛用在 cPanel 的主機代管環境，我們的金融業與公部門客戶幾乎不會有，直接影響小。值得記的是兩件事。第一，備份軟體的權限很高，被拿來提升權限之後，攻擊者改的是備份計畫與備份前後執行的指令，這種位置平常很少人檢查；客戶做完任何備份軟體的緊急更新，都可以照 Acronis 這一份的做法回頭查一次。第二，KEV 會把已經收錄的項目拿掉，客戶的報表如果是照 KEV 清單產生的，筆數變少不一定是修好了。只讀了媒體報導與 CISA 的清單，Acronis 的公告沒有打開。
- 來源：https://www.cisa.gov/known-exploited-vulnerabilities-catalog （catalogVersion 2026.12.18）；https://thehackernews.com/2026/12/hackers-exploit-two-more-acronis-backup.html （Dec 18, 2026）；https://www.securityweek.com/fresh-acronis-cpanel-backup-plugin-flaws-exploited-in-attacks/ （2026-12-19）。讀了 CISA 清單、SecurityWeek 的報導全文、The Hacker News 報導的重點；Acronis 的公告沒有打開。

### 【與我們的產品線相關】CVE-2026-98432 Linux kernel 的 TCP 漏洞（CVSS 9.8）：Google Project Zero 示範不靠 Multipath TCP、用一條普通的 TCP 連線就能觸發；修正的 kernel 十月就有了

- 發生什麼事：來自 The Hacker News Dec 19, 2026 的報導。CVE-2026-98432 是 Linux kernel 建立 IPv4 TCP 連線時的競爭條件，會用到已經釋放的記憶體（use-after-free）。我們在 2026-12-01（OpenShift 5.0.3 等）與 2026-12-11（Nutanix 的 #0062）寫過這個 CVE。今天的新消息是 Google Project Zero 的研究員 Jann Horn 公布了一個實驗室測試。
  - 新發現：到這個星期為止，公開討論的觸發途徑主要是 Multipath TCP（MPTCP，讓一條連線同時走多條網路路徑的選用功能）。Horn 的測試用一條普通的 TCP 連線就觸發了同一個問題。
  - 所以「把 MPTCP 關掉」或「掃描沒有發現 MPTCP 的 listener」不能當成安全的理由。報導原文的說法是，這樣的主機和其他沒修補的機器一樣不安全。
  - 測試的限制：Horn 用的是改過的 kernel（7.2.9，開了 KASAN，並且在有問題的程式裡加了 200 毫秒的延遲，把競爭條件的時間窗撐開）。他的報告沒有宣稱這個手法在實際攻擊裡可行，也沒有做到執行程式碼。
  - 影響範圍：報導寫這個問題從 kernel 4.4 就存在，只要主機接受外面進來的 IPv4 TCP 連線就有。kernel 團隊評 CVSS 9.8。
  - 修正版，報導引用 CVE 紀錄：穩定版 5.10.272、5.15.223、6.1.190、6.6.159、6.12.113、6.18.56、7.2.10，主線修在 7.3。
  - Red Hat：報導寫要照 Red Hat 的安全公告，把安裝的版本對到對應的 kernel 更新；裝完要重開機進新的 kernel 才算數。
  - 還不能重開機時：報導寫 Red Hat 提供一條 nftables 規則，丟掉帶有 IP header options 的 IPv4 TCP 封包。報導寫這條規則只能降低風險，不能完全防止；可能弄壞用到這些 options 的流量；而且在 OpenShift 上管不到 pod 之間的流量。
  - 報導寫 kernel 專案、各發行版與研究人員都沒有回報實際的攻擊。
- 受影響版本：Linux kernel 4.4 以後、在上述修正版之前的版本，接受 IPv4 TCP 連線的主機。各發行版的 kernel 有自己的版本編號，要看各家的公告。
- 嚴重度：CVSS 9.8（kernel 團隊評，The Hacker News 引用，沒有寫 CVSS 版本）。
- 是否已有修補：有，十月就有。穩定版 5.10.272、5.15.223、6.1.190、6.6.159、6.12.113、6.18.56、7.2.10；Red Hat Enterprise Linux 與 OpenShift 照 Red Hat 的公告。
- 攻擊現況：沒有已知的攻擊。有一次在改過的 kernel 上觸發記憶體錯誤的實驗室測試，沒有做到執行程式碼。
- 影響：我們裝的每一樣東西底下都是 Linux kernel：OpenShift 的節點（RHEL CoreOS）、RKE2 的節點、跑 WebSphere、JBoss、Vault 的 RHEL 或 SLES 主機。
  - 先前如果有客戶（或我們自己）是用「我們沒有開 MPTCP」來決定暫時不修，這個理由今天不成立了，要回頭看 kernel 的版本。
  - 重點是重開機。套件裝了但沒有重開機，跑的還是舊的 kernel。OpenShift 升級會自動輪流重開節點；一般的 RHEL 主機要客戶自己排。
  - OpenShift 的客戶如果想先用 nftables 規則頂著：報導寫這條規則管不到 pod 之間的流量，不能當成替代方案對客戶說。
  - OpenShift 各條線修在哪一版，今天沒有重查；我們 2026-12-01 寫過 5.0.3、4.22.24、4.21.44 的公告有修這個 CVE。SLES 與 RKE2 節點常用的其他發行版，今天沒有查。
  - 只讀了 The Hacker News 的報導，Project Zero 的報告與 Red Hat 的公告今天沒有打開。
- 來源：https://thehackernews.com/2026/12/google-finds-new-way-to-trigger.html （Dec 19, 2026）。讀了報導的開頭與「現在該做什麼」一段；中間說明技術細節的部分沒有讀完；Project Zero 的報告與 Red Hat 的公告沒有打開。

### LiteLLM proxy：五份安全公告，兩份是重大（9.9 與 9.8）；拿到任何一把有效的 key 就可能讀出 AI 供應商的 API key 與 master key

- 發生什麼事：來自 The Hacker News Dec 18, 2026 的報導。LiteLLM 是開源的 AI 閘道：公司的應用程式不直接連 OpenAI、Anthropic 這些供應商，而是連到它；它保管各供應商的 API key，再發自己的、權限有限的 key（稱為 virtual key）給內部的呼叫者。維護團隊一次公布五份安全公告。
  - 9.9 的那一份：呼叫者只要有任何一把 virtual key（就算只能用一個模型），就可以把送往供應商的請求指到自己選的位址，收到那個模型設定的供應商 API key。
  - 同一個漏洞還能把請求指到只有 proxy 連得到的內部主機，並且讀出 proxy 的環境變數，報導列的有 master key、資料庫的 URL 與雲端憑證。公告的原文是「With the master key the caller has full admin access to the proxy」。
  - 原因：proxy 把每個請求的內容讀了兩次，驗證時一次、處理時一次。Content-Type 標頭用大小寫混合的寫法時，驗證那一次看到的是空的內容，處理那一次卻把它當 JSON 讀，所以該擋的欄位沒有擋到。
  - 8.8 的那一份：有資料庫、用預設記錄設定的 proxy，把請求裡的某些欄位沒檢查型別就寫進用量紀錄。有效的 key 就能藉此建立一個 proxy_admin 的使用者；新的管理員再加一個 custom_code 的 guardrail，就能跳出沙箱、以 proxy 的身分執行指令。
  - 修正版：1.108.33、1.112.9、1.113.7、1.114.1 修掉全部五份。
  - 報導寫兩條重大的途徑裡，有一條在較舊的版本上連 key 都不需要；那一條已經先在 1.108.21 與 1.111.1 關掉。
  - 9.8 那一份的細節、五份公告的 CVE 編號、有沒有被利用，我沒有讀到。
- 受影響版本：LiteLLM proxy 在 1.108.33、1.112.9、1.113.7、1.114.1 之前的版本（各條線對應各自的修正版）。
- 嚴重度：兩份重大：9.9 與 9.8；另一份 8.8。The Hacker News 引用，沒有寫 CVSS 版本；CVE 編號沒有讀到。
- 是否已有修補：有。1.108.33、1.112.9、1.113.7、1.114.1。
- 攻擊現況：報導我讀到的部分沒有寫攻擊現況。
- 影響：LiteLLM 不是我們代理的產品。客戶的 AI 平台（例如在 OpenShift AI 前面）常放一層這種閘道，有些團隊就是用 LiteLLM。
  - 這一則說明了「AI 閘道」這種元件的風險：所有供應商的 key 都集中在它身上，它出事等於全部的 key 一起外洩。客戶在規劃 AI 平台時問到 key 要放哪裡，可以帶到 Vault：key 放在 Vault、定期輪替，閘道被打穿時損失有上限。這是我自己的建議，報導沒有寫。
  - 客戶如果已經在用 LiteLLM：升到修正版之後，供應商的 API key 與 master key 要不要換，報導我讀到的部分沒有寫；照常理，在受影響的期間內發過 virtual key 給不完全信任的人，就應該換。
  - Black Duck SCA 掃到含 LiteLLM 的 Python 專案或映像時，接下來會多出這幾筆。
  - 只讀了 The Hacker News 報導的前段，LiteLLM 的五份公告沒有打開。
- 來源：https://thehackernews.com/2026/12/critical-litellm-proxy-flaws-enable.html （Dec 18, 2026）。讀了報導的前段（9.9 與 8.8 兩份的說明、修正版）；後段沒有讀完；LiteLLM 的公告沒有打開。

