# CVE 重大新聞｜2026-12-18

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 4 則，其中兩則和我們的產品線有關。第一則是 Cisco ASA 與 FTD 的 CVE-2026-131524（CVSS 10.0），已被利用。第二則是 PHP 一次修補 15 個漏洞。第三則是 Linux kernel 的 CVE-2026-145930（Dirty Wrap），和容器平台的節點有關。第四則是 CISA KEV 一次新增 22 筆，裡面有 Argo CD、Apache HTTP Server、Apache Tomcat 與 F5 BIG-IP。前三則都只讀了媒體報導，原廠的公告沒有打開。

直接影響我們產品、原廠已經發布產品公告的 CVE，寫在產品動態，這裡不重複。今天有三批：Rancher Fleet 的 CVE-2026-144836、CVE-2026-144837、CVE-2026-144838，見 [產品動態](products.md) 第一則；OpenShift 4.12.106 等的 CVE-2026-139281、CVE-2026-99362 等，見第二則；OpenShift Pipelines 1.24.5 的 CVE-2026-151698 等，見第三則。Palsys One 那一則提到的 CVE-2026-132825（Ruby2Shell）是掃描工具新增的偵測對象，不是我們產品的漏洞。

CISA KEV 今天讀到的是 catalogVersion 2026.12.16，共 1850 筆，比上一次讀到的 1828 筆多 22 筆，逐筆列在第四則。

提醒一筆到期日：CVE-2026-0342（Palo Alto Networks PAN-OS）的 KEV 到期日是 2026-12-24。

### CVE-2026-131524 Cisco ASA 與 FTD：VPN 網頁伺服器的漏洞，不用帳號就能以 root 執行程式（CVSS 10.0），已被利用；修正其實在 9 月的版本裡，12 月 15 日才有 CVE 編號

- 發生什麼事：來自 The Hacker News Dec 16, 2026 的報導。CVE-2026-131524 是 Cisco Secure Firewall ASA 與 FTD（Cisco 的防火牆與 VPN 設備軟體）VPN 網頁伺服器的漏洞，沒有帳號的遠端攻擊者可以用 root 權限執行程式，或是讓設備當掉。
  - 觸發條件：設備有開 SSL VPN，或是有開 IKEv2 的遠端存取 VPN 並啟用 client services。
  - 時間順序比較特別：修正是放在 9 月 16 日的強化版本（hardening releases）裡一起出的，當時沒有單獨的 CVE 與公告。Cisco 在 11 月得知有攻擊，12 月 15 日才發出 CVE 編號與公告。
  - 範圍：報導寫受影響的有 133 個 ASA 版本與 60 個 FTD 版本，最舊到 ASA 9.16.1 與 FTD 7.0.0。管理平台 FMC 不受影響。
  - Cisco 同時公布另外四個 VPN 相關的漏洞，那四個不在 9 月的版本涵蓋範圍內，要另外更新。四個的編號我沒有記下來。
  - CISA 在 2026-12-16 把它加進 KEV，到期日 2026-12-19，見第四則。
- 受影響版本：Cisco Secure Firewall ASA 與 FTD，報導寫 133 個 ASA 版本與 60 個 FTD 版本，最舊到 ASA 9.16.1、FTD 7.0.0。確切的版本清單要看 Cisco 的公告。
- 嚴重度：The Hacker News 寫 CVSS 10.0，沒有寫版本。
- 是否已有修補：有。修正在 9 月 16 日的強化版本裡；另外四個漏洞要再更新。修正的版本號報導沒有逐一列。
- 攻擊現況：已被實際利用。Cisco 在 11 月得知攻擊；CISA KEV 在 2026-12-16 收錄。
- 影響：和我們代理的產品沒有直接的漏洞關係，但很多客戶的遠端存取 VPN 就是 ASA 或 FTD。對我們有用的是那個時間差：9 月就更新的客戶早就修好了，沒有更新的客戶有三個月是在不知情的情況下暴露。對客戶說明「為什麼原廠的例行更新不要等到有 CVE 才裝」時，這是一個實例。我們做離線安裝或 POC 時如果要透過客戶的 VPN 連進去，客戶這幾天可能會臨時停用或更新 VPN，行程要先確認。
- 來源：https://thehackernews.com/2026/12/cisco-discloses-actively-exploited-cvss.html （Dec 16, 2026）。讀了報導全文；Cisco 的公告沒有打開。

### PHP 一次修補 15 個漏洞，其中五個是 Critical（CVE-2026-151070 是 SQL injection，9.3）；修正版是 8.2.37、8.3.38、8.4.29、8.5.14、8.6.1

- 發生什麼事：來自 The Hacker News Dec 17, 2026 的報導。PHP 專案發布新版，一次修補 15 個漏洞，其中五個被評為 Critical。
  - 修正版：PHP 8.2.37、8.3.38、8.4.29、8.5.14、8.6.1。
  - 五個 Critical：CVE-2026-151070（SQL injection，9.3）、CVE-2026-150630（use-after-free，9.2）、CVE-2026-151113（use-after-free，9.2）、CVE-2026-150691（9.2）、CVE-2026-128988（作業系統指令注入，9.2）。分數是 PHP 專案用 CVSS 4.0 評的。
  - 報導另外提到 CVE-2024-8928（8.7）。
  - 其中兩個問題出在 Apache 模組裡，程式碼分別從 2003 年與 2005 年就存在。
  - 報導寫這些漏洞要有非預設的設定或不常見的用法才碰得到，目前沒有攻擊的通報。
- 受影響版本：PHP 8.2 到 8.6 各條線在修正版之前的版本。更舊、已經停止維護的版本受不受影響，報導沒有寫。
- 嚴重度：The Hacker News 引用 PHP 專案的 CVSS 4.0 分數，最高 9.3。
- 是否已有修補：有。8.2.37、8.3.38、8.4.29、8.5.14、8.6.1。
- 攻擊現況：報導寫目前沒有攻擊的通報。
- 影響：我們代理的產品不是用 PHP 寫的，沒有直接的漏洞關係。有兩個情境會被問到：第一，客戶用 Black Duck SCA 掃到含 PHP runtime 的容器映像時，接下來幾天會多出這一批 CVE，可以先知道修正版是哪幾個。第二，客戶的 httpd 上如果掛了 PHP 的 Apache 模組，報導說有兩個問題在 Apache 模組裡；是哪兩個 CVE，報導我讀到的部分沒有對應清楚。
- 來源：https://thehackernews.com/2026/12/php-patches-four-potential-rce-flaws.html （Dec 17, 2026）。讀了報導全文；PHP 的發行公告與各 CVE 的頁面沒有打開。

### 【與我們的產品線相關】CVE-2026-145930「Dirty Wrap」：Linux kernel 的 kTLS 漏洞，本機一般使用者可以拿到 root，特定條件下可以逃出 Docker 容器；已有公開的攻擊程式

- 發生什麼事：來自 The Hacker News Dec 16, 2026 的報導。CVE-2026-145930 被叫做 Dirty Wrap，出在 Linux kernel 的 kTLS（把 TLS 的加解密放進 kernel 做的功能），有問題的程式碼從 2018 年 12 月就在。
  - 效果：本機沒有特權的使用者可以拿到 root。
  - 容器：報導寫在特定條件下可以逃出 Docker 容器，前提之一是主機已經載入 kTLS 的 kernel 模組。完整的條件我沒有逐條記下來。
  - 公開的攻擊程式：研究人員 Juan Agustin Niccolini 公布了可以用的 exploit。它改的是 /bin/su 在記憶體裡的 page cache，磁碟上的檔案沒有變，所以比對檔案雜湊的檢查看不出來。
  - 修補：報導寫所有還在維護的 stable kernel 都已經有修正。
  - 報導提到一個相關的舊漏洞 CVE-2024-0646。目前沒有攻擊的通報。
- 受影響版本：Linux kernel，2018 年 12 月之後帶有那段 kTLS 程式碼的版本。各發行版受影響的套件版本報導沒有列。
- 嚴重度：報導我讀到的部分沒有寫 CVSS 分數。
- 是否已有修補：上游的 stable kernel 已有修正。Red Hat、SUSE 的套件修了沒有，今天沒有查到對應的公告。
- 攻擊現況：有公開的攻擊程式；報導寫目前沒有攻擊的通報。
- 影響：容器平台的節點就是 Linux，這一則和 OpenShift（RHCOS、RHEL 節點）與 RKE2（SLES、Ubuntu、RHEL 節點）有關，所以標成相關。
  - 今天沒有讀到 Red Hat 或 SUSE 對這個 CVE 的公告或 CVE 頁面，節點的 kernel 受不受影響、修了沒有，都還不能回答客戶。客戶問到時照實說「上游已修，發行版的狀態要等原廠公告」。
  - 「逃出容器」的前提是主機已經載入 kTLS 模組。客戶可以先在節點上用 `lsmod | grep tls` 看有沒有載入；這個指令是一般的 Linux 用法，報導沒有寫，今天也沒有實際執行。
  - 多租戶的叢集（不同團隊或不同客戶的容器跑在同一批節點上）風險比較高，因為攻擊的起點是「能在節點上跑一個容器」。
  - 攻擊程式只改記憶體、不改磁碟，靠檔案完整性檢查的偵測方式看不到。NeuVector 這類看執行期行為的工具偵不偵測得到，我沒有測。
- 來源：https://thehackernews.com/2026/12/new-linux-dirty-wrap-exploit-lets.html （Dec 16, 2026）。讀了報導全文；研究人員的原文、kernel 的修正 commit 與發行版的公告都沒有打開。

### 【與我們的產品線相關】CISA KEV 在 2026-12-16 一次新增 22 筆，包含 Argo CD（CVE-2024-37152）、Apache HTTP Server（CVE-2024-38474）、Apache Tomcat（CVE-2023-45648）與 F5 BIG-IP（CVE-2026-41225）

- 發生什麼事：CISA 的已知遭利用漏洞清單（KEV）今天讀到的是 catalogVersion 2026.12.16，共 1850 筆；昨天讀到的是 2026.12.15，共 1828 筆。新增的 22 筆加入日期都是 2026-12-16，「是否用於勒索軟體攻擊」一欄都是 Unknown。下面逐筆列出，括號裡是 CISA 給聯邦機關的修補到期日。
  - CVE-2024-37152：Argo Project Argo CD，Improper Authentication（到期日 2026-12-19）。和我們的 CI/CD 產品線有關。
  - CVE-2024-38474：Apache HTTP Server，Improper Encoding or Escaping of Output（到期日 2026-12-19）。JBCS httpd 的基礎就是 Apache HTTP Server。
  - CVE-2023-45648：Apache Tomcat，Improper Input Validation（到期日 2026-12-19）。
  - CVE-2026-41225：F5 BIG-IP，Incorrect Use of Privileged APIs（到期日 2026-12-19）。
  - CVE-2026-131524：Cisco ASA 與 FTD，heap-based buffer overflow（到期日 2026-12-19）。就是第一則。
  - CVE-2026-142383：Fortinet FortiWeb，路徑穿越（到期日 2026-12-19）。昨天的晨報寫過。
  - CVE-2026-145705：Microsoft Windows，out-of-bounds read（到期日 2026-12-19）。
  - CVE-2026-120017：SAP NetWeaver AS ABAP（到期日 2026-12-19）。昨天的晨報寫過。
  - CVE-2026-58072：Veeam Service Provider Console，路徑穿越（到期日 2026-12-19）。
  - CVE-2026-58073：Veeam Service Provider Console，繞過驗證（到期日 2026-12-19）。
  - CVE-2026-86934：Claris FileMaker Server（到期日 2026-12-19）。
  - CVE-2025-29927：Vercel Next.js（到期日 2026-12-19）。
  - CVE-2025-4576：Liferay，跨站指令碼（到期日 2026-12-19）。
  - CVE-2025-4388：Liferay，跨站指令碼（到期日 2026-12-19）。
  - CVE-2025-46337：ADOdb，SQL injection（到期日 2026-12-19）。
  - CVE-2022-0342：Zyxel 多款防火牆（到期日 2026-12-19）。
  - CVE-2022-32793：Apple 多項產品（到期日 2026-12-19）。
  - CVE-2022-26771：Apple 多項產品（到期日 2026-12-19）。
  - CVE-2024-3157：Google Chromium（到期日 2026-12-30）。
  - CVE-2025-54249：Adobe Experience Manager，伺服器端請求偽造（到期日 2026-12-30）。
  - CVE-2025-4123：Grafana，跨站指令碼與開放式轉址（到期日 2026-12-30）。
  - CVE-2024-25608：Liferay，開放式轉址（到期日 2026-12-30）。
- 受影響版本：22 筆各自的受影響版本要看各原廠的公告，KEV 清單本身不列版本。
- 嚴重度：KEV 清單不列 CVSS 分數。Cisco 那一筆的分數見第一則。
- 是否已有修補：KEV 收錄的條件之一是已經有修補或緩解方式。其中四筆和我們有關的（Argo CD、Apache HTTP Server、Tomcat、F5 BIG-IP）修正版本號，今天都沒有查。
- 攻擊現況：CISA 收錄代表已經有實際被利用的證據。各筆是被誰、怎麼利用，清單沒有寫。
- 影響：22 筆裡有四筆和我們的產品線或客戶環境比較近，所以這一則標成相關。這四筆都不是今天才公布的漏洞，是舊漏洞現在被確認有人在利用。
  - Argo CD 的 CVE-2024-37152：是 2024 年的 CVE。客戶的 Argo CD 或 OpenShift GitOps 如果一直照著原廠的版本在更新，應該早就涵蓋；但修正版本號今天沒有查，不能直接說「目前的版本都不受影響」。很久沒有更新的 Argo CD 要優先確認。
  - Apache HTTP Server 的 CVE-2024-38474：JBCS httpd 是 Red Hat 包裝的 Apache HTTP Server。Red Hat 對這個 CVE 的頁面今天沒有查，JBCS 是哪一個 Service Pack 修的不能確認。客戶還停在很舊的 Service Pack 的，這是多一個要更新的理由；昨天晨報寫的 2.4.62 SP9 是目前最新的。
  - Apache Tomcat 的 CVE-2023-45648：我們代理的 JBoss EAP 與 WebSphere Liberty 都不是用 Tomcat 當網頁容器，就我的了解不受這一筆影響，今天沒有另外查證。客戶環境裡自己另外裝的 Tomcat，或是內嵌 Tomcat 的 Spring Boot 應用程式，才是要查的對象。
  - F5 BIG-IP 的 CVE-2026-41225：先補一點背景，BIG-IP 是 F5 的負載平衡與應用程式交付設備，很多金融業客戶把它放在 OpenShift 的 ingress 或 WebSphere 的前面，對外的 TLS 常常就終結在它上面。「Incorrect Use of Privileged APIs」是 CISA 給的弱點類型名稱，意思是有權限的內部功能被用了不該用的方式；實際怎麼利用、哪些版本受影響，今天沒有讀 F5 的公告，不能多說。這是客戶網路團隊要處理的事，不是我們的產品，但我們交付的平台前面常常有它。
  - 到期日是 CISA 給美國聯邦機關的期限，對台灣的客戶沒有約束力，可以當成「原廠與 CISA 認為有多急」的參考：這次多數是三天。
- 來源：https://www.cisa.gov/known-exploited-vulnerabilities-catalog （catalogVersion 2026.12.16，dateReleased 2026-12-16）。讀的是 CISA 提供的 JSON 清單，和昨天存下來的那一份逐筆比對。22 筆的原廠公告都沒有打開。

