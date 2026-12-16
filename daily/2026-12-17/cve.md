# CVE 重大新聞｜2026-12-17

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 4 則，都和我們代理的產品沒有直接的漏洞關係。第一則是 SAP NetWeaver 的 CVE-2026-120017（CVSS 10.0），已被利用。第二則是 Oracle Database 的 CVE-2026-127507（Oracle24Shell），已修補，還沒有看到攻擊。第三則是 Fortinet FortiWeb 的 CVE-2026-142383，已被利用。第四則是 NemesIIS（CVE-2026-142748）的後續：趨勢科技揭露自己一台 IIS 伺服器被打進去。四則都只讀了媒體報導，原廠的公告沒有打開。

直接影響我們產品、原廠已經發布產品公告的 CVE，寫在產品動態，這裡不重複。今天有五批：JBCS httpd 的 CVE-2026-137827 與 CVE-2026-130807，見 [產品動態](products.md) 第一則；OpenShift 的 CVE-2026-139120 等，見第二則；WebSphere Application Server 的 CVE-2026-137661 與 CVE-2026-148670，見第三則；WebSphere Liberty 的 CVE-2026-85111、CVE-2026-85108 與 CVE-2026-148670，見第四則；Argo CD 的四份安全公告（GitHub 的公告編號是 GHSA，沒有 CVE 編號），見第五則。

CISA KEV 今天讀到的是 catalogVersion 2026.12.15，共 1828 筆，和上一次讀到的相同，沒有新增。

提醒一筆到期日：CVE-2026-0342（Palo Alto Networks PAN-OS）的 KEV 到期日是 2026-12-24。

### CVE-2026-120017 SAP NetWeaver AS ABAP：SAML 2.0 沒有驗證簽章，不用帳號就能冒充任何使用者（CVSS 10.0），修補一個月後已被利用

- 發生什麼事：來自 The Hacker News Dec 16, 2026 的報導，引用 SAP 資安公司 Onapsis 的觀察。CVE-2026-120017 是 SAP NetWeaver AS ABAP 與 ABAP Platform 的身分驗證繞過漏洞，SAP 在上個月（11 月）已經修補。
  - 原因：SAML 2.0 Service Provider 沒有驗證收到的 assertion 上的簽章。攻擊者可以自己偽造一份 SAML 回應，用任何一個 ABAP 使用者的身分登入，包含有特權的帳號。
  - 攻擊者需要的東西：連得到 Assertion Consumer Service（ACS），或任何一個把 SAML 2.0 開成登入方式的 ICF 服務，再加上一個已存在的使用者名稱。
  - Onapsis 在 12 月第二週偵測到利用行為，手法固定：先確認目標是活著的 SAP 系統並下載 /sap/saml2/sp/metadata，接著請求 Fiori launchpad（/sap/bc/ui2/flp），再連續對 ACS（POST /sap/saml2/sp/acs/<client>）送出偽造的 SAML 回應。回應沒有簽章，冒充的是 DDIC、SAP* 這類標準的特權帳號。
  - Onapsis 說目前沒有公開的攻擊程式，攻擊者是自己做了工具，請求是自動化的。
  - 檢查方式：找短時間內大量帶 SAMLResponse 的 POST 請求；在稽核記錄裡看 DDIC、SAP* 與其他特權帳號的成功登入；檢查有沒有新的使用者、角色與授權的變動，以及用被冒充的帳號發出的 RFC 或 web service 呼叫。
- 受影響版本：SAP NetWeaver AS ABAP 與 ABAP Platform，在「某些設定下」（CVE.org 的說明原文）。受影響的版本號報導沒有列。
- 嚴重度：The Hacker News 寫 CVSS 10.0，沒有寫版本。
- 是否已有修補：有。SAP 在 11 月發布修補。
- 攻擊現況：已被實際利用（Onapsis，12 月第二週）。沒有公開的攻擊程式。
- 影響：和我們代理的產品沒有直接的漏洞關係。金融業與製造業客戶用 SAP 的不少，值得轉告的有兩點：這個漏洞修補已經一個月，還沒裝的要馬上排；已經裝了的，也要回頭查裝之前那段時間的登入記錄，因為 SAP 的 ABAP 系統通常接著一串周邊系統，報導引用的漏洞說明也寫影響可能擴及相連的系統。
- 來源：https://thehackernews.com/2026/12/hackers-exploit-cvss-100-sap-netweaver.html （Dec 16, 2026）。讀了報導全文；SAP 的 security note 與 Onapsis 的原文沒有打開。SecurityWeek 同一天也有一篇報導，沒有另外引用。

### CVE-2026-127507 Oracle Database「Oracle24Shell」：連得到資料庫、不用帳號就能在主機上執行指令（CVSS 9.8），Oracle 12 月 15 日修補

- 發生什麼事：來自 The Hacker News Dec 16, 2026 與 SecurityWeek 2026-12-16 的報導。漏洞在 Oracle Database 內建的 XML DB，它處理網頁請求時會先讀呼叫端送來的登入資訊、之後才檢查，所以不用登入就碰得到。發現的是資安公司 Xint，透過 Trend Micro 的 Zero Day Initiative 通報。Oracle 在 12 月 15 日的每月安全更新裡修補。
  - 受影響與修正版本（Xint 的說法）：19c 的 19.3 到 19.32，修正是 19.33 以後；21c 的 21.3 到 21.24，修正在 12 月的更新裡；23ai 的 23.4.0 到 23.26.3，修正是 23.26.4 以後。
  - 報導提醒：確切的修補 build 編號不在公開的公告裡，而是在 Oracle 給客戶的修補文件裡，所以只看版本字串不能確認修補已經裝上。
  - 原因：格式不正確的 Authorization 標頭讓長度的計算變成負數，資料庫會把一個位元組寫到配置範圍以外。Xint 的分析說這一次寫入可以變成用 oracle 這個作業系統帳號執行指令。研究人員只在一個 build 上示範過：Oracle Database Free 23.26.3.0.0，64 位元 Linux。
  - 攻擊者需要的東西：連得到資料庫，以及伺服器上一個資料庫的名稱。Oracle 的公告寫攻擊是經由 HTTPS，但研究人員經由一般的資料庫 listener（TCP 1521）也碰得到同一段程式，所以沒有另外開網頁連接埠的伺服器也可能暴露。
  - 名字的由來：Xint 說同一個錯誤從 2002 年發布的 9.2.0.1 就在了。Oracle 只列出還在支援的版本，更舊的版本不會有修補。
  - 修補前的緩解（研究人員的建議）：把 TCP 1521 限制成只有信任的用戶端能連；沒有應用程式在用的話，擋掉 XML DB 的 HTTP 路徑。報導寫 WAF 不能代替，因為打向 listener 的流量它看不到；資料庫的登入記錄也看不出有沒有被打，因為有問題的程式在登入之前就執行了。
  - 另一個要注意的：同一次更新也修了 Oracle Text 的 CVE-2026-127506（報導寫 9.9），這一個需要資料庫帳號。
  - SecurityWeek 的統計：Oracle 這次 December 2026 Critical Security Patch Update 宣布 305 個新的安全修補，SecurityWeek 在公告裡數到 797 個不重複的 CVE，其中約 280 個出現在各產品的風險矩陣裡；有 40 個修補處理 36 個 Critical 等級的漏洞。
- 受影響版本：Oracle Database 19.3 到 19.32、21.3 到 21.24、23.4.0 到 23.26.3（The Hacker News 引用 Xint）。
- 嚴重度：Oracle 的公告評為 9.8（The Hacker News 與 SecurityWeek 都這樣寫），版本報導沒有寫。CVE-2026-127506 報導寫 9.9。
- 是否已有修補：有。Oracle 在 12 月 15 日的更新修補：19.33 以後、23.26.4 以後，21c 用 12 月的更新。
- 攻擊現況：Xint 說目前不知道有任何利用這個漏洞的攻擊，只發表了分析與示範，沒有公開攻擊程式。
- 影響：和我們代理的產品沒有直接的漏洞關係，但客戶端幾乎都有 Oracle Database，我們的產品（例如 WebSphere、JBoss EAP 上的應用）也常接在它前面。值得轉告的是兩件事：TCP 1521 對哪些網段開放，現在就可以查；還在用 Oracle 已經不支援的舊版本的客戶，這個漏洞不會有修補，只能靠網路隔離。我們不負責客戶的資料庫更新，這一則是提醒，不是我們要做的工作。
- 來源：https://thehackernews.com/2026/12/24-year-old-oracle24shell-database-flaw.html （Dec 16, 2026）；https://www.securityweek.com/oracle-patches-797-vulnerabilities-with-december-2026-cspu/ （2026-12-16）。The Hacker News 讀了前半段，SecurityWeek 讀了前三分之一；Oracle 的公告、Xint 與 ZDI 的原文沒有打開。iThome 2026-12-16 也有兩篇相關報導（news/181391、news/181397），沒有另外引用。

### CVE-2026-142383 Fortinet FortiWeb：不用帳號的路徑穿越可以做管理動作（CVSS 9.8），12 月 9 日修補，已被利用；更新不會清掉已經被放進去的管理員帳號

- 發生什麼事：來自 SecurityWeek 2026-12-16 的報導。CVE-2026-142383 是 Fortinet FortiWeb（網頁應用程式防火牆）的路徑穿越漏洞，沒有帳號的攻擊者可以執行管理動作。Fortinet 在 12 月 9 日宣布修補，大約四天後出現概念驗證程式。
  - 資安公司 Lava 在 12 月 15 日架了一台 FortiWeb 誘捕系統，兩小時內就看到第一次利用嘗試；12 月 15 日與 16 日記錄到七個來源的攻擊。
  - 其中一個案例：入侵者用先前放進去的管理員帳號登入，拿走設備的設定檔，裡面有其他系統的憑證，以及受保護網站的 TLS 私鑰。
  - 接著攻擊者改了 FortiWeb 的設定，把對外網站的流量轉到內部伺服器，再用偷到的憑證登入一個內部應用。從登入設備到開始打內部伺服器，不到兩個半小時。
  - Lava 的提醒：更新可以關掉漏洞，但不會移除已經被放進去的帳號。要檢查有沒有不明的管理員帳號；有的話，設備上存過的憑證要全部更換，憑證（certificate）要重新簽發。
- 受影響版本：Fortinet FortiWeb。受影響與修正的版本號報導沒有列。
- 嚴重度：SecurityWeek 寫 CVSS 9.8，沒有寫版本。
- 是否已有修補：有。Fortinet 在 12 月 9 日宣布修補，版本號報導沒有列。
- 攻擊現況：已被實際利用（Lava，12 月 15 日與 16 日），有公開的概念驗證程式。
- 影響：和我們代理的產品沒有直接的漏洞關係。對我們有用的是那個提醒：WAF 或負載平衡器這類設備上放著後面網站的 TLS 私鑰，設備被打下來，私鑰就要當成外流，憑證要重簽。客戶如果用 Vault PKI 簽發這些憑證，重簽與撤銷會快很多，這是可以拿來說明短效期憑證與自動化簽發價值的實例；這個連結是我的整理，報導沒有提到 Vault。
- 來源：https://www.securityweek.com/recently-patched-fortiweb-vulnerability-comes-under-attack/ （2026-12-16）。讀了報導全文；Fortinet 的公告與 Lava 的原文沒有打開。

### CVE-2026-142748 NemesIIS（後續）：趨勢科技揭露一台 IIS 伺服器被打進去，經銷夥伴入口網站的帳號密碼外流

- 發生什麼事：這是 2026-12-13、2026-12-15、2026-12-16 晨報那幾則的後續，來自 SecurityWeek 2026-12-16 的報導。趨勢科技（Trend Micro）在星期二（12 月 15 日）於日本網站公告，攻擊者利用 NemesIIS 取得了夥伴入口網站的資料。這個入口網站是給銷售趨勢科技產品的公司用的。
  - 外流的資料：使用者名稱與密碼，以及使用者的姓名、電子郵件、公司名稱。
  - 趨勢科技的處理：個別通知受影響的客戶、向主管機關通報、重設所有受影響的密碼。公司說沒有偵測到用這些外流資料做的未授權登入。
  - 12 月 8 日 NemesIIS 揭露之後，趨勢科技在集團內清查出超過 50,000 個可能受影響的 IT 資產，做了防護，也擋下攻擊嘗試，但攻擊者還是從一台 IIS 伺服器偷走了資料。
  - 趨勢科技說產品、服務與客戶合約沒有受影響；另一份公告說對客戶的系統還在調查，SaaS 防護的基礎設施沒有發現受影響。
  - 公告沒有寫的：受影響的人數、日本以外的夥伴有沒有受影響、密碼是怎麼儲存的。
  - Huntress 在星期二的統計：NemesIIS 至少影響 3,722 台伺服器、約 3,354 個組織。昨天晨報引用的數字是 3,395 台、約 3,066 個組織。
- 受影響版本：在 IIS 上執行、使用 .NET Framework 的 ASP.NET。受影響的版本報導沒有列。
- 嚴重度：這一篇報導沒有寫 CVSS 分數，只寫 critical。
- 是否已有修補：有。Microsoft 在 12 月 8 日發布修補。
- 攻擊現況：已被大量利用，攻擊者會放 web shell 與挖礦程式，也有勒索軟體攻擊。
- 影響：和我們代理的產品沒有直接的漏洞關係，但這一則和我們的身分有關：被打的是「原廠給經銷夥伴用的入口網站」，我們自己就是這一類網站的使用者。
  - 我們在各原廠夥伴入口網站的帳號，密碼不要重複使用，有多因素驗證的都開。這次外流的就是夥伴的帳號密碼。
  - 趨勢科技清查出超過 50,000 個資產、也做了防護，還是漏了一台。對客戶說明「修補要快」時，這是比數字更有說服力的例子：資產清單要完整，漏一台就夠了。
  - 台灣的經銷夥伴有沒有在受影響的範圍內，公告沒有寫。
- 來源：https://www.securityweek.com/trend-micro-hacked-via-nemesiis-vulnerability/ （2026-12-16）。讀了報導全文；趨勢科技的日文公告與 ITmedia 的報導沒有打開。

