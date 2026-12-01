# CVE 重大新聞｜2026-12-02

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 5 則。第一則和我們的產品線相關：Linux kernel 的 USB2Shell（CVE-2026-98232），Red Hat 評 Important，OpenShift Container Platform 4 與 5 的 RHCOS 9 映像列為受影響，Red Hat 的 CVE 資料還沒有列出 OpenShift 的修正 errata。第二則是 CISA KEV 新增的兩筆已遭利用漏洞（Rejetto HFS、TYPO3 CMS）。其餘三則是 OpenSSL 的修補版、EDK II 網路開機的開機前漏洞、Cacti 的 4HTTP2Shell。

CISA KEV 在 2026-11-30 新增 2 筆（catalogVersion 2026.11.30，共 1810 筆；昨天是 2026.11.27、1808 筆），內容見下面第二則。

### 【與我們的產品線相關】CVE-2026-98232：Linux kernel 掃描 USB 儲存裝置時堆疊越界，插入特製 USB 裝置不必登入就可能以 root 執行指令，研究者稱為 USB2Shell，Red Hat 評 Important

- 發生什麼事：The Hacker News 在 2026-12-01 報導，資安業者 Drivesec 的研究人員前一天展示 USB2Shell：特製的 USB 裝置插上還沒更新的 Linux 機器，不必有人登入、掛載磁碟或點任何東西，就能以 root 執行攻擊者的指令。問題在 kernel 的 SCSI core 啟用 Command Duration Limits 的函式（Red Hat 的資料寫的函式名稱是 `scsi_cdl_enable()`）：USB 裝置自稱是支援該功能的 ATA 磁碟時，kernel 照裝置自己回報的長度去存取堆疊上 64 位元組的緩衝區，沒有檢查長度。報導引用 kernel 公告：裝置可以讀到最多 64 位元組的 kernel 堆疊內容，並改動其中一個位元組；研究人員在測試機（Debian、kernel 6.12.22、KASLR 開啟）上把這一個位元組的改動擴大成任意寫入 kernel 記憶體，裝置拔掉的瞬間以 root 執行指令。這個動作發生在裝置一接上的自動掃描階段，鎖定畫面、登出狀態、禁止掛載不明磁碟的規則都擋不住。報導寫 kernel 在 9 月修正，CVE-2026-98232 在 10 月公開。
- 受影響版本：The Hacker News 寫上游 Linux 6.5 引入，6.5 之後到修正前的版本都有；條件是系統有 USB mass storage 支援（usb-storage 或 uas 驅動程式）而且有人碰得到 USB 連接埠。Red Hat 的 CVE 資料：Red Hat OpenShift Container Platform 4（openshift/ose-rhel-coreos-9）與 Red Hat OpenShift Container Platform 5（openshift/ose-rhel-coreos-9）列為 Affected；Red Hat OpenShift Container Platform 4 的 openshift/ose-rhel-coreos-8 列為 Not affected；Red Hat Enterprise Linux 6、7、8 的 kernel 列為 Not affected。
- 嚴重度：Red Hat 評 Important，8.4（CVSS 3.1，AV:L）。The Hacker News 的報導沒有寫分數。
- 是否已有修補：RHEL 已有。Red Hat 的資料列出：Red Hat Enterprise Linux 9 是 RHSA-2026:100662（2026-11-20，kernel 5.14.0-741.24.1.el9_9）；Red Hat Enterprise Linux 10 是 RHSA-2026:102168（2026-11-23，kernel 6.12.0-264.19.1.el10_3）；Red Hat Enterprise Linux 10.2 Extended Update Support 是 RHSA-2026:102090（2026-11-23）；Red Hat Enterprise Linux 9.8 Extended Update Support 是 RHSA-2026:102710（2026-11-24）。OpenShift 的部分，Red Hat 的資料今天沒有列出任何修正 errata。暫時做法（The Hacker News）：不需要讀 USB 儲存裝置的機器不要載入 usb-storage 與 uas 驅動程式；用 USBGuard 或 `authorized_default=0` 要求裝置先經核准才載入驅動程式。Red Hat 的資料沒有列緩解做法。
- 攻擊現況：The Hacker News 寫沒有發現實際攻擊，截至報導時不在 CISA KEV；我核對今天的 KEV 目錄也沒有這一筆。研究人員的攻擊只在一台測試機上跑過，不是每次都成功，失敗不會讓機器當機，可以重試。攻擊細節已公開。
- 影響：和我們的產品線相關的是 OpenShift：RHCOS 9 的節點（OpenShift Container Platform 4 與 5）列為受影響，而 Red Hat 還沒有列出 OpenShift 的修正版本，所以寫在這裡，不是寫在產品動態。Red Hat 的說明寫，典型部署下要利用這個漏洞需要實體接觸機器插入特製裝置，或有能力把虛擬裝置掛到客體上。客戶的 OpenShift 節點多半在機房裡，風險主要在「誰碰得到機器的 USB 連接埠」與「誰能替 VM 掛 USB 裝置」；裸機節點與放在分行、營業據點、機房外的邊緣節點要先看。這一則值得通知有 OpenShift 的客戶：目前先靠機房門禁與停用 USB 儲存驅動程式，等 Red Hat 發 OpenShift 的 errata 再排更新。客戶自己管的 RHEL 9、RHEL 10 主機已有修補，可以直接排。
- 來源：https://access.redhat.com/hydra/rest/securitydata/cve/CVE-2026-98232.json （Red Hat 的 CVE 資料 API）；https://thehackernews.com/2026/12/usb2shell-linux-kernel-flaw-lets.html 。Drivesec 的技術文章與 kernel 公告沒有打開，機制與測試環境的描述出自 The Hacker News 的轉述與 Red Hat 的資料。

### CVE-2026-61500、CVE-2026-125160：CISA KEV 於 2026-11-30 新增兩個已遭利用的漏洞，Rejetto HTTP File Server 可被偽造管理員 cookie 後執行程式碼，TYPO3 CMS 的表單上傳洩漏儲存路徑

- 發生什麼事：CISA 在 2026-11-30 把兩個漏洞加入 KEV 目錄。CVE-2026-61500：Rejetto HTTP File Server（HFS）使用強度不足的亂數產生器，未登入的遠端攻擊者可以從登入回應裡可預測的值推回 session cookie 的簽章金鑰，偽造管理員的 session cookie，再用 server_code 設定功能執行任意程式碼。CVE-2026-125160：TYPO3 CMS 的 Form Framework（ext:form）在儲存上傳檔案失敗時，把原始錯誤訊息顯示給前台使用者，洩漏上傳儲存路徑（含原本猜不到的資料夾名稱），攻擊者因此能算出自己上傳檔案的公開網址；表單如果允許上傳瀏覽器會執行的檔案（例如 HTML），在沒有套用 TYPO3 建議的 Content-Security-Policy 的網頁伺服器上可造成 XSS。The Hacker News 在 2026-12-01 報導：VulnCheck 約兩個月前就指出 CVE-2026-61500 有小規模的偵察性利用；上週 GreyNoise 揭露，一個它稱為 GreyNoise Threat 13（GT13）的攻擊者先用 CVE-2026-61500 入侵一台 Rejetto HFS 伺服器當中繼站，再用 AI 驅動的攻擊工具去打 Check Point Security Management 伺服器。
- 受影響版本：CVE-2026-125160 是 TYPO3 CMS 10.0.0 到 10.4.62、11.0.0 到 11.5.56、12.0.0 到 12.4.51、13.0.0 到 13.4.39、14.0.0 到 14.3.11（TYPO3 公告）。CVE-2026-61500 的受影響版本範圍，我讀的來源沒有寫。
- 嚴重度：The Hacker News 寫 CVE-2026-61500 是 9.3（CVSS 4.0）、CVE-2026-125160 是 6.3（CVSS 4.0）。TYPO3 公告把 CVE-2026-125160 評為 Medium，只給 CVSS 4.0 向量，沒有寫分數。
- 是否已有修補：有。CVE-2026-125160 修在 TYPO3 10.4.63 ELTS、11.5.57 ELTS、12.4.52 ELTS、13.4.40 LTS、14.3.12 LTS（公告日期 2026-11-17）；公告另外要求表單上傳目錄要套用嚴格的 Content-Security-Policy，Apache 用 TYPO3 附的 `fileadmin/.htaccess` 就有，nginx 等其他伺服器要自己設定。CVE-2026-61500：KEV 的備註連到 Rejetto HFS 的 3.2.1 版發行頁（GitHub 頁面時間 2026-07-13），The Hacker News 寫 2026 年 7 月修正。
- 攻擊現況：兩個都已遭利用並列入 CISA KEV。美國聯邦機關的修補期限：CVE-2026-61500 是 2026-12-03，CVE-2026-125160 是 2026-12-14。TYPO3 公告寫這個漏洞「已知遭到積極利用」，沒有說明攻擊細節。KEV 的勒索軟體欄位兩筆都是 Unknown。
- 影響：和我們的產品線沒有直接關係，兩個都不是我們代理的產品，不需要主動通知客戶。兩點可以留意：Rejetto HFS 是架設簡單的檔案分享伺服器，這類工具容易是同仁自己架來傳檔、不在資產清冊裡；有用 TYPO3 架官網的單位照公告升版。這次 HFS 的案例是「一台沒人管的小工具伺服器被拿來當跳板打資安管理設備」。
- 來源：https://thehackernews.com/2026/12/hackers-exploit-rejetto-hfs-to-target.html ；https://news.typo3.com/security/advisory/typo3-core-sa-2026-029 ；https://github.com/rejetto/hfs/releases/tag/v3.2.1 （只確認了版號與頁面時間，發行說明內容沒有讀）。CISA KEV 讀的是今天 02:15 抓下來的目錄資料（kev.json），沒有另外打開 CISA 網頁。GreyNoise 與 VulnCheck 的原始報告沒有打開。

### CVE-2026-120665、CVE-2026-120667、CVE-2026-123780、CVE-2026-120666：OpenSSL 釋出 4.1.1、4.0.4、3.5.10，修補 3 個 Moderate 與 1 個 Low，三個 Moderate 只影響 4.0 與 4.1

- 發生什麼事：這是 2026-11-27 晨報「OpenSSL 預告 2026-12-01 釋出新版」的後續，新進展是新版已經釋出。oss-security 郵件論壇 2026-12-01 的信轉述 OpenSSL Security Advisory [1st December 2026]：OpenSSL 4.1.1、4.0.4、3.5.10 已釋出，修補 3 個 Moderate、1 個 Low，以及先前已公告的 12 個 Low。這次新公開的四個如下。CVE-2026-120665（Moderate）：使用 Encrypted Client Hello（ECH）的 TLS 用戶端，在伺服器先送 HelloRetryRequest 拒絕 ECH、再送 ServerHello 表示接受 ECH 時，會完成交握並回報 ECH 成功，但憑證是拿 ECH 設定裡的 public name 去驗，不是應用程式指定的主機名稱；能偽造 DNS 回應的攻擊者可以冒充用戶端要連的任何伺服器。只有設定使用 ECH 的用戶端受影響，伺服器不受影響。CVE-2026-120667（Moderate）：應用程式從大於 4 GiB 的緩衝區解析惡意的 DER 格式 CRL、憑證或 CSR 時，重新編碼快取內容會造成堆積緩衝區溢位，行程當掉（阻斷服務）；公告寫 TLS、HTTP 抓 CRL、BIO、PEM 等讀取路徑都把輸入限制在 4 GiB 以下。CVE-2026-123780（Moderate）：TLS 或 DTLS 伺服器把同一條連線上重複收到的 ClientHello 無上限地存進緩衝區，未經驗證的對端可以耗盡伺服器記憶體；預設設定的伺服器就受影響，包含只開 TLS 1.2 的伺服器，也不論伺服器有沒有設定 ECH。每個 ClientHello 最多約增加 128 KB，攻擊者要送出等量的資料，連線釋放時記憶體才歸還。CVE-2026-120666（Low）：AES-SIV 在明文之後才傳入的額外驗證資料（AAD）不會被納入驗證，呼叫卻回報成功；只有以這種少見順序呼叫的應用程式受影響，OpenSSL 自己的 TLS、QUIC、CMS 不這樣用。
- 受影響版本：CVE-2026-120665、CVE-2026-120667、CVE-2026-123780 都是 OpenSSL 4.1 與 4.0 受影響；3.5、3.0、1.1.1、1.0.2 不受影響。CVE-2026-120666 是 OpenSSL 4.1、4.0、3.5、3.0 受影響；1.1.1、1.0.2 不受影響。公告寫 OpenSSL 3.1、3.2、3.3、3.4、3.6 已停止支援，沒有分析。
- 嚴重度：OpenSSL 自評 Moderate 三個（CVE-2026-120665、CVE-2026-120667、CVE-2026-123780）、Low 一個（CVE-2026-120666）。公告沒有附 CVSS 分數。四個都寫不影響 FIPS 模組。
- 是否已有修補：有。4.1 升到 4.1.1，4.0 升到 4.0.4，3.5 升到 3.5.10；CVE-2026-120666 在 3.0 的修補是 3.0.24，只提供給 premium support 客戶。
- 攻擊現況：公告沒有寫遭利用；四筆都不在 CISA KEV。
- 影響：這一則沒有標成與產品線相關（2026-11-24、2026-11-27 寫 CVE-2026-121481 時有標）。原因：三個 Moderate 只影響 OpenSSL 4.0 與 4.1；影響 3.x 的只有 Low 的 AES-SIV 那一個，而且要應用程式用少見的呼叫順序才成立。Red Hat 的 CVE 資料 API 對 CVE-2026-120665、CVE-2026-120667、CVE-2026-123780 今天都回 Not Found，還沒有 Red Hat 對 JBCS httpd、OpenShift 的評估可以引用；IBM 的產品有沒有受影響，今天沒有查。對客戶的意義：掃描工具接下來會報這幾個編號，先確認環境裡的 OpenSSL 是不是 4.0 或 4.1；自己編譯或自帶 OpenSSL 4.x 對外提供 TLS 服務的系統，CVE-2026-123780 要先處理。CVE-2026-121481 是否包含在信裡說的「先前已公告的 12 個 Low」裡，信裡沒有逐一列出編號，我沒有確認。
- 來源：https://seclists.org/oss-sec/2026/q4/952 。信裡給的原廠公告網址 https://openssl-library.org/news/secadv/20261201.txt 沒有打開。

### CVE-2026-97631：EDK II 的 PXE 網路開機程式碼有 18 年的緩衝區溢位，機器網路開機時，連得到它的人可在作業系統載入前執行程式碼，Google 在實驗環境繞過 Secure Boot，Red Hat 評 Critical

- 發生什麼事：The Hacker News 在 2026-12-01 報導，Google 與 Anthropic 分別發文說明，兩家的 AI 模型各自在這個漏洞 2026 年 10 月公開之前就找到它（Google 的韌體安全團隊在 5 月，Anthropic 的內部研究模型在 9 月初）。EDK II 是多數硬體廠商用來做 UEFI 韌體的開源程式碼；漏洞在它的 PXE 驅動程式（機器從網路載入作業系統，大量安裝或重灌伺服器時常用）。攻擊者不需要密碼，但要在機器網路開機的短暫期間連得到它，送出過大的錯誤訊息讓固定大小的緩衝區溢位。一定會發生的結果是機器當掉、開不了機；要執行程式碼還得知道目標的韌體版本。Google 的研究人員做出概念驗證：在 Secure Boot 開啟的情況下，讓韌體開機載入沒有簽章的作業系統映像。TianoCore（維護 EDK II 的專案）在 2026-10-22 發布公告。報導寫問題程式碼可追溯到 2008 年 4 月，所以說 18 年；存放 PXE 驅動程式的 NetworkPkg 從 2023 年中起沒有指定的維護者。
- 受影響版本：EDK II 的受影響版本範圍，報導沒有寫。Red Hat 的 CVE 資料把 Red Hat OpenShift Container Platform 4（openshift/ose-rhel-coreos-8、openshift/ose-rhel-coreos-9）與 Red Hat OpenShift Container Platform 5（openshift/ose-rhel-coreos-9）都列為 Not affected。
- 嚴重度：TianoCore 評 9.5（滿分 10，報導沒有寫 CVSS 版本）。Red Hat 評 Critical，8.8（CVSS 3.1，AV:A）。
- 是否已有修補：程式碼的修正在 2026-10-15 併入 EDK II，並在上週的穩定版釋出；報導寫專案自己的公告頁仍把修正版本寫成「Not patched currently today」。實體伺服器要等各廠商的韌體，報導整理的狀態：HPE 在 2026-11-11 到 2026-11-13 提供 ProLiant Gen10 到 Gen12、Synergy、Apollo、Alletra 的修正 BIOS；Supermicro 在 BIOS 公告依機型列出修正版本，許多舊主機板要另外申請；AMD 評 Medium，請客戶向硬體廠商取得 BIOS；Debian 的穩定版還沒修；Ubuntu 各版本都還標示待評估；Amazon Linux 2 在 2026-10-30 修正，Amazon Linux 2023 不受影響。Red Hat 的資料列出 RHEL 的 edk2 套件修正，例如 Red Hat Enterprise Linux 9 是 RHSA-2026:100717（2026-11-19）、Red Hat Enterprise Linux 10 是 RHSA-2026:100687（2026-11-20）、Red Hat Enterprise Linux 8 是 RHSA-2026:105069（2026-12-01）。報導提醒：更新作業系統的套件不會更新實體伺服器的 BIOS。韌體還沒更新時的做法：不需要的地方關掉 PXE、把佈建用的網路隔離、過濾送往該網路的過大 ICMP 錯誤訊息（不要全擋 ICMP，會弄壞 Path MTU Discovery）。
- 攻擊現況：報導沒有寫遭實際利用；繞過 Secure Boot 是 Google 在一個實驗環境、針對特定韌體做到的。我核對今天的 KEV 目錄，沒有這一筆。
- 影響：沒有標成與產品線相關，Red Hat 把 OpenShift 的 RHCOS 映像列為不受影響。Red Hat 的說明寫，在 RHEL 與 OpenShift 的環境裡 EDK2 是提供給虛擬機客體的 UEFI 韌體，只有 VM 走網路開機、PXE 驅動程式處理不可信封包時才碰得到；從本機磁碟開機與已經在運作的 VM 不受影響。對客戶實際的意義在硬體：用 PXE 大量安裝伺服器的機房（裸機叢集的節點佈建也常走 PXE），佈建網段要隔離，伺服器 BIOS 要向硬體廠商確認修正版本。這是硬體廠商的更新，不是我們代理的產品能代為修補的，客戶問起時請他們找伺服器原廠。
- 來源：https://thehackernews.com/2026/12/google-and-anthropic-ai-found-18-year.html ；https://access.redhat.com/hydra/rest/securitydata/cve/CVE-2026-97631.json （Red Hat 的 CVE 資料 API）。Google 與 Anthropic 的原文、TianoCore 公告、HPE 與 Supermicro 的公告都沒有打開，廠商修補狀態出自 The Hacker News 的整理。

### 4HTTP2Shell（尚無 CVE 編號）：網路監控工具 Cacti 開放訪客帳號時，未登入者用 4 個 HTTP 請求串連 SQL injection 與 Poller 命令執行，可在伺服器上執行指令

- 發生什麼事：來自 iThome 2026-12-01 的報導。研究人員 ek0ms savi0r 於 2026-11-26 在 GitHub 公開 Cacti 的漏洞細節，取名 4HTTP2Shell（最初叫 4HTTP2Root）：利用訪客帳號權限檢查不足，串連 SQL injection 與 Poller 的命令執行，只要 4 個 HTTP 請求，就能從未經驗證的訪客連線取得遠端任意命令執行。條件是 Cacti 伺服器有開放訪客帳號。報導寫這不是記憶體破壞或反序列化漏洞，是 4 個信任驗證缺陷串起來的；攻擊流程裡的請求（訪客工作階段、設定更新、圖表預覽、即時圖表初始化）看起來都像正常操作。Cacti 開發團隊在 2026-11-28 發布公告，指出涉及輸入驗證不當（CWE-20）與 SQL injection（CWE-89）。
- 受影響版本：Cacti 1.2.31 版及之前所有版本（iThome 引用 Cacti 公告）。
- 嚴重度：8.8（iThome 引用 Cacti 開發團隊的評分；CVSS 版本報導沒有寫）。
- 是否已有修補：iThome 寫 Cacti 已在 1.2.31、1.2.x 與開發版分支發布緊急修補程式，預計納入即將推出的 1.2.32 版，管理人員應先套用緊急修補程式。
- 攻擊現況：漏洞細節已由研究人員公開。有沒有實際攻擊，報導沒有寫。報導寫目前尚未登記 CVE 編號。
- 影響：和我們的產品線沒有直接關係，Cacti 不是我們代理的產品（我們的監控產品是 Instana 與 Turbonomic）。Cacti 在公部門、學校與企業的網管單位很常見，而且伺服器上存著網路設備的 SNMP community 字串與設備登入憑證，被打下來等於拿到內部管理網路的鑰匙。客戶環境裡有 Cacti 的，先確認訪客帳號有沒有開、管理介面有沒有對外，再套用緊急修補。
- 來源：https://www.ithome.com.tw/news/180928 。研究人員的 GitHub 文章沒有打開。另外用 GitHub API 讀了 Cacti 專案的安全公告清單（https://api.github.com/repos/Cacti/cacti/security-advisories ），其中 GHSA-5x85-g4vc-gq53（2026-11-29 發布，high、8.8，受影響 1.2.31 以前，修正版本欄寫 1.2.32，沒有 CVE 編號）的分數與版本對得上 iThome 的描述，但那則公告的摘要寫的是「已登入的 Normal User 可升為管理員」，是不是 iThome 說的那一則，我沒有確認。
