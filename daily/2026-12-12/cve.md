# CVE 重大新聞｜2026-12-12

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 5 則，都和我們的產品線沒有直接關係。五則依序是 Microsoft 為 IIS 發布的頻外修補（已被利用）、Citrix NetScaler 的六個重大漏洞、Palo Alto Networks PAN-OS 的 SAML 漏洞（已有人嘗試利用，部分版本的 hotfix 還沒出）、Python 函式庫 orjson 還沒有修補的記憶體安全漏洞、Vite 開發伺服器漏洞被用來植入後門。

直接影響我們產品、原廠已經發布產品公告的 CVE，寫在產品動態，這裡不重複：

- CVE-2026-123633、CVE-2026-123634、CVE-2026-123007、CVE-2026-113425（IBM Turbonomic 內含的 NGINX，CVSS 都是 8.1）：IBM 2026-12-10 的安全公告，見[產品動態](products.md)。
- CVE-2026-111497（Nutanix 安全公告 #0061）與 CVE-2026-98432「TCP Ghost」（Nutanix 安全公告 #0062）：見[產品動態](products.md)。

CISA KEV 今天新增 1 筆（catalogVersion 2026.12.10，共 1825 筆），加入日期是 2026-12-10，昨天的晨報沒有寫到：

- CVE-2026-105519：Microsoft Windows，到期日 2026-12-13，下面第一則。

另外提醒一筆今天到期的：CVE-2026-145717（F5 BIG-IP APM）的 KEV 到期日是 2026-12-12，2026-12-10 的晨報寫過。背景說明：BIG-IP 是放在應用程式前面的負載平衡與應用交付設備，APM（Access Policy Manager）是它上面負責遠端存取、VPN 與單一登入的模組。客戶有用 BIG-IP APM 的，今天要確認已經處理。

### CVE-2026-105519：Microsoft 為 IIS 發布頻外修補，不需登入就能繞過存取限制、可能遠端執行，已被利用並列入 CISA KEV；IIS2Bleed 與 NemesIIS 的攻擊量也在增加

- 發生什麼事：來自 The Hacker News 2026-12-11 的兩篇報導與 CISA KEV 清單。Microsoft 在 12 月 10 日發布頻外（out-of-band）安全更新，修補 IIS 的 CVE-2026-105519。這是 12 月 8 日例行更新修 NemesIIS 與 IIS2Bleed 之後，同一週 IIS 的第三個漏洞。
  - CVE-2026-105519：IIS 的路徑等價解析不當（improper resolution of path equivalence）。未經驗證的攻擊者可以繞過存取限制，視應用程式的設定可能做到遠端執行程式。
  - 觸發條件：應用程式用 ASP.NET 的表單驗證（Forms authentication），而且用設定檔做存取限制。
  - 暴露面：報導引用 Censys 的數字，網際網路上約 200 萬台 IIS 主機，其中約 72,000 台的登入頁特徵符合 Forms authentication。
  - 懷疑已經被入侵的，報導建議更換 machine key。
  - IIS2Bleed（CVE-2026-145705）：HTTP.sys 的越界讀取，12 月 8 日的例行更新已修。要中的條件是啟用 HTTP/2 或 HTTP/3、`web.config` 有 8.3 短檔名、而且明確設定了 machineKey。Previdian 看到 7 個 IP 的 61 次嘗試。
  - NemesIIS（CVE-2026-142748）後續：Huntress 統計到 12 月 10 日 21:16 UTC 有 3,247 台伺服器（約 2,945 個組織）受害；Previdian 看到 20,193 次嘗試利用，來自 53 個國家的 1,037 個 IP，另一篇報導寫的是將近 24,000 次。
- 受影響版本：報導沒有逐一列出 CVE-2026-105519 受影響的 Windows 版本；台灣 TWCERT/CC 的公告引用 CERT-EU，列的是 Windows 10、Windows 11、Windows Server 2022 與 2025（見今天[台灣 IT](taiwan.md)第一則）。
- 嚴重度：CVE-2026-105519 的 CVSS 是 8.1（The Hacker News 轉述；TWCERT/CC 的公告寫 CVSS 3.1 是 8.1）。IIS2Bleed 是 7.5，NemesIIS 是 9.8。
- 是否已有修補：有。CVE-2026-105519 是 12 月 10 日的頻外更新；另外兩個在 12 月 8 日的例行更新。
- 攻擊現況：已被利用。CVE-2026-105519 在 2026-12-10 列入 CISA KEV，到期日 2026-12-13。
- 影響：和我們代理的產品沒有直接關係，不標成與產品線相關。但客戶機房裡 IIS 常和 WebSphere、JBoss EAP 並存，而且這一週 IIS 連續三個漏洞，Windows 的更新要裝兩次（12 月 8 日的例行更新與 12 月 10 日的頻外更新），容易漏掉第二次。可以提醒客戶兩件事：確認頻外更新也裝了；有用 Forms authentication 的對外網站優先處理，懷疑被入侵的要換 machine key。
- 來源：https://thehackernews.com/2026/12/microsoft-releases-emergency-patch-for.html （2026-12-11）；https://thehackernews.com/2026/12/hackers-begin-probing-microsoft.html （2026-12-11）；https://www.cisa.gov/known-exploited-vulnerabilities-catalog （catalogVersion 2026.12.10）。兩篇報導讀了全文；Microsoft 的公告、Censys、Huntress 與 Previdian 的原始報告沒有打開。

### Citrix NetScaler 一次修六個重大漏洞（CVE-2026-141110 等），CVSS 9.3 到 9.4，涵蓋 NetScaler ADC、Gateway 與 Console，目前沒有已知的攻擊

- 發生什麼事：來自 The Hacker News 2026-12-11 的報導。Citrix 發布 NetScaler ADC、NetScaler Gateway 與 NetScaler Console 的安全更新，一次修六個重大漏洞。
  - CVE-2026-141110（CVSS 9.4）：驗證繞過，攻擊者要能連到 SVM 的管理 IP。
  - CVE-2026-141111（CVSS 9.3）：設成 Gateway 或 AAA virtual server 時的記憶體溢位。
  - CVE-2026-141112（CVSS 9.3）：影響 load balancing 與 content switching 的 virtual server、ADNS，以及開了 sip 或 rtsp ALG 的 LSN。
  - CVE-2026-141113（CVSS 9.3）：在 LSN、NAT64、tunnel、DHCP client、LLDP、SASP、HA、cluster 這些功能的資料路徑上。
  - CVE-2026-141122（CVSS 9.4）：NetScaler Console。
  - CVE-2026-141123（CVSS 9.4）：NetScaler Console，低權限的使用者可以提升到 root。
- 受影響版本：報導列的是修正版本，見下一項；比修正版本舊的都要更新。
- 嚴重度：六個都是重大，CVSS 9.3 到 9.4（The Hacker News 轉述，沒有寫 CVSS 的版本）。
- 是否已有修補：有。NetScaler ADC 與 Gateway 14.1-73.64、13.1-64.43；14.1-FIPS 是 14.1-73.64；13.1-FIPS 與 NDcPP 是 13.1-37.296；SVM 是 14.1-73.64 與 13.1-64.43；NetScaler Console 是 14.1-74.36。
- 攻擊現況：報導寫目前沒有已知的攻擊。
- 影響：和我們代理的產品沒有直接關係。金融業客戶常用 NetScaler 當遠端存取閘道與負載平衡，放在我們的中介軟體前面。NetScaler 過去的重大漏洞多半在公布後很快被利用，客戶問到時的建議是不要等到有攻擊消息才排更新；Gateway 與 AAA virtual server 對外開放的優先。
- 來源：https://thehackernews.com/2026/12/citrix-patches-six-critical-netscaler.html （2026-12-11）。報導讀了全文；Citrix 的安全公告沒有打開。

### CVE-2026-0342：Palo Alto Networks PAN-OS 的 SAML 驗證沒有正確檢查簽章，不需登入就能讓防火牆重開進維護模式，已有人嘗試利用並列入 CISA KEV

- 發生什麼事：來自 SecurityWeek 2026-12-11 的報導與 CISA KEV 清單。昨天的晨報只寫到它被列入 KEV，今天補上受影響範圍與修補版本。
  - 問題：SAML 驗證沒有正確檢查密碼學簽章（improper verification of cryptographic signature）。
  - 後果：未經驗證的攻擊者可以造成服務中斷，讓防火牆重開機並進入維護模式；或讓防火牆對內部服務發出未經授權的請求。
  - 受影響的條件：PA-Series、VM-Series 與 Panorama，而且設定了 SAML Authentication Profile。
  - Palo Alto Networks 在 12 月 9 日發布修補，涵蓋 PAN-OS 12.2、12.1、11.2、11.1、10.2 的部分版本；其餘的 hotfix 預定 12 月 16 日。
  - Prisma Access 的修正版本：12.1.10-h7、11.2.7-h26、10.2.10-h46。
- 受影響版本：PAN-OS 12.2、12.1、11.2、11.1、10.2 各線，有設定 SAML Authentication Profile 的 PA-Series、VM-Series 與 Panorama。報導沒有逐一列出每條線的修正版號。
- 嚴重度：CVSS 8.3（SecurityWeek 轉述，沒有寫 CVSS 的版本）。
- 是否已有修補：部分有。12 月 9 日先出一批，其餘 hotfix 預定 12 月 16 日。
- 攻擊現況：已經看到嘗試利用。2026-12-10 列入 CISA KEV，到期日 2026-12-24。
- 影響：和我們代理的產品沒有直接關係。客戶的 Palo Alto 防火牆如果用 SAML 做管理介面或 GlobalProtect 的登入，就在範圍內。這個漏洞最直接的後果是防火牆進維護模式、整條線中斷，對金融業是營運中斷事件。自己那條線的 hotfix 還沒出的，要等到 12 月 16 日；這段期間能做的緩解措施，報導沒有寫，要看原廠公告。
- 來源：https://www.securityweek.com/palo-alto-firewalls-targeted-via-newly-patched-saml-vulnerability/ （2026-12-11）；https://www.cisa.gov/known-exploited-vulnerabilities-catalog （catalogVersion 2026.12.10）。報導讀了全文；Palo Alto Networks 的公告沒有打開。

### Python 的 JSON 函式庫 orjson 有多個記憶體安全漏洞（CVE-2026-111182 等）還沒有修補，每月下載 2.38 億次，Trail of Bits 建議先換掉

- 發生什麼事：來自 The Hacker News 2026-12-10 的報導。Trail of Bits 與 OpenAI 公開 orjson 的多個記憶體安全漏洞。orjson 是 Python 很常用的高速 JSON 函式庫，用 Rust 寫成。
  - CVE-2026-111182：解析器的 key cache 會拿錯 key（key cache substitution），影響 2.0.10 到 3.13.0。
  - CVE-2026-111186：序列化混合型別陣列時溢位，影響 3.12.0 與 3.13.0。
  - CVE-2026-111189：memoryview 的 use-after-free 讀取，影響 3.5.0 到 3.13.0。
  - CERT/CC 的 VU#691395 另外把巢狀陣列與 NumPy 的溢位記成 CVE-2026-120505 與 CVE-2026-120506。報導寫兩邊的紀錄對不起來。
  - 規模：每月下載 2.38 億次，直接依賴它的套件約 3,000 個，間接依賴的約 17,000 個。
  - Trail of Bits 的建議：改用標準函式庫的 `json` 或 `pydantic_core`。Trail of Bits 另外放出一個自己維護的分支 meteorjson。
- 受影響版本：最新版 3.13.0（10 月 7 日發布）也受影響，各 CVE 的範圍見上面。
- 嚴重度：報導沒有寫 CVSS 分數。
- 是否已有修補：沒有。報導寫目前沒有修正版。
- 攻擊現況：報導沒有提到實際攻擊。
- 影響：和我們代理的產品沒有直接關係，但這是軟體供應鏈的典型案例，和 Black Duck SCA 的用途有關：客戶用 Python 寫的服務（尤其是 FastAPI 與各種 AI 應用）很可能間接帶著 orjson。可以建議有 Black Duck SCA 的客戶用元件名稱查一次自己的專案有沒有 orjson。沒有修正版的時候，SCA 工具能做的是找出誰在用，換不換要開發團隊決定。Black Duck 的知識庫今天收了這幾個 CVE 沒有，沒有查。
- 來源：https://thehackernews.com/2026/12/python-library-with-238-million-monthly.html （2026-12-10）。報導讀了全文；Trail of Bits 的原文與 CERT/CC 的 VU#691395 沒有打開。

### CVE-2026-140097：前端建置工具 Vite 的開發伺服器漏洞（CVSS 9.1）被用來植入 Havoc 後門，C2 流量偽裝成 Kubernetes API

- 發生什麼事：來自 The Hacker News 2026-12-11 的報導，引用 Palo Alto Networks Unit 42 的觀察。攻擊者利用 Vite 的重大漏洞，在暴露在網路上的 Vite 開發伺服器上執行作業系統指令。
  - 漏洞：Vite 的跳脫處理不當（improper escaping），對開發伺服器送一個 HTTP 請求就可以讀任意檔案與遠端執行程式。
  - 攻擊流程：先做系統偵察，用 curl 與 PowerShell 測試能不能對外連線；再下載一個叫 `cellbudget.exe` 的執行檔。
  - `cellbudget.exe` 是 Rust 編譯的載入器，把加密的 shellcode 藏在一份假的電池化學資料表（TSV 檔）裡，解出來後在記憶體中執行，最後跑起 Havoc 的植入程式 Demon。
  - C2 連線偽裝成 Kubernetes API 的流量（路徑是 `/api/v1/pods`），每 30 秒經 443 port 回報一次。
  - 下一階段是下載一個 DLL，用 process hollowing 載入到 Windows 的 `dllhost.exe`。這個 DLL 的功能還不清楚。
- 受影響版本：報導沒有列出受影響的 Vite 版本。
- 嚴重度：CVSS 9.1（The Hacker News 轉述，沒有寫 CVSS 的版本）。
- 是否已有修補：有。報導寫 Vite 上個月已經發布修正，沒有寫修正版號。
- 攻擊現況：已被利用，Unit 42 觀察到實際的攻擊。攻擊者身分不明。
- 影響：和我們代理的產品沒有直接關係。提醒有兩個：第一，開發伺服器不該對外開放，客戶的開發機與 CI 環境如果把 Vite dev server 綁在對外的介面上就有風險；第二，C2 流量偽裝成 Kubernetes API 的路徑，在有 OpenShift 或 Rancher 的環境裡，從 Windows 開發機連到外部網域的 `/api/v1/pods` 請求是可以拿來做偵測的特徵。
- 來源：https://thehackernews.com/2026/12/hackers-exploit-critical-vite-flaw-to.html （2026-12-11）。讀了報導的前半段；後半段的基礎設施細節沒有讀完；Unit 42 的原文與 Vite 的公告沒有打開。

