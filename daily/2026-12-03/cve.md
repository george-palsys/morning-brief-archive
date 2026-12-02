# CVE 重大新聞｜2026-12-03

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 5 則，沒有一則直接落在我們的產品線上；和產品線有關的安全公告（WebSphere、MQ、Coverity）寫在產品動態。五則依序是 Django 的 Django4Shell、HPE Networking Central On-Premises 的 13 個漏洞（兩個 10.0）、Cacti 4HTTP2Shell 出現攻擊嘗試的後續、Debian 系 netkit telnetd 的登入前環境變數注入、Android 12 月安全更新。

CISA KEV 今天沒有新增（catalogVersion 2026.11.30，共 1810 筆，和昨天相同）。

預告兩件：Node.js 預定在 2026-12-09 當天或稍後，為所有仍在維護的版本線發布安全更新（https://seclists.org/oss-sec/2026/q4/973 ）；Samba 預告 2026-12-10 發布安全更新（https://seclists.org/oss-sec/2026/q4/972 ，只讀了標題）。

### CVE-2026-124827：Django4Shell，有後台 staff 權限的人可透過 RasterField 在伺服器上寫檔，可能導致遠端執行程式碼，Django 6.1.4、6.0.11、5.2.20 一次修 7 個 CVE

- 發生什麼事：Django 發布 6.1.4、6.0.11、5.2.20，修補 7 個 CVE；oss-security 郵件論壇轉貼了 Django 的公告，The Hacker News 在 2026-12-02 報導。最受注意的是 CVE-2026-124827：把使用者可控的 `name` 與非預設 driver 指派給 `RasterField` 時，可以在伺服器端寫入檔案，進而可能遠端執行程式碼。研究人員 Mohamed K. Fathy（Robusta Technology Group）把它取名 Django4Shell。The Hacker News 寫攻擊方式是把 `sitecustomize.py` 寫進工作目錄，Python 啟動時會自動載入它。這個漏洞是 CVE-2026-87890 修補不完整的結果，而 CVE-2026-87890 本身又是 2026 年 8 月 CVE-2026-15307 修補不完整的結果，也就是同一個問題第三次修。另外 6 個：CVE-2026-132092（`range` 與 `in` 查詢的 SQL injection，Django 評 high）、CVE-2026-115868（`truncatechars_html` 的 XSS，moderate）、CVE-2026-125673（利用路徑 dot segment 的 cache poisoning，low）、CVE-2026-119642（admin changelist 透過 "pk" 別名洩漏資訊，low）、CVE-2026-127929（admin changelist 的另一個資訊洩漏，5.0.3 引入的 regression，low）、CVE-2026-132809（`OGRGeometry.wkb` 的堆積緩衝區溢位，low）。
- 受影響版本：Django main、6.1、6.0、5.2。CVE-2026-124827 的條件：`RasterField` 只在 PostGIS 後端可用；攻擊者要有 staff 等級的登入身分；The Hacker News 寫 `RasterField` 預設可以從 admin、ModelForm 與可寫入的 serializer 碰到。
- 嚴重度：Django 把 CVE-2026-124827 與 CVE-2026-132092 評為 high。The Hacker News 寫 CVE-2026-124827 的 CVSS 是 9.0，沒有寫版本與評分單位。
- 是否已有修補：有。Django 6.1.4、6.0.11、5.2.20。修法是 `RasterField` 的 `editable` 預設改成 False，從 dict 或 JSON 建立時指定非預設 driver 會丟出 GDALException。Django 的公告註明，輸入不受信任時 SSRF 仍然可能。
- 攻擊現況：讀到的部分沒有提到實際攻擊；不在 CISA KEV。
- 影響：和我們的產品線沒有直接關係。Django 在公部門與企業的內部系統很常見；多數專案不用 PostGIS 的 `RasterField`，Django4Shell 的實際範圍比名字聽起來小，而且要先有後台帳號。同一批裡的 CVE-2026-132092（SQL injection）不限 GIS，一般專案更值得注意。客戶有 Django 系統的，升到對應的修補版即可。Black Duck SCA 的客戶可以用這 7 個 CVE 編號查自己的專案有沒有用到受影響的版本；漏洞資料庫何時收錄，今天沒有查。
- 來源：https://seclists.org/oss-sec/2026/q4/974 ；https://thehackernews.com/2026/12/new-django4shell-vulnerability-enables.html 。Django 官網的公告頁沒有另外打開，內容出自 oss-security 轉貼的公告與 The Hacker News。

### CVE-2026-137285、CVE-2026-137286：HPE Networking Central On-Premises 一次修 13 個漏洞，兩個 10.0 都是寫死的帳密，2.5.8.13 修正

- 發生什麼事：The Hacker News 在 2026-12-02 報導，HPE 修補 HPE Networking Central On-Premises（COP，集中管理 HPE Aruba 網路設備的地端平台）的 13 個漏洞。CVE-2026-137285（10.0）是寫死的帳密，可以用 SSH 取得管理權限；CVE-2026-137286（10.0）也是寫死的帳密。其餘 11 個：CVE-2026-137287（9.9）、CVE-2026-137288（9.9）、CVE-2026-137289（9.8）、CVE-2026-137290（9.6）、CVE-2026-137291（9.3）、CVE-2026-137292（9.3）、CVE-2026-137293（9.3）、CVE-2026-137294（9.1）、CVE-2026-137295（9.1）、CVE-2026-137296（9.0）、CVE-2026-137297（8.3）。報導寫這些漏洞是 HPE 內部發現的。
- 受影響版本：HPE Networking Central On-Premises 2.5.8.12（含）以下。
- 嚴重度：13 個裡 12 個在 9.0 以上，兩個 10.0。報導沒有寫 CVSS 的版本。
- 是否已有修補：有，2.5.8.13。HPE 另外建議把 CLI 與網頁管理介面限制在專用的 VLAN，或用防火牆管制。
- 攻擊現況：HPE 表示沒有發現遭利用；不在 CISA KEV。
- 影響：和我們的產品線沒有直接關係。Central On-Premises 是網路設備的管理平台，被拿下等於拿到它管的交換器、無線控制器與 AP 的設定權；寫死的帳密一旦從修補版被比對出來，利用門檻很低。客戶有用 HPE Aruba 並且是地端管理的，請網路團隊確認版本，先把管理介面收進管理網段再排升級。
- 來源：https://thehackernews.com/2026/12/hpe-patches-two-100-rated-flaws-that.html 。HPE 的安全公告原文沒有打開；BleepingComputer 也有報導，只看了標題。

### 4HTTP2Shell 後續（尚無 CVE 編號）：Cacti 的漏洞出現攻擊嘗試，四天內 111 個 IP 共 1,841 次，Cacti 補充已登入的一般使用者也能利用

- 發生什麼事：這是昨天（2026-12-02）晨報 Cacti 4HTTP2Shell 那一則的後續，新進展是出現了攻擊嘗試。iThome 2026-12-02 報導，資安業者 Previdian 觀察到從 2026-11-27 08:48（UTC）開始有人嘗試利用，11-27 到 11-30 之間共 1,841 次，來自 111 個 IP。最早的 22 個請求是 time-based 的 SQL injection 探測，之後出現竄改設定的請求。有沒有成功入侵，Previdian 沒有確認。Cacti 的公告另外補充：已登入的一般使用者也能利用這個漏洞，所以只停用訪客帳號並不夠。
- 受影響版本：今天的報導沒有新的版本資訊。昨天的報導寫條件是開放訪客帳號；依今天的補充，有一般使用者帳號的人同樣可以利用。
- 嚴重度：今天的報導沒有寫分數；仍沒有 CVE 編號。
- 是否已有修補：昨天的報導寫 Cacti 已發布緊急修補程式，預計納入 1.2.32 版；今天的報導沒有新的修補消息。
- 攻擊現況：有攻擊嘗試（Previdian 的觀察），是否成功未確認；沒有 CVE 編號，所以不在 CISA KEV。
- 影響：和我們的產品線沒有直接關係。昨天建議「先確認訪客帳號有沒有開」，今天要補一句：停用訪客帳號不夠，要套用修補程式，並且不要讓 Cacti 的登入頁對外。公開細節後一天就有人掃，還沒修的 Cacti 請當成已經被試過，回頭看 2026-11-27 之後的存取紀錄與設定有沒有被改。
- 來源：https://www.ithome.com.tw/news/180962 。只讀了 iThome 的報導，Previdian 與 Cacti 的原文沒有打開。

### CVE-2026-141380：Debian 系的 netkit telnetd 登入前可注入環境變數，daemon 以 root 執行時可遠端取得 root，通報者評 9.8

- 發生什麼事：oss-security 郵件論壇 2026-12-02 的通報信（通報者 liad levy）。Debian 的 telnetd-ssl 套件在建置 netkit telnetd 0.17 時加了 `-DACCEPT_USERVAR`（修補檔 124-support_uservar.diff），讓用戶端透過 NEW-ENVIRON 的 USERVAR 送來的環境變數繞過 `envvarok()` 的白名單，結果是登入之前就能注入任意環境變數。信裡寫了兩條利用路徑。daemon 以 root 執行時：注入 `LD_PRELOAD`，登入前就能以 root 執行程式碼，條件是攻擊者在機器上有一個可寫入的檔案。daemon 不是 root 時（Debian 預設的 inetd 設定）：注入 `CREDENTIALS_DIRECTORY` 加上 `login.noauth`，搭配 util-linux 2.40 以上的 `/bin/login` 與 `USER=root`，可以不經驗證拿到 root shell。信裡提到相關的 CVE-2026-28372。
- 受影響版本：Debian 的 telnetd-ssl（netkit telnetd 0.17 加上 Debian 的修補檔）。信裡也列了 Gentoo 的 net-misc/netkit-telnetd（套用 Debian 的修補檔，隨附的 xinetd 設定以 root 執行 daemon），走 `LD_PRELOAD` 那條路徑。其他發行版的狀況，信裡讀到的部分沒有逐一記下。
- 嚴重度：通報者評 CVSS 3.1 9.8（daemon 以 root 執行的情況）。
- 是否已有修補：信裡只有通報者建議的三種修法（還原 `is_uservar` 的放寬、整個拿掉 ACCEPT_USERVAR、或由 telnetlogin 對轉送的環境變數做白名單），沒有讀到發行版已釋出修正套件的消息。
- 攻擊現況：通報信公開了利用方式；有沒有實際攻擊，信裡沒有寫。不在 CISA KEV。
- 影響：和我們的產品線沒有直接關係，RHEL、SLES 與 OpenShift 的節點有沒有受影響，信裡沒有提，今天沒有另外查。telnet 在正式環境應該已經關掉，但金融業與公部門的老舊主機、網路設備管理跳板、工控環境裡仍然看得到。處理方式很單純：盤點有沒有 telnetd 在聽 23 埠，有就停用改 SSH；非留不可的，在修正套件出來前用防火牆限制來源。
- 來源：https://seclists.org/oss-sec/2026/q4/975

### CVE-2026-59024、CVE-2026-59039：Android 12 月安全更新修 85 個漏洞，MPEG-2 解碼器與 IMS 各有一個可遠端執行程式碼

- 發生什麼事：The Hacker News 在 2026-12-02 報導，Google 發布 Android 12 月的安全更新，Android 17 QPR2 的安全說明列了 85 個漏洞。報導點名的幾個：CVE-2026-59024（MPEG-2 解碼器越界寫入，可遠端執行程式碼）、CVE-2026-59039（IMS 的 race condition，可遠端執行程式碼）、CVE-2026-49928（整數溢位，攻擊者要在鄰近範圍）、CVE-2026-45530（APEX manifest 的權限繞過，本機）、CVE-2026-58897（遠端的權限繞過）。
- 受影響版本：安全修補等級早於 2026-12-01 的 Android 裝置。
- 嚴重度：報導寫 Google 自己只把 CVE-2026-45530 評為 Critical。CISA-ADP 給 CVE-2026-59024 評 9.8、CVE-2026-58897 評 9.8、CVE-2026-59039 評 8.1。Google 與 CISA-ADP 的評估不一致，兩邊都照來源寫。
- 是否已有修補：有，安全修補等級 2026-12-01 或之後。各手機廠牌何時推送，報導沒有寫。
- 攻擊現況：Google 表示沒有收到遭利用的回報；不在 CISA KEV。
- 影響：和我們的產品線沒有直接關係。對客戶是行動裝置管理的事：公司配發或 BYOD 的 Android 裝置，MDM 的合規條件可以把最低修補等級往 2026-12-01 推。MPEG-2 解碼器那一個屬於「收到媒體檔就可能觸發」的類型，值得催更新。
- 來源：https://thehackernews.com/2026/12/google-fixes-android-video-decoder-and.html 。Android Security Bulletin 原文沒有打開。
