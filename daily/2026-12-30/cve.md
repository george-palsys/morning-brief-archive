# CVE 重大新聞｜2026-12-30

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 3 則，前 2 則標【與我們的產品線相關】：Linux 核心的 IPv6 防火牆繞過（BunkerBuster）、QEMU 的虛擬機逃逸，以及 CISA KEV 新增的三筆。寫出編號的 6 個 CVE 都查了 Red Hat、NVD、CISA KEV、EPSS（12/30 02:10 查）。

今天 26 項產品都沒有新的安全公告。前 2 則不是我們產品自己的公告，是 Red Hat 的 CVE 資料把 OpenShift 的 RHCOS 映像列為受影響。

CISA KEV 今天讀到的是 catalogVersion 2026.12.28，共 1870 筆，比昨天（2026.12.23，1867 筆）多 3 筆，都是 2026-12-28 加入。

### 【與我們的產品線相關】Linux 核心「BunkerBuster」CVE-2026-157642：可以讓外部 IPv6 流量碰到被防火牆擋住的服務；本月修過 CVE-2026-139281 的不算修好

- 發生什麼事：The Hacker News 2026-12-29 報導：資安研究公司 Ikotas Labs 在 12月28日示範，Linux 核心的一個漏洞可以讓來自公開 IPv6 網路的流量，連到伺服器自己的防火牆擋住的 SSH 服務。漏洞叫 BunkerBuster，編號 CVE-2026-157642。
  - 成因：大的 IPv6 封包被切成分段送來時，核心的連線追蹤（conntrack）會先重組，防火牆再檢查。分段資料前面有其他 IPv6 選用標頭時，核心記錯了「目的埠」那一段的位置。防火牆檢查的是一個埠，核心實際把流量送到另一個埠。
  - 和 CVE-2026-139281 的關係：那是本月稍早修補的另一個 IPv6 防火牆繞過，在同一段重組程式碼裡，但出錯的方式不同。兩個各有各的修正，裝了一個不會修好另一個。
  - 示範的範圍：直接連 TCP 2222 埠逾時（被防火牆丟掉）；經由漏洞再連，拿到 OpenSSH 的版本字串，之後用密碼以一般使用者登入。Ikotas 說服務自己的身分驗證仍然有效。
  - 研究人員在 Ubuntu 與 Arch Linux 上重現。示範沒有涵蓋 IPv4 規則、獨立的防火牆設備與雲端的安全群組。
- 受影響版本：報導寫：問題從 2014 年 1 月的 3.13 版進入主線核心，也被帶進較舊的 3.10.23 與 3.12.4。
  - 核心的修正第一次出現在：6.6.166、6.12.123、6.18.69、7.3.10；7.4 以後已包含。
  - 5.10、5.15、6.1 系列沒有列出修正版本。報導提醒這不代表那些核心安全，發行版可以自己回補。
  - Red Hat 的 CVE 資料（今天讀的）：RHEL 6、7、8、9、10 的 kernel，以及 OpenShift Container Platform 4 與 5 的 RHCOS 映像，都列為 Affected，還沒有修正公告。
- 嚴重度：Red Hat 評 Important，CVSS 3.1 是 7.6（分數狀態 draft）。NVD 的狀態是 Received，還沒有分數。
  - 報導指出 Red Hat 的紀錄把影響描述成可能造成不穩定或阻斷服務，不是防火牆繞過。我今天讀到的 Red Hat 資料標題是「netfilter: nf_conntrack_reasm: do not set transport header to fragment header」。
  - Ubuntu 評 Medium（報導轉述）。
  - 較早的 CVE-2026-139281：Red Hat 評 Critical，9.1。
- 是否已有修補：上游核心已有修正版本；報導當天 Ubuntu、Debian、RHEL、Amazon Linux 的穩定版都還沒有出修正的核心。
  - Debian 12 與 13 的安全核心 6.1.195-1 與 6.12.122-1：在較早那一筆標為已修正，在 BunkerBuster 這一筆標為仍受影響（報導轉述）。
  - 暫時的做法：報導找到的只有 Red Hat 的緩解建議，不需要 IPv6 的地方把 IPv6 關掉。Red Hat 的資料今天讀到的指令是 `sysctl -w net.ipv6.conf.all.disable_ipv6=1` 與 `sysctl -w net.ipv6.conf.default.disable_ipv6=1`。報導提醒，這會讓依賴 IPv6 的應用程式、服務與容器網路失效。
  - 較早那一筆（CVE-2026-139281）的 Red Hat 資料另外寫：不支援停用 IPv6 的 OpenShift 部署，請看 https://access.redhat.com/kb/7150860 的診斷步驟與建議。這一篇今天沒有打開。
- 攻擊現況：沒有攻擊的報告，只有研究人員的示範。沒有列入 CISA KEV（今天的清單 catalogVersion 2026.12.28 核對過）。
- 影響：標【與我們的產品線相關】的依據：Red Hat 的 CVE 資料把 OpenShift Container Platform 4 與 5 的 RHCOS 映像列為 Affected。
  - 最容易漏掉的情況：客戶 12 月已經為 CVE-2026-139281 更新過核心，以為 IPv6 防火牆繞過已經處理完。這一筆要另外追。
  - 實際風險要看環境：要有 IPv6 分段從外部送得到沒修補的主機，而且經過 conntrack 重組。沒有對外 IPv6 的環境，從外部打不到。這是依報導的條件整理的。
  - OpenShift 節點上能不能直接套用「關掉 IPv6」的緩解，不要自己判斷；Red Hat 在較早那一筆明講 OpenShift 有不支援的情況。等 Red Hat 的修正公告。
  - RKE2、NKP 的節點用的是客戶自己選的 Linux 發行版，要看各發行版的公告。SUSE 的公告今天沒有查。
  - 只讀了 The Hacker News 的報導與 Red Hat 的 CVE 資料；Ikotas Labs 的原文、kernel.org、Ubuntu、Debian、Amazon Linux 的頁面都沒有打開。
- 來源：https://thehackernews.com/2026/12/new-bunkerbuster-linux-kernel-flaw-lets.html （2026-12-29）；Red Hat 的 CVE 資料 https://access.redhat.com/security/cve/CVE-2026-157642 （公開日 2026-12-22）。讀了報導與 Red Hat 的資料；Ikotas Labs 的原文與各發行版的頁面沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-157642：Red Hat：Important，CVSS 3.1 7.6（分數狀態 draft）；NVD：Received，沒有分數；KEV：未列入（catalogVersion 2026.12.28）；EPSS：0.00295，百分位 0.23117（分數日期 2026-12-29）（12/30 02:10 查）
  - CVE-2026-139281：Red Hat：Critical，CVSS 3.1 9.1（分數狀態 verified，沒有標 draft）；NVD：Received，NVD 上的另一個來源（416baaa9） 的 CVSS 3.1 9.1；KEV：未列入（catalogVersion 2026.12.28）；EPSS：0.01625，百分位 0.77643（分數日期 2026-12-29）（12/30 02:10 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 6 個 CVE 都查了 Red Hat 的 CVE 資料，3 個有資料，3 個回 404。

### 【與我們的產品線相關】QEMU 的虛擬機逃逸漏洞 CVE-2026-137688：虛擬機裡有管理員權限就可能在主機上執行程式碼；修補後虛擬機要整個關機再開，重開機不算

- 發生什麼事：The Hacker News 2026-12-29 報導：德國主機商 netcup 要求客戶把虛擬伺服器整個關機再開，以套用 QEMU 的修正；沒有在期限前做的，主機商會自己強制斷電重啟。
  - 漏洞在 vhost-net（QEMU 的虛擬網路卡加速路徑），是釋放後使用（use-after-free）。有這種網路卡的虛擬機可以重新啟用 QEMU 已經釋放的網路佇列，主機核心接著把攻擊者部分可控的資料寫進 QEMU 已經不擁有的記憶體。
  - 為什麼重開機不夠：修正在主機上，不在客戶的系統裡。每臺虛擬機是主機上的一個 QEMU 程序，程序要整個停掉再啟動才會用新的程式。Proxmox 對使用者說的也一樣：關機再開，或線上遷移到已經更新的主機。
  - 11月25日私下通報，上週公開。發現者是資安公司 Wakefield 的 Özgün Kültekin。
- 受影響版本：Red Hat 的 CVE 資料（今天讀的）：問題是 QEMU 5.1.0 引入的，RHEL 6、7 與 8.4 不受影響。
  - Red Hat 列為 Affected 的：RHEL 8（virt:rhel 模組的 qemu-kvm）、RHEL 9、RHEL 10 的 qemu-kvm，以及 OpenShift Container Platform 4 與 5 的 RHCOS 映像。
  - 研究人員的實驗室測試（報導轉述）：Proxmox VE 9.2 上 22 次有 22 次拿到主機的 root（那裡的 QEMU 以 root 執行、沒有 seccomp 沙箱）；Debian 13 與 Ubuntu 26.04 也多次成功。
  - AlmaLinux 10.2 開著 SELinux 強制模式時，要再加上 libvirt 管理層的第二個漏洞才拿得到主機 root；那個漏洞已另外通報。
- 嚴重度：Red Hat 評 Important，CVSS 3.1 是 8.2（分數狀態 draft）。NVD 的狀態是 Awaiting Analysis，上面的 8.2 是 Red Hat 給的。
  - Red Hat 的說明寫：這個問題不只是阻斷服務，已經有人示範在 QEMU 主機程序裡執行程式碼。
  - Red Hat 也寫：在 RHEL 上，QEMU 程序由 libvirt 以非特權使用者執行，並被 SELinux 限制在每臺虛擬機各自的 sVirt 範圍內；逃出來的虛擬機只拿得到那個範圍允許的權限。
  - 攻擊需要虛擬機裡的管理員權限。在主機代管的環境這個門檻很低，付費客戶本來就有。
- 是否已有修補：各平台不一樣，Red Hat 還沒有修正套件。
  - Proxmox VE：公開後隔天發布 pve-qemu-kvm 11.1.3-5；後續的 11.1.3-7 在測試套件庫。
  - Debian：所有版本都標為受影響，沒有修正套件。Ubuntu：所有版本標「Needs evaluation」，評 Medium。
  - QEMU 上游：12月28日標了 11.1.5 與 10.0.17 兩個版本，但版本標籤沒有寫是否包含這個修正。
  - Red Hat：報導說 Red Hat 在 12月29日加了一個權宜做法，把不受信任虛擬機的 virtio 網路卡從 vhost-net 改成 QEMU 自己的使用者空間網路，在 libvirt 的介面設定加 `<backend type='qemu'/>`，虛擬機要整個關機再開；代價是主機 CPU 用量略升、傳輸量略降。
  - 我今天從 Red Hat 的 CVE 資料讀到的緩解欄位寫的仍是「沒有符合條件的緩解措施」，和報導說的不一樣。可能是兩邊讀的位置不同或資料還沒同步，我沒有進一步確認。套用前請以 Red Hat 頁面當下的內容為準。
- 攻擊現況：報導查到的來源裡沒有攻擊的報告。攻擊程式沒有公開，只私下提供給維護者。沒有列入 CISA KEV（今天的清單核對過）。
- 影響：標【與我們的產品線相關】的依據：Red Hat 的 CVE 資料把 OpenShift Container Platform 4 與 5 的 RHCOS 映像列為 Affected。
  - 實際有風險的是在叢集上跑虛擬機的客戶（例如 OpenShift Virtualization），而且虛擬機裡的管理員不是完全可信任的。只跑容器的叢集沒有虛擬機可以發動這個攻擊。這是依漏洞的條件整理的，Red Hat 的資料沒有這樣逐項寫。
  - NKP 底層的 Nutanix AHV 是不是受影響，Nutanix 的安全公告清單今天最上面仍是 12月22日的兩筆，沒有看到這個編號。不能當成不受影響。
  - 修正出來之後，維護作業要排「每臺虛擬機關機再開，或線上遷移」，只更新主機套件不夠。
  - 只讀了 The Hacker News 的報導與 Red Hat 的 CVE 資料；QEMU、Proxmox、netcup、Wakefield 的原文都沒有打開。
- 來源：https://thehackernews.com/2026/12/qemu-vm-escape-flaw-forces-vps-power.html （2026-12-29）；Red Hat 的 CVE 資料 https://access.redhat.com/security/cve/CVE-2026-137688 （公開日 2026-12-22）。讀了報導與 Red Hat 的資料；QEMU、Proxmox、netcup 與研究人員的原文沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-137688：Red Hat：Important，CVSS 3.1 8.2（分數狀態 draft）；NVD：Awaiting Analysis，CNA（secalert@redhat.com） 的 CVSS 3.1 8.2，CWE-416；KEV：未列入（catalogVersion 2026.12.28）；EPSS：0.00303，百分位 0.24062（分數日期 2026-12-29）（12/30 02:10 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 6 個 CVE 都查了 Red Hat 的 CVE 資料，3 個有資料，3 個回 404。

### CISA KEV 新增三筆（2026-12-28 加入，2026-12-31 到期）：SonicWall SMA 1000、Movable Type、Rocket Terminal Emulator

- 發生什麼事：CISA 的已知遭利用漏洞清單（KEV）今天讀到 catalogVersion 2026.12.28，共 1870 筆，比昨天多 3 筆。三筆都是 2026-12-28 加入，修補期限 2026-12-31。
  - CVE-2026-152654：SonicWall SMA1000 設備，管理主控臺 REST API 的身分驗證繞過。連得到管理介面的遠端攻擊者不用登入就能讀設備設定、改安全相關的設定；SSH 連得到時，可能接管底層的作業系統。
  - CVE-2026-139968：Six Apart Movable Type 的程式碼注入。遠端攻擊者不用登入就可能執行任意 Perl 程式碼。
  - CVE-2026-155261：Rocket Software 的 Rocket Terminal Emulator Web Edition（RTE Web），重要功能缺少身分驗證。遠端攻擊者不用登入就能把它當成代理，透過 WebSocket 對它連得到的任何位址建立 TCP 連線，包括原本從外面到不了的網路與主機。
  - 以上是 KEV 清單上的說明。
- 受影響版本：KEV 清單不寫版本。NVD 的說明寫 SonicWall 那一筆是執行 12.4.x 韌體的 SMA 1000 系列。
  - The Hacker News 寫 Rocket 那一筆也影響透過 WDM 管理的 Rocket TE Desktop 部署。
- 嚴重度：三筆的分數見下面的查證。
  - SonicWall：NVD 頁面上是 CISA-ADP 給的 9.8。
  - Movable Type：JPCERT/CC 給 CVSS 4.0 的 9.3、CVSS 3.0 的 9.8。
  - Rocket：原廠給 CVSS 4.0 的 6.9、CVSS 3.1 的 7.2。The Hacker News 寫的是 7.0，和 NVD 頁面上的兩個數字都不一樣，照來源各自寫。
- 是否已有修補：KEV 的要求是依原廠指示套用緩解措施。
  - Rocket：The Hacker News 寫原廠要 RTE Web 的客戶更新到 10.3.1.5，並且不論有沒有升級，都要更換存在 RTE Web 或 WDM 連線設定裡的大型主機帳密，檢查存取與網路紀錄。
  - SonicWall 與 Movable Type 的修補版本，原廠公告今天沒有打開，不寫。
- 攻擊現況：三筆都在 KEV 上，代表 CISA 有證據顯示已被利用。三筆的「已知用於勒索軟體」欄位都是 Unknown。
  - The Hacker News：SonicWall 一週多前表示知道有疑似的利用嘗試，是否影響到客戶系統當時還沒有確認；Six Apart 確認看到利用；Rocket 說知道有「被通報的利用」。
- 影響：三個都不是我們代理的產品，所以沒有標【與我們的產品線相關】。
  - Rocket Terminal Emulator 是連大型主機用的終端機模擬軟體。金融業客戶如果有大型主機，可以問一下終端機模擬用的是哪一套、有沒有 Web 版。這是我的提醒，報導沒有寫台灣的使用情況。
  - SonicWall SMA 1000 是遠端存取（SSL VPN）設備。重點是管理介面不要對外開放。
  - 期限是對美國聯邦機關的要求，對台灣的客戶沒有約束力，可以當成修補優先順序的參考。
  - 另外提醒：KEV 上有四筆的期限是今天 2026-12-30（Google Chromium、Adobe Experience Manager、Grafana、Liferay），兩筆是 2027-01-01（Acronis Backup）。2026-12-28 的晨報逐筆寫過，今天只提名稱。
- 來源：https://www.cisa.gov/known-exploited-vulnerabilities-catalog （catalogVersion 2026.12.28，三筆都是 2026-12-28 加入）；https://thehackernews.com/2026/12/cisa-warns-of-active-exploitation-of.html （2026-12-29）。讀的是 KEV 的 JSON 清單與 The Hacker News 的報導；三家原廠的公告沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-152654：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Analyzed，CISA-ADP 的 CVSS 3.1 9.8，CWE-288；KEV：已列入（加入 2026-12-28，到期 2026-12-31，catalogVersion 2026.12.28）；EPSS：0.02665，百分位 0.86638（分數日期 2026-12-29）（12/30 02:10 查）
  - CVE-2026-139968：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Analyzed，CNA（vultures@jpcert.or.jp） 的 CVSS 4.0 9.3、CNA（vultures@jpcert.or.jp） 的 CVSS 3.0 9.8，CWE-94；KEV：已列入（加入 2026-12-28，到期 2026-12-31，catalogVersion 2026.12.28）；EPSS：0.08812，百分位 0.95464（分數日期 2026-12-29）（12/30 02:10 查）
  - CVE-2026-155261：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Modified，NVD 上的另一個來源（9119a7d8） 的 CVSS 4.0 6.9、NVD 上的另一個來源（9119a7d8） 的 CVSS 3.1 7.2，CWE-441、CWE-1390；KEV：已列入（加入 2026-12-28，到期 2026-12-31，catalogVersion 2026.12.28）；EPSS：0.01396，百分位 0.74061（分數日期 2026-12-29）（12/30 02:10 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 6 個 CVE 都查了 Red Hat 的 CVE 資料，3 個有資料，3 個回 404。
