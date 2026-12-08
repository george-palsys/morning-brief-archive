# CVE 重大新聞｜2026-12-09

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 5 則，都不是我們代理的產品。五則依序是 Microsoft Exchange Server 零時差漏洞被 CISA 列入已知遭利用清單、SAP 12 月修補日的 7 個重大漏洞（兩個 CVSS 10.0）、JetBrains TeamCity 可冒充建置代理的漏洞（已出現嘗試利用）、Active Directory 網域服務提權漏洞的概念驗證程式公開、OpenSSL 4.1.1 修補 16 個漏洞。

直接影響我們產品、原廠已經發布產品公告的 CVE，寫在產品動態，這裡不重複：

- CVE-2026-50645、CVE-2026-9322、CVE-2026-9171、CVE-2026-9320、CVE-2026-8646（IBM MQ 內含的 WebSphere Application Server Liberty）與 CVE-2026-34182 等 15 個（IBM i 上 MQ Advanced Message Security 用的 OpenSSL）：IBM 2026-12-08 發布三則公告，見[產品動態](products.md)。
- CVE-2026-5121（libarchive，CVSS 9.8）：IBM Observability with Instana 自建版 build 1.0.329 已修正，見[產品動態](products.md)。
- HashiCorp 的 HCSEC-2026-64（CI 系統疑遭入侵）沒有 CVE 編號，見[產品動態](products.md)。
- CVE-2026-139281（Linux kernel，Red Hat 評 Critical）後續：OpenShift 的 RHCOS 仍沒有修補，RHEL 多兩張 errata，見[產品動態](products.md)。

CISA KEV 今天新增 1 筆（catalogVersion 2026.12.07，共 1815 筆，上一份晨報是 1814 筆）：CVE-2026-145693，就是下面第一則。

預告兩件，和前幾天相同：Node.js 預定在 2026-12-09 當天或稍後發布安全更新（https://seclists.org/oss-sec/2026/q4/973 ）；Samba 預告 2026-12-10 發布安全更新（https://seclists.org/oss-sec/2026/q4/972 ）。這兩個連結今天沒有重新打開。

### CVE-2026-145693 後續：Exchange Server 的 Outlook on the web 零時差漏洞列入 CISA KEV，美國聯邦機關期限是 2026-12-10，仍沒有正式修補

- 發生什麼事：這是 12-08 晨報 CVE 第二則的後續，來自 The Hacker News 2026-12-08 的報導與 CISA KEV 清單。CISA 在 2026-12-07 把 CVE-2026-145693 加進已知遭利用漏洞清單。CISA 的描述是：Outlook on the web 產生網頁時沒有正確處理輸入，未經驗證的攻擊者寄一封特製的電子郵件，使用者在 Outlook on the web 裡打開時，指令碼會在使用者的工作階段裡執行，可以用使用者的身分讀信與寄信。
  - Microsoft 表示，這個漏洞的緩解措施和 CVE-2026-42897 的相同（報導寫 CVE-2026-42897 已在 6 月修補）。
  - 緊急緩解措施不是永久的修正；而且保護不到用 Internet Explorer 或 Edge 的 IE 模式開 Outlook on the web 的使用者，因為那兩種環境不支援 CSP。
  - Shadowserver 的數字：網際網路上可以連到的 Exchange 大約 78,500 台，其中超過 5,400 台仍有 CVE-2026-42897 的弱點。
  - 通報者是 Proofpoint 的 Gregory Lesnewich。攻擊的細節沒有公開。
- 受影響版本：報導這一次沒有重列受影響的版本；12-08 的晨報寫過。
- 嚴重度：CVSS 9.3（報導沒有寫 CVSS 的版本）。
- 是否已有修補：還沒有正式修補，只有緊急緩解措施。
- 攻擊現況：已被利用。CISA KEV 的加入日期是 2026-12-07，到期日是 2026-12-10；勒索軟體是否使用這一欄是 Unknown。
- 影響：和我們代理的產品沒有直接關係，所以不標成相關；但金融業與公部門自建 Exchange 的很多。今天可以多轉告的兩點：緩解措施對 Internet Explorer 與 Edge 的 IE 模式無效，還有內部系統綁 IE 模式的單位，要另外限制這些瀏覽器開 Outlook on the web；CISA 只給聯邦機關三天，代表它認為這個漏洞很急。
- 來源：https://thehackernews.com/2026/12/cisa-warns-of-critical-microsoft.html （2026-12-08）；https://www.cisa.gov/known-exploited-vulnerabilities-catalog （catalogVersion 2026.12.07）。報導全文讀完；Microsoft 的公告沒有打開。

### CVE-2026-120171、CVE-2026-120164：SAP 12 月修補日，SAP Commerce Cloud 與 SAP BTP Kyma Runtime 各有一個 CVSS 10.0，另有 5 個 9.1 以上

- 發生什麼事：來自 SecurityWeek 與 iThome 2026-12-08 的報導。SAP 發布 12 月的例行安全更新。SecurityWeek 寫的是 38 則新增與更新的公告、處理 61 個漏洞、其中 8 個是重大等級；iThome 寫的是 34 則公告、另更新 4 則，其中兩則發布在 GitHub。重大等級裡讀到細節的 7 個：
  - CVE-2026-120171（10.0）：SAP Commerce Cloud 的 yForms 缺少授權檢查；特定模組啟用而且可以從外部連到時，不需要驗證就能利用。
  - CVE-2026-120164（10.0）：SAP BTP Kyma Runtime 的 API Gateway，APIRule v2 的規則互相重疊時，JWT 授權可以被繞過，根路徑 `/` 可以不經驗證用 GET、POST、PUT、DELETE 存取。
  - CVE-2026-109795（9.9）：S4CRM 缺少授權檢查。這一則是更新，補上要先手動執行的前置步驟（報導引用 Onapsis 的說明）。
  - CVE-2026-40477（9.8）：搭配 SAP Global Trade Services 使用的第三方元件 SEEBURGER Business Integration Suite 有伺服器端範本注入；同一則公告還包含 CVE-2026-40478、CVE-2026-41901。
  - CVE-2026-120166（9.6）：SAP Cloud SDK for JavaScript 的 OpenAPI Generator 有程式碼注入。
  - CVE-2026-120172（9.1）：SAP HANA 的網路協定處理有記憶體毀損，可讓 indexserver 當掉並洩漏緩衝區的內容。
  - CVE-2026-91403（9.1）：SAP Commerce Cloud 憑證驗證不當。
- 受影響版本：兩篇報導都沒有列出各產品受影響的版本，要看 SAP 的安全公告（需要 SAP 帳號）。
- 嚴重度：最高 10.0（iThome 寫的是 CVSS 3.1）。其餘如上面各項。
- 是否已有修補：有，隨 12 月修補日發布。CVE-2026-109795 套用前要先做手動步驟。
- 攻擊現況：讀到的部分沒有提到實際攻擊；今天不在 CISA KEV。
- 影響：和我們代理的產品沒有直接關係，所以不標成相關。客戶裡有 SAP 的不少，值得轉告的是兩個 10.0 都不需要登入：SAP Commerce Cloud 對外的網站，以及在 SAP BTP Kyma Runtime 上用 APIRule v2 發布 API 的環境。Kyma 那一個是 Kubernetes 上 API Gateway 規則重疊造成的授權繞過，同類的問題在任何用宣告式規則做 JWT 驗證的閘道都可能發生，規則有沒有互相蓋到是可以順手檢查的。
- 來源：https://www.securityweek.com/sap-patches-critical-flaws-on-december-2026-patch-day/ （2026-12-08）；https://www.ithome.com.tw/news/181120 （2026-12-08）。兩篇報導讀了談重大漏洞的部分；SAP 的安全公告沒有打開。

### CVE-2026-136858：JetBrains TeamCity On-Premises 可被冒充成已授權的建置代理，CVSS 9.1，公開約一天就出現嘗試利用

- 發生什麼事：來自 iThome 2026-12-08 的報導。JetBrains TeamCity On-Premises 的建置代理（build agent）註冊流程有驗證缺陷，未經驗證的攻擊者只要能用 HTTP 或 HTTPS 連到伺服器、並知道一個合法代理的識別碼，就能冒充成已授權的建置代理，進而取得建置用的憑證、竄改建置產出物。
- 受影響版本：TeamCity On-Premises。JetBrains 另外替 2021.2 以上的版本提供安全修補外掛。
- 嚴重度：CVSS 9.1（報導沒有寫 CVSS 的版本）。
- 是否已有修補：有。修正版是 2026.1.7、2026.2.3、2026.3；安全修補外掛適用 2021.2 以上、不需要重新啟動。TeamCity Cloud 已經修補，JetBrains 表示沒有被利用的跡象。
- 攻擊現況：已出現嘗試利用。watchTowr 在漏洞公開大約一天後，就在誘捕系統上看到利用的嘗試。有沒有成功入侵的案例，報導沒有寫；今天不在 CISA KEV。
- 影響：TeamCity 不在我們 CI/CD 的 12 個工具裡，所以不標成相關；但它是 CI 伺服器，被冒充的建置代理拿得到簽章金鑰、registry 密碼與部署憑證，和今天 HashiCorp 那一則（[產品動態](products.md) 第一則）是同一類風險。有用 TeamCity 的客戶可以照報導的建議做三件事：升級或裝修補外掛；在紀錄裡找 agent authorization token mismatch；用反向代理或 IP 限制，只讓建置代理的網段連到代理用的端點。
- 來源：https://www.ithome.com.tw/news/181111 （2026-12-08）。報導全文讀完；JetBrains 的公告與 watchTowr 的文章沒有打開。

### CVE-2026-118148：Active Directory 網域服務提權漏洞的概念驗證程式公開，可把別台主機的服務帳號接到攻擊者的電腦物件上

- 發生什麼事：來自 iThome 2026-12-08 的報導。Microsoft 在 11 月 10 日修補 Active Directory Domain Services 的權限提升漏洞 CVE-2026-118148（存取控制不當，低權限使用者可以提升到 SYSTEM）。現在 GitHub 上出現公開的概念驗證程式：濫用 msDS-HostServiceAccount 屬性，把攻擊者控制的電腦物件連到另一台主機的 sMSA（獨立受管理服務帳號），再把主機改名讓 SPN 跟著移過來，之後這個服務的 service ticket 就會用攻擊者的金鑰加密，攻擊者可以冒充該服務，原本的服務可能因此中斷。報導說明這份概念驗證程式沒有示範到取得 SYSTEM。報導的副標題寫了另一個編號，和標題、內文不一致，這裡以標題與內文的 CVE-2026-118148 為準。
- 受影響版本：報導沒有列出受影響的 Windows Server 版本。
- 嚴重度：CVSS 8.8（報導沒有寫 CVSS 的版本）。
- 是否已有修補：有。Microsoft 2026-11-10 的例行更新。
- 攻擊現況：有公開的概念驗證程式。報導沒有提到實際攻擊；今天不在 CISA KEV。
- 影響：和我們代理的產品沒有直接關係，所以不標成相關。客戶幾乎都有 Active Directory，值得轉告的是：11 月的更新如果網域控制站還沒裝，現在攻擊門檻降低了，要排進去。用 Kerberos 整合 AD 的中介軟體（例如 WebSphere 或 JBoss EAP 的 SPNEGO 單一登入）靠的就是 SPN 與服務帳號，網域裡有人能搬動 SPN 時，這些服務的身分也跟著不可信；這是我們的推論，報導沒有提到中介軟體。
- 來源：https://www.ithome.com.tw/news/181101 （2026-12-08）。報導全文讀完；Microsoft 的公告與 GitHub 上的概念驗證程式沒有打開。

### CVE-2026-123780：OpenSSL 4.1.1 修補 16 個漏洞，TLS 交握可被用來耗盡伺服器記憶體

- 發生什麼事：來自 iThome 2026-12-08 的報導。OpenSSL 專案在 12 月 1 日發布 4.1.1，修補 16 個漏洞，其中 3 個是中度、13 個是低度。報導點名的三個：
  - CVE-2026-123780（CVSS 7.5）：TLS 交握的記憶體處理問題，攻擊者重複送出 ClientHello 可以耗盡伺服器的記憶體。
  - CVE-2026-120665：使用 ECH（Encrypted Client Hello）的用戶端，交握重試時憑證驗證出錯，能偽造 DNS 的攻擊者可以冒充伺服器。
  - CVE-2026-120667：處理超過 4GB 的憑證時，ASN.1 有 heap buffer overflow。
  - 其餘的涉及 QUIC 的記憶體處理、演算法驗證與憑證處理。
- 受影響版本：報導寫 4.0、3.5、3.0 這幾個分支也有對應的修正；各分支的修正版號，報導的寫法前後不一致，這裡不列，要看 OpenSSL 的公告。
- 嚴重度：OpenSSL 自己的分級是 3 個中度、13 個低度，沒有高度或重大。CVE-2026-123780 的 CVSS 是 7.5（報導沒有寫 CVSS 的版本）。
- 是否已有修補：有。OpenSSL 4.1.1，以及其他分支的對應版本。
- 攻擊現況：報導沒有提到實際攻擊；今天不在 CISA KEV。
- 影響：這一批還沒有看到我們任何一個產品的原廠公告，所以不標成相關。但 OpenSSL 在 RHEL、httpd、各種容器映像裡到處都是，接下來幾週 Red Hat 與 IBM 的公告裡很可能出現這些編號。要注意的是，今天 MQ 公告裡那 15 個 OpenSSL 的 CVE（[產品動態](products.md) 第二則）是另一批，編號不同，不要混在一起。對外提供 TLS 服務的環境最該留意的是 CVE-2026-123780，不需要登入就能讓伺服器記憶體用完。
- 來源：https://www.ithome.com.tw/news/181106 （2026-12-08）。報導全文讀完；OpenSSL 的安全公告沒有打開。
