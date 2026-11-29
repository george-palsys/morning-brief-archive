# CVE 重大新聞｜2026-11-30

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 4 則。第一則和我們的產品線相關：Linux kernel 的 NFS 伺服器漏洞，Red Hat 評為 Critical，OpenShift 4 與 5 的 RHCOS 都列為受影響。其餘三則是路由器與開源函式庫。今天沒有原廠對我們的 26 項產品發新的安全公告；CISA KEV 今天沒有新增（catalogVersion 仍是 2026.11.27）。

### 【與我們的產品線相關】CVE-2026-99362：Linux kernel 的 NFS 伺服器（nfsd）不需登入就能觸發 heap overflow，研究者稱為 NFS2ROOT，Red Hat 評 Critical

- 發生什麼事：2026-11-28 有人把這個漏洞轉貼到 oss-security 郵件論壇，並附上 OpenSec 的公告。漏洞在 kernel 內建的 NFS 伺服器 nfsd：NFSv4.1 的用戶端可以把回覆快取的大小協商到最小值，讓每個 session slot 的快取緩衝區變成 0 位元組，再用特製的 COMPOUND 請求讓伺服器把整份回覆複製進去，寫到 kernel heap 物件的外面。OpenSec 寫一條不需登入的 TCP 連線（tcp/2049）就能越界寫入 61 位元組，串起來可以拿到 root shell；這個錯誤從 Linux 3.16（2014 年）就在。OpenSec 的時間表寫 CVE 在 2026-11-20 公開，Red Hat 的頁面寫 2026-11-19 公開。上游的修正是 commit 5d5a72e965c8。
- 受影響版本：OpenSec 寫凡是用 kernel 內建的 nfsd 提供 NFSv4.1 或 4.2、而且 tcp/2049 連得到的 Linux 主機都受影響。Red Hat 頁面列為受影響、還沒有列出修正 errata 的：Red Hat Enterprise Linux 6、Red Hat Enterprise Linux 7、Red Hat Enterprise Linux 9、Red Hat OpenShift Container Platform 4（rhel-coreos-8 與 rhel-coreos-9）、Red Hat OpenShift Container Platform 5（rhel-coreos-9 與 rhel-coreos-10）。
- 嚴重度：OpenSec 寫 9.8（Critical）；Red Hat 評 Critical，9.4（CVSS 3.1）。兩邊分數不同，各自照抄。
- 是否已有修補：上游修在 Linux 6.12.117、6.18.61、7.3.2 與 7.4-rc1，更新 kernel 後要重開機。Red Hat 已出的 errata：Red Hat Enterprise Linux 8 是 RHSA-2026:103817（kernel）與 RHSA-2026:103838（kernel-rt），2026-11-26；Red Hat Enterprise Linux 8.6 的延伸支援是 RHSA-2026:104030，2026-11-27；Red Hat Enterprise Linux 10.0 Extended Update Support 是 RHSA-2026:104032，2026-11-27；Red Hat Enterprise Linux 10.2 Extended Update Support 是 RHSA-2026:104044，2026-11-27。Red Hat Enterprise Linux 9 與 OpenShift 的 RHCOS 今天還沒有列出修正版本。oss-security 的貼文寫 Debian 已有更新。
- 攻擊現況：OpenSec 寫它做出了可以拿到 root 的攻擊程式，但沒有公開。今天讀的三個頁面都沒有寫已經有實際攻擊；不在 CISA KEV。
- 影響：和我們的產品線相關的是 OpenShift 與跑在 Linux 上的節點。Red Hat 寫 Red Hat Enterprise Linux 預設不會啟用 kernel 內建的 NFS 伺服器，只有設定成對外提供 NFSv4.1 或 4.2 分享的系統才會曝露，不當 NFS 伺服器的主機不受這個漏洞影響。所以要先找的是「誰在當 NFS 伺服器」：拿一台 Linux 主機用 nfsd 匯出目錄、給 OpenShift 或 Rancher / RKE2 叢集當 PersistentVolume 後端，那一台才是曝露點。修補出來之前，Red Hat 給的緩解做法是不需要就停用 nfs-server，需要的話用防火牆把 2049 埠限制給信任的來源；停用服務會中斷現有的 NFS 連線，要排時間做。SUSE 與其他發行版的修補狀態今天沒有查。
- 來源：https://opensec.in/blog/nfs2root-cve-2026-99362 ；https://seclists.org/oss-sec/2026/q4/915 ；https://access.redhat.com/security/cve/CVE-2026-99362

### CVE-2026-138278、CVE-2026-138279、CVE-2026-138227、CVE-2026-138225、CVE-2026-138226、CVE-2026-138165：D-Link 三款路由器（DIR-X1860Z、R95、R15）六個可遠端利用的漏洞，攻擊手法已公開

- 發生什麼事：GitHub Advisory Database 在 2026-11-29 收錄六筆 D-Link 路由器的漏洞，敘述都寫可以從遠端發動，而且攻擊手法已經公開。DIR-X1860Z 1.0.7.260821.161908 兩筆：CVE-2026-138278 是 routerd 元件 liblubus.so 的 hexString2bin 函式 stack-based buffer overflow；CVE-2026-138279 是 /www/cgi-bin/telnet 的參數 x 可以注入作業系統指令。R95 1.04B04Beta 三筆，都是注入作業系統指令：CVE-2026-138227（SetTimeSettings 的參數 TZLocation）、CVE-2026-138225（SetQoSHostInfo 的參數 Hostname）、CVE-2026-138226（SetSecureDNSSettings 的參數 URI）。R15（到 1.22 為止的版本）一筆：CVE-2026-138165，/flupl/nodered 的參數 filename 可以注入作業系統指令。
- 受影響版本：D-Link DIR-X1860Z 1.0.7.260821.161908、D-Link R95 1.04B04Beta、D-Link R15 到 1.22 為止的版本。
- 嚴重度：六筆在 GitHub Advisory Database 都是 10.0（CVSS 3.1）與 9.3（CVSS 4.0）。這六筆都標示為 GitHub 尚未審查（unreviewed）。
- 是否已有修補：頁面沒有寫修補版本，也沒有原廠公告的連結；有沒有修補無法確認。
- 攻擊現況：攻擊手法已公開；沒有看到實際遭利用的報告，不在 CISA KEV。
- 影響：和我們的產品線沒有直接關係。這是家用與小型辦公室等級的路由器，分點或居家辦公環境可能有。同一天 GitHub Advisory Database 還收錄了 D-Link DIR-629、DIR-620S 與 Tenda 多款路由器的漏洞，今天沒有逐筆寫。管理介面不要對外，韌體有新版就更新。
- 來源：https://github.com/advisories/GHSA-vcpp-gg6g-rp8c ；https://github.com/advisories/GHSA-p68h-rwqv-3fwx ；https://github.com/advisories/GHSA-m632-2cjx-h747 ；https://github.com/advisories/GHSA-65hq-6qv8-4gcf ；https://github.com/advisories/GHSA-5ffj-4v3f-7f4r ；https://github.com/advisories/GHSA-rcxx-rqp4-92pc

### CVE-2026-138374、CVE-2026-138377、CVE-2026-138376：Python 的 SSH 函式庫 AsyncSSH 三個漏洞，ProxyCommand 可被注入參數，修在 2.24.2

- 發生什麼事：GitHub Advisory Database 在 2026-11-29 收錄 AsyncSSH 的三筆漏洞。CVE-2026-138374：ProxyCommand 裡的 %h、%n、%r 代入主機名稱或使用者名稱時可以被注入額外的參數。CVE-2026-138377：和 known_client_hosts 裡的 X.509 憑證有關，影響 host-based 驗證的信任判斷。CVE-2026-138376：啟用 trust_client_host 時，host-based 驗證所信任的金鑰會沿用到後續的嘗試。
- 受影響版本：CVE-2026-138374 是 AsyncSSH 2.7.0 到 2.24.2 之前；CVE-2026-138377 是 AsyncSSH 1.13.1 到 2.24.2 之前；CVE-2026-138376 的起始版本今天沒有記下，修正版本是 2.24.2。
- 嚴重度：CVE-2026-138374 是 7.5（CVSS 3.1）與 7.7（CVSS 4.0）；CVE-2026-138377 是 6.8（CVSS 3.1）與 7.6（CVSS 4.0）；CVE-2026-138376 是 5.9（CVSS 3.1）與 7.4（CVSS 4.0）。分數出自 GitHub Advisory Database。
- 是否已有修補：有，AsyncSSH 2.24.2。
- 攻擊現況：頁面沒有寫遭利用。
- 影響：和我們的產品線沒有直接關係。AsyncSSH 是 Python 的 SSH 函式庫；自己寫的維運腳本或自動化平台如果用到，而且主機名稱、使用者名稱來自外部輸入又有設 ProxyCommand，第一筆就成立。用 `pip show asyncssh` 可以看版本。AsyncSSH 自己 repository 上的公告（GHSA-54qj-68m2-5346、GHSA-4hgp-7gmx-wvfg）今天沒有打開，內容出自 GitHub Advisory Database。
- 來源：https://github.com/advisories/GHSA-2q46-77pw-8pgf ；https://github.com/advisories/GHSA-ffvr-qhv7-7p2m ；https://github.com/advisories/GHSA-g8x2-2xvf-wjqh

### CVE-2026-137992：XML 解析函式庫 libexpat 到 2.11.0 為止的版本，DTD 裡重複宣告屬性可讓解析耗掉大量 CPU

- 發生什麼事：GitHub Advisory Database 在 2026-11-27 收錄 CVE-2026-137992。libexpat 的 lib/xmlparse.c 裡 defineAttribute() 沒有偵測重複的非 ID、#IMPLIED 或 #REQUIRED 屬性宣告；在文件內部的 DTD 重複寫 ATTLIST 宣告，解析時 storeAtts() 的 CPU 用量會隨宣告數量成平方成長，造成阻斷服務。
- 受影響版本：libexpat 到 2.11.0 為止的版本。
- 嚴重度：7.5（CVSS 3.1）與 8.7（CVSS 4.0），出自 GitHub Advisory Database。
- 是否已有修補：參考連結有 libexpat 的 pull request https://github.com/libexpat/libexpat/pull/1537 ；修正放進哪一個發行版本，頁面沒有寫，今天沒有確認。
- 攻擊現況：頁面沒有寫遭利用。
- 影響：libexpat 是很多軟體內含的 XML 解析函式庫，會接收外部 XML 的服務才有被打的機會，後果是服務變慢或停擺，不是資料外洩。Red Hat 的 CVE 頁今天查不到這一筆（回 404），RHEL 與我們的產品有沒有受影響無法確認，所以沒有標成與產品線相關。
- 來源：https://github.com/advisories/GHSA-3h8c-j6x8-w4cj
