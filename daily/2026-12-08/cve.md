# CVE 重大新聞｜2026-12-08

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 5 則，第一則落在我們的產品線上（OpenShift 的節點作業系統），是前三天那一則的後續。五則依序是 Linux kernel 防火牆繞過漏洞的修補進度（又多四張 RHEL errata，OpenShift 還是沒有）、Microsoft Exchange Server 的 Outlook Web Access 零時差漏洞（已被利用、還沒有修補）、TeamViewer 的 CVSS 10.0 漏洞、Apache Submarine 不會修的 9.8 漏洞、Veeam Backup & Replication 的 24 個漏洞。

CISA KEV 今天沒有新增（catalogVersion 2026.12.04，共 1814 筆，和昨天相同）；Exchange 的 CVE-2026-145693 雖然 Microsoft 說已被利用，今天還不在清單上。

預告兩件，和前幾天相同：Node.js 預定在 2026-12-09 當天或稍後發布安全更新（https://seclists.org/oss-sec/2026/q4/973 ）；Samba 預告 2026-12-10 發布安全更新（https://seclists.org/oss-sec/2026/q4/972 ）。這兩個連結今天沒有重新打開。

### 【與我們的產品線相關】CVE-2026-139281 後續：再多四張 RHEL 延長支援版本的 errata，共十五張；OpenShift 的 RHCOS 仍列為受影響、還沒有修補

- 發生什麼事：這是 2026-12-05、12-06、12-07 晨報 CVE 第一則的後續，漏洞本身沒有新的說法：Linux kernel 的 Netfilter 連線追蹤（nf_conntrack）重組 IPv6 分片時算錯位置，不需登入就能讓有狀態防火牆的規則被繞過。今天重新讀 Red Hat 的 CVE 資料，變動在修補進度：比昨天多了四張 errata，都是 RHEL 的延長支援版本；OpenShift 還是沒有。
- 受影響版本：今天 Red Hat 的 CVE 資料裡仍列為受影響（Affected）、沒有對應 errata 的有：Red Hat OpenShift Container Platform 4 的 RHCOS（openshift/ose-rhel-coreos-8 與 openshift/ose-rhel-coreos-9）、Red Hat OpenShift Container Platform 5 的 RHCOS（openshift/ose-rhel-coreos-10 與 openshift/ose-rhel-coreos-9）、Red Hat Enterprise Linux 8 的 kernel-rt、Red Hat Enterprise Linux for NVIDIA 26 的 kernel。昨天還列為受影響的 Red Hat Enterprise Linux 7 的 kernel-rt，今天有了 errata，不在受影響清單裡。昨天寫的那個疑問沒有解開：已修補清單裡仍然沒有一張寫「Red Hat Enterprise Linux 9」（不帶小版本）的 errata，RHEL 9 目前最新的小版本修了沒有，從這份資料無法確認。
- 嚴重度：沒有變。Red Hat 評 Critical，CVSS 3.1 為 9.1（AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N）。
- 是否已有修補：部分有，共十五張 errata。昨天已經有的十一張：RHSA-2026:107608（Red Hat Enterprise Linux 8）、RHSA-2026:107921（Red Hat Enterprise Linux 6 Extended Lifecycle Support）、RHSA-2026:108619（Red Hat Enterprise Linux 8.6 的延長支援版本）、RHSA-2026:108700（Red Hat Enterprise Linux 7 Extended Lifecycle Support）、RHSA-2026:108721（Red Hat Enterprise Linux 8.4 的延長支援版本）、RHSA-2026:109164（Red Hat Enterprise Linux 10）、RHSA-2026:109165（Red Hat Enterprise Linux 10.2 Extended Update Support）、RHSA-2026:109167（Red Hat Enterprise Linux 10.0 Extended Update Support）、RHSA-2026:109177（Red Hat Enterprise Linux 9.6 Extended Update Support）、RHSA-2026:109178（Red Hat Enterprise Linux 9.2 Update Services for SAP Solutions 的 kernel-rt）、RHSA-2026:109179（Red Hat Enterprise Linux 9.2 Update Services for SAP Solutions 的 kernel）。今天多的四張：
  - RHSA-2026:109148（Red Hat Enterprise Linux 7 Extended Lifecycle Support 的 kernel-rt，kernel-rt 3.10.0-1160.173.1.rt56.1325.el7）
  - RHSA-2026:109149（Red Hat Enterprise Linux 9.4 Update Services for SAP Solutions，kernel 5.14.0-427.167.1.el9_4）
  - RHSA-2026:109150（Red Hat Enterprise Linux 8.8 Telecommunications Update Service 與 Update Services for SAP Solutions，kernel 4.18.0-477.184.1.el8_8）
  - RHSA-2026:109234（Red Hat Enterprise Linux 9.8 Extended Update Support，kernel 5.14.0-687.72.1.el9_8）
  - 日期要說明：這四張在 CVE 資料裡的發布日期都寫 2026-12-07；前三張在 errata 搜尋結果裡的發布時間是 2026-12-05（UTC），兩邊不一致，以各自頁面寫的為準，這裡兩個都列出。RHSA-2026:109234 在 errata 搜尋裡今天查不到，只有 CVE 資料這一個出處。
  - OpenShift Container Platform 4、5 還沒有。緩解做法仍是前幾天寫的停用 IPv6（https://access.redhat.com/solutions/8709 ，那篇文章今天也沒有打開）。
- 攻擊現況：今天讀到的 Red Hat 資料沒有提到實際攻擊；不在 CISA KEV（今天的清單查過）。
- 影響：和 OpenShift、Rancher / RKE2 的節點直接相關，跑在 RHEL 上的 JBoss EAP、WebSphere、MQ 也在同一台機器上。今天可以對客戶更新的有兩句。第一，RHEL 這邊又多了三個延長支援版本有修補：9.8 Extended Update Support、9.4 Update Services for SAP Solutions、8.8 的 Telecommunications Update Service 與 Update Services for SAP Solutions，加上 RHEL 7 延長支援的 kernel-rt。客戶在哪一個小版本、買的是哪一種延長支援，請客戶直接在 Customer Portal 查自己系統適用的 errata，不要由我們替他判斷已修或未修。第二，OpenShift 4 與 5 仍然沒有修補，能做的還是確認節點有沒有啟用 IPv6，並持續看 OpenShift 的 z-stream errata；RHCOS 的 kernel 是跟著 OpenShift 的版本一起出的，客戶不能自己在節點上裝 RHEL 的 kernel errata。今天 OpenShift 的十張 errata 都是選用元件與 AMQ Broker 的映像，和這個漏洞無關，見 [產品動態](products.md)。
- 來源：https://access.redhat.com/security/cve/CVE-2026-139281 。讀的是 CVE 資料的機器可讀版本；十五張 errata 的內容沒有打開。Canonical 與 Debian 的頁面今天沒有重新查。

### CVE-2026-145693：Microsoft Exchange Server 的 Outlook Web Access 零時差漏洞，已被利用、還沒有修補，重新啟用 5 月的暫時防護

- 發生什麼事：Microsoft 在 2026-12-06（星期日）公告，攻擊者正在利用地端 Exchange Server 的網頁信箱介面 Outlook Web Access 一個先前不知道的漏洞。攻擊者寄一封特製的信，使用者在 Outlook Web Access 裡打開它、並符合某些互動條件時，惡意的 JavaScript 會在使用者的瀏覽器工作階段裡執行（跨站指令碼，XSS）。攻擊者不需要帳號；指令碼是在受害者的瀏覽器裡執行，不是在 Exchange 伺服器上，可以用受害者的身分讀信或寄信。除了打開信之外還需要什麼互動，原廠文件沒有寫清楚。SecurityWeek 把它稱為 spoofing（偽冒）類的漏洞。
- 受影響版本：Exchange Server Subscription Edition，不論更新到哪一版都受影響。Exchange Server 2016 與 2019 也受影響，而且已經終止支援、不會有修補，Microsoft 的說法是要把它們視為永久有弱點。Exchange Online 不受影響。
- 嚴重度：CVSS 9.3（The Hacker News 與 SecurityWeek 都這樣寫，沒有寫 CVSS 的版本）。
- 是否已有修補：沒有。Microsoft 表示會為 Exchange Server Subscription Edition 發布安全更新，沒有給日期。目前只有暫時的緩解措施，而且就是 2026 年 5 月那個類似漏洞 CVE-2026-42897 用的同一個：
  - 跑 2026 年 6 月或更新的更新版本的伺服器，Exchange Emergency Mitigation Service 會自動套用（這個服務預設啟用，大約每小時檢查一次）。更舊的版本拿不到 7 月以後發布的緩解檔，不會自動套用。
  - 要注意的地方：7 月的安全更新之後，Microsoft 曾經請管理者移除這個防護，當時的說明還教了怎麼封鎖它不被重新套用；被封鎖的緩解措施不會自己回來。所以要先查每一台伺服器現在的狀態，可以用 Exchange Health Checker 指令碼（aka.ms/ExchangeHealthChecker）。
  - 不能用自動服務的伺服器（例如沒有對外連線的環境），用 Exchange on-premises Mitigation Tool（EOMT，aka.ms/UnifiedEOMT）手動套用，指令裡用的是 5 月那個 CVE 的編號，因為是同一個防護。
  - 限制：這個緩解措施在 Internet Explorer 與 Edge 的 IE 模式下沒有保護效果；SecurityWeek 另寫它會造成幾個運作上的問題，要等正式修補後才會解決。
- 攻擊現況：已被利用。Microsoft 的公告對攻擊活動只寫了「Exploitation has been detected」，沒有說受害者、產業或地區，也沒有說是誰做的。回報者是 Proofpoint 的 Gregory Lesnewich。報導補充的背景：5 月的 CVE-2026-42897 曾被 Proofpoint 稱為 TA488（又稱 Void Blizzard）的俄羅斯背景團體利用，但這一次沒有任何一方把攻擊歸給它。今天不在 CISA KEV。
- 影響：和我們代理的產品沒有直接關係，所以不標成相關；但金融業與公部門客戶還有不少地端 Exchange，離線環境更是這次要特別提的對象：自動緩解要靠伺服器能連出去拿緩解檔，隔離環境拿不到，必須手動套用。可以轉述的三句話：先查每一台的緩解狀態，尤其是 7 月之後有照指示移除或封鎖過的；還在用 Exchange Server 2016 或 2019 的，這個漏洞不會有修補；使用者如果還在用 IE 模式開網頁信箱，緩解措施對他們無效。實際的指令請客戶以 Microsoft 的公告為準，報導裡的指令內容我們沒有讀到，不轉述。
- 來源：https://thehackernews.com/2026/12/new-microsoft-exchange-zero-day-cve.html （2026-12-07）；https://www.securityweek.com/microsoft-warns-of-exploited-exchange-zero-day/ （2026-12-07）。兩篇報導全文讀完；Microsoft 的安全公告（MSRC）與 Exchange 團隊的說明沒有打開。

### CVE-2026-125690：TeamViewer 的漏洞串可讓攻擊者經由網路在裝置上執行程式碼，CVSS 10.0，更新已釋出

- 發生什麼事：來自 The Hacker News 2026-12-07 的報導。TeamViewer 在 2026-12-07（星期一）為所有支援的平台發布安全更新，修補一組編號 CVE-2026-125690 的重大漏洞串（vulnerability chain），成功利用可以讓攻擊者經由網路在受影響的裝置上執行程式碼。漏洞是獨立研究人員在 2026-12-04 透過漏洞獎勵計畫回報的。技術細節目前沒有公開，TeamViewer 說等客戶更新之後才會放進 Trust Center 的安全公告。
- 受影響版本：TeamViewer Remote、TeamViewer Tensor、TeamViewer ONE。TeamViewer DEX、TeamViewer Frontline、TeamViewer Engage 不受影響。受影響與修正的版本號，報導沒有寫。
- 嚴重度：CVSS 10.0（報導沒有寫 CVSS 的版本）。
- 是否已有修補：有，更新到最新版。另外 TeamViewer 在伺服器端加了一道預防措施：還在跑受影響版本的用戶端，只接受以前成功連過它的對象連線，新的連線要等更新之後才能建立；TeamViewer 說這不能取代安全更新。沒辦法立刻更新的，原廠建議先把受影響裝置上的 TeamViewer 應用程式與服務停掉。
- 攻擊現況：TeamViewer 表示目前沒有跡象顯示已被利用。今天不在 CISA KEV。
- 影響：和我們代理的產品沒有直接關係，所以不標成相關；會碰到的是用 TeamViewer 做遠端支援的客戶，和我們自己如果有用它連客戶環境或 lab 的機器。兩件事可以先做：盤點哪些機器裝了 TeamViewer（常常是廠商維護時裝了就沒移除的）；更新之前先停掉服務。還有一個副作用要先知道：沒更新的機器今天起不接受沒連過的對象連線，客戶如果回報「廠商突然連不進來」，可能就是這個原因。
- 來源：https://thehackernews.com/2026/12/teamviewer-warns-of-critical-cvss-100.html （2026-12-07）。報導全文讀完；TeamViewer 的安全公告沒有打開。

### CVE-2026-129817：Apache Submarine 的 API 驗證可被繞過，CVSS 9.8，專案已退役、不會有修補

- 發生什麼事：來自 The Hacker News 2026-12-07 的報導。Apache 揭露機器學習平台 Apache Submarine 的重大漏洞 CVE-2026-129817，類型是不當的身分驗證（improper authentication）：API 上的授權規則可以被繞過，讓攻擊者執行未經授權的操作。回報者是資安研究員 Gjoko Krstic。Apache Submarine 原本是讓資料科學家在 Kubernetes 與 Apache Hadoop YARN 上開發、訓練、管理與部署機器學習工作負載的平台，支援 TensorFlow、PyTorch、MXNet。
- 受影響版本：Apache Submarine 的所有版本。
- 嚴重度：CVSS 9.8（報導沒有寫 CVSS 的版本）。
- 是否已有修補：沒有，也不會有。這個專案在 2024 年 7 月已經完全退役、移到 Apache Attic，沒有發布修補的計畫。建議的做法是：把可以公開連到的執行個體限制成只有信任的使用者能連、稽核 API 紀錄找可疑活動、評估改用其他方案（報導舉的例子是 Kubeflow、MLflow、Ray、KServe）。
- 攻擊現況：報導沒有提到這個漏洞有實際攻擊。今天不在 CISA KEV。報導另外提到過去一個月 Apache Axis 的 CVE-2026-90436 與 Apache Roller 的 CVE-2026-129448 已有實際攻擊，以及 Apache HTTP Server mod_http2 的 CVE-2026-119618 已有修補；這三個不是今天這一則的主題，CVE-2026-119618 前幾天的晨報寫過。
- 影響：和我們代理的產品沒有直接關係，所以不標成相關；會碰到的是幾年前在 Kubernetes 或 Hadoop 上試過這套平台、之後沒有下線的客戶。值得記的是類型：已經退役的開源專案出了重大漏洞，結論就是「永遠不會修」，只能隔離或汰換。這正是軟體組成分析要回答的問題之一，但 Black Duck SCA 對「專案已移到 Apache Attic」會不會標示，今天沒有查原廠文件，不能對客戶說會。
- 來源：https://thehackernews.com/2026/12/apache-warns-of-critical-98-rated.html （2026-12-07）。報導全文讀完；Apache 的公告沒有打開。

### CVE-2026-108144：Veeam Backup & Replication 修補 24 個漏洞，最嚴重的讓未經驗證的遠端攻擊者取得 Backup Administrator 權限，CVSS 9.5

- 發生什麼事：來自 iThome 2026-12-07 的報導。Veeam 在 2026-12-03 修補備份軟體 Veeam Backup & Replication 共 24 個漏洞，其中 7 個是重大等級。最嚴重的是 CVE-2026-108144，影響 Windows 版的備份伺服器：Veeam Backup Enterprise Manager 的註冊程序還沒有完成時，未經驗證的遠端攻擊者可能利用憑證驗證機制的缺陷，取得 Backup Administrator 權限。其餘重大漏洞涉及權限濫用與憑證安全，例如已有 Backup Operator 權限的使用者可以在備份伺服器上執行任意指令、低權限使用者可能取回設定資料庫裡儲存的憑證、濫用 SSH 憑證在受管理的 Linux 主機上執行指令。這和 2026-12-06 晨報寫過的 Veeam Service Provider Console 是不同的產品。
- 受影響版本：報導沒有列出受影響的版本範圍，只寫各漏洞適用的版本不盡相同，部分只影響特定的部署類型，要依原廠公告確認。
- 嚴重度：CVE-2026-108144 的 CVSS 為 9.5（報導沒有寫 CVSS 的版本）。其他 23 個的編號與分數，報導沒有逐一列出。
- 是否已有修補：有。Veeam Backup & Replication 13.1.2（build 13.1.2.57）與 12.3.2 P4（build 12.3.2.4934）。
- 攻擊現況：報導沒有提到實際攻擊。今天不在 CISA KEV。
- 影響：和我們代理的產品沒有直接關係，所以不標成相關；但 Veeam 在金融業與公部門客戶的環境裡很常見，備份伺服器又是勒索軟體最想先拿下的目標，所以值得轉告。可以轉述的兩句：Windows 版備份伺服器的客戶依版本線更新到 13.1.2 或 12.3.2 P4；Veeam Backup Enterprise Manager 註冊做到一半沒有完成的環境，是 CVE-2026-108144 的條件，要優先處理。每個漏洞適用哪些部署類型，要看 Veeam 的公告，我們沒有讀。
- 來源：https://www.ithome.com.tw/news/181086 （2026-12-07）。報導全文讀完；Veeam 的安全公告沒有打開。
