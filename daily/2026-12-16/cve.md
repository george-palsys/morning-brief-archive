# CVE 重大新聞｜2026-12-16

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 4 則，都和我們代理的產品沒有直接的漏洞關係。第一則是 Citrix NetScaler 的 CVE-2026-141110，已被利用。第二則是 NemesIIS（CVE-2026-142748）的後續：出現會自己擴散的蠕蟲。第三則是 CISA KEV 新增的兩筆，其中一筆是 VMware vCenter Server。第四則是 DEUTZ 診斷軟體的更新管道被入侵，沒有 CVE 編號。第一、二、四則只讀了媒體報導。

直接影響我們產品、原廠已經發布產品公告的 CVE，寫在產品動態，這裡不重複。今天有五批：OpenShift 的 Critical 公告（CVE-2026-132825、CVE-2026-99362 等），見 [產品動態](products.md) 第一則；WebSphere Liberty 的 CVE-2026-92877 與 CVE-2026-136658，見第二則；QSE 的公告，見第三則；GitLab 修補的 CVE-2026-151084，見第四則；JBoss EAP 容器映像帶進的 CVE-2026-128241 與 CVE-2026-137992，見第六則。

CISA KEV 今天讀到的是 catalogVersion 2026.12.15，共 1828 筆，比上一次讀到的多兩筆，寫在第三則。

提醒一筆到期日：CVE-2026-0342（Palo Alto Networks PAN-OS）的 KEV 到期日是 2026-12-24。

### CVE-2026-141110 Citrix NetScaler：未經驗證就能繞過身分驗證（CVSS 9.4），已被利用；Defused Cyber 觀察到疑似 AI 滲透測試 agent 拿公開的概念驗證程式去打

- 發生什麼事：來自 The Hacker News Dec 15, 2026 的報導。CVE-2026-141110 是 Citrix NetScaler 的身分驗證繞過漏洞，攻擊者不用帳號，但要連得到 NetScaler 的 SVM 管理介面。Citrix 在上週發布修補。
  - 報導寫的 CVSS 分數是 9.4，沒有寫版本。
  - 修補版本：NetScaler ADC 與 NetScaler Gateway 14.1-73.64、13.1-64.43；NetScaler ADC 14.1-FIPS 是 14.1-73.64 FIPS；13.1-FIPS 與 13.1-NDcPP 是 13.1-37.296；NetScaler SVM 是 14.1-73.64 與 13.1-64.43。
  - 資安公司 Defused Cyber 的觀察：一個 AI 滲透測試 agent 輪流用三個 IP 執行公開的 CVE-2026-141110 概念驗證程式，接著花了六小時做偵察、偷設定檔、測試對外連線、開 bind shell 與竄改。
  - 建議：安裝修補版，並限制誰連得到 SVM 管理介面。
- 受影響版本：Citrix NetScaler ADC、NetScaler Gateway、NetScaler SVM；修補前的 14.1 與 13.1 各版本線。確切的受影響版本範圍以 Citrix 的公告為準，我沒有打開。
- 嚴重度：The Hacker News 寫 CVSS 9.4，沒有寫版本。
- 是否已有修補：有。Citrix 上週發布，修補版本見上面。
- 攻擊現況：已被實際利用，有公開的概念驗證程式。
- 影響：和我們代理的產品沒有直接的漏洞關係。金融業客戶用 NetScaler 做負載平衡或 VPN 閘道的不少，這一則值得轉告：重點不是 NetScaler 對外的服務埠，而是管理介面（SVM）有沒有被放在一般使用者或外部連得到的網段。攻擊者是不是真的用 AI agent，是 Defused Cyber 自己的判斷，報導標題也只寫「疑似」。
- 來源：https://thehackernews.com/2026/12/suspected-ai-agent-exploits-critical.html （Dec 15, 2026）。讀了報導全文；Citrix 的安全公告與 Defused Cyber 的原文沒有打開。

### CVE-2026-142748 NemesIIS（後續）：ESET 發現會自己擴散的蠕蟲 NemesIIS Autohunt；Microsoft 說攻擊者同時用了 12 月 10 日緊急修補的 CVE-2026-105519

- 發生什麼事：這是 2026-12-13 與 2026-12-15 晨報那兩則的後續，來自 The Hacker News Dec 15, 2026 與 iThome 2026-12-15 的報導。NemesIIS 是 Microsoft 在 12 月 8 日修補的 ASP.NET 遠端執行程式漏洞，報導寫 CVSS 9.8。
  - 蠕蟲：ESET 發現一支利用 CVE-2026-142748 自己擴散的程式，叫做「NemesIIS Autohunt」。它用 512 個執行緒掃描整個 /16 網段的 80 與 443 埠，目標依國家分成兩份名單（優先的 34 國占約 70%、範圍較大的 74 國占 30%），程式裡的訊息是簡體中文。打進去之後放一支下載器，有時會再裝門羅幣（Monero）挖礦程式。
  - 規模：Previdian 統計有超過 289,100 次利用嘗試，來自 76 個國家的 3,647 個 IP。Huntress 到 12 月 12 日看到 3,395 台伺服器、約 3,066 個組織受害。Acronis 說修補後 48 小時內就看到八個不同的攻擊行動。
  - 勒索軟體：報導點名 Mallox、Weaxor、Sorry 三種。
  - 可以拿來檢查的線索：攻擊者會建立一個隱藏的管理員帳號，名稱是「nmsadm」。
  - iThome 引述 Microsoft 的說法：攻擊者把 CVE-2026-142748 與 CVE-2026-105519 兩個漏洞一起用。CVE-2026-105519 是路徑與查詢字串解析造成的授權繞過，Microsoft 在 12 月 10 日發布緊急修補。攻擊過程用到 AI agent 框架 ARTEX。
  - iThome 也寫，其中一個攻擊者進去之後在找 HashiCorp Vault 的憑證。
- 受影響版本：對外的 IIS 加 ASP.NET 伺服器。受影響的版本這兩篇報導沒有列。
- 嚴重度：The Hacker News 寫 CVE-2026-142748 的 CVSS 是 9.8，沒有寫版本。CVE-2026-105519 的分數報導沒有寫。
- 是否已有修補：有。CVE-2026-142748 在 12 月 8 日修補；CVE-2026-105519 在 12 月 10 日緊急修補。兩個都要裝。
- 攻擊現況：已被大量利用，已出現會自己擴散的蠕蟲，並用於勒索軟體攻擊。
- 影響：和我們代理的產品沒有直接的漏洞關係，但今天有兩點和我們的工作有關。
  - 宏碁資訊代維運的售票系統就是被這一類漏洞打進去的，見今天 [台灣 IT 新聞](taiwan.md) 第四則。台灣已經有實際的受害者。
  - 有攻擊者進去之後找 Vault 的憑證。客戶如果把 Vault 的 token 或 AppRole 的 secret-id 放在 IIS 伺服器的設定檔或環境變數裡，伺服器被打下就等於 Vault 的存取權也外流；被入侵的伺服器除了重建，上面用過的 Vault 憑證也要撤銷重發。這是我依報導做的推論，Microsoft 的原文我沒有打開。
  - HCL AppScan on Cloud 的 IAST 今天加了這個漏洞的偵測規則，見 [產品動態](products.md) 的 Palsys One 那一則。
- 來源：https://thehackernews.com/2026/12/self-spreading-worm-exploits-critical.html （Dec 15, 2026）；https://www.ithome.com.tw/news/181338 （2026-12-15）。兩篇都讀了全文；ESET、Microsoft、Huntress 的原文沒有打開。

### CISA KEV 在 2026-12-15 新增兩筆：CVE-2026-142119（ONLYOFFICE Workspace）與 CVE-2026-123903（VMware vCenter Server），到期日都是 2026-12-18

- 發生什麼事：CISA 的 Known Exploited Vulnerabilities（KEV）目錄今天讀到的是 catalogVersion 2026.12.15，共 1828 筆，比上一次讀到的 1826 筆多兩筆，都是 2026-12-15 加入的。列進 KEV 代表 CISA 確認這個漏洞已經被實際利用。
  - CVE-2026-142119，ONLYOFFICE Workspace：資料真實性驗證不足的漏洞。目錄的說明寫，在 Linux/Mono 的部署上和 ViewState 有關，未經驗證的攻擊者可以用服務帳號的身分遠端執行程式。到期日 2026-12-18。
  - CVE-2026-123903，Broadcom VMware vCenter Server：vmdir 元件的身分驗證不當漏洞。目錄的說明寫，未經驗證的攻擊者可以執行需要特權的目錄操作，包括建立管理員帳號。到期日 2026-12-18。
  - 兩筆的「是否用於勒索軟體攻擊」欄位都是 Unknown。
  - 到期日只給三天，比常見的三週短很多。
- 受影響版本：ONLYOFFICE Workspace；Broadcom VMware vCenter Server。受影響的版本 KEV 目錄沒有列，要看原廠公告。
- 嚴重度：KEV 目錄不列 CVSS 分數，我沒有另外查。
- 是否已有修補：KEV 的要求是依原廠指示套用緩解或修補。修補版本我沒有查原廠公告，無法確認。
- 攻擊現況：已被實際利用（CISA 列入 KEV）。
- 影響：和我們代理的產品沒有直接的漏洞關係。vCenter 這一筆和客戶比較有關：金融業與公部門客戶的 OpenShift、RKE2 很多是裝在 vSphere 上的，vCenter 被拿到管理員權限，上面所有的虛擬機（包含叢集的節點）都在風險裡。可以提醒客戶的基礎架構團隊確認 vCenter 的修補狀況，以及 vCenter 的管理介面是不是只有管理網段連得到。KEV 的到期日只約束美國聯邦機關，對台灣的客戶是參考。
- 來源：https://www.cisa.gov/known-exploited-vulnerabilities-catalog （catalogVersion 2026.12.15）。讀的是 CISA 提供的目錄資料檔；ONLYOFFICE 與 Broadcom 的原廠公告沒有打開。

### DEUTZ 的引擎診斷軟體 SerDia 更新管道被入侵：Microsoft 指攻擊者用 AI agent 框架，1 小時 43 分內換了 7 個版本的竊密程式

- 發生什麼事：來自 iThome 2026-12-15 的報導，內容是 Microsoft 的分析。DEUTZ 是德國的引擎製造商，SerDia 是它的引擎診斷軟體。這件事沒有 CVE 編號，是軟體的更新管道被動了手腳。
  - SerDia 的更新管道遭入侵，使用者透過正常的更新拿到的是竊取憑證的惡意程式。
  - Microsoft 說攻擊者用了 AI agent 的攻擊框架：從 12 月 3 日（台灣時間）開始，在 1 小時 43 分內陸續換了 7 個版本的竊密程式。
  - 受害範圍：數百家公司、超過 1,000 台裝置。
  - 竊取的目標：瀏覽器裡存的帳密、SSH 金鑰、AWS 與 Git 的憑證，以及 Kubernetes、Docker、VPN 的設定檔。
- 受影響版本：安裝 DEUTZ SerDia 並在這段期間透過更新管道更新的電腦。受影響的版本報導沒有列。
- 嚴重度：沒有 CVE 編號，也沒有 CVSS 分數。
- 是否已有修補：報導沒有寫 DEUTZ 是否已經把更新管道清乾淨，無法確認。
- 攻擊現況：已實際發生，數百家公司受害。
- 影響：和我們代理的產品沒有直接關係，客戶裡用這套診斷軟體的可能性也低。值得記下的是兩點：第一，連工業用的診斷工具都成了供應鏈攻擊的入口，而它偷的是 kubeconfig、SSH 金鑰、Git 與雲端憑證，也就是我們客戶的維運人員電腦上最值錢的東西；第二，不到兩小時換 7 個版本，靠特徵碼比對的防毒很難跟上。這和今天 [新知識](knowledge.md) 第一則的 Bex 事件是同一類問題。
- 來源：https://www.ithome.com.tw/news/181346 （2026-12-15）。讀了 iThome 的報導全文；Microsoft 的原文沒有打開。

