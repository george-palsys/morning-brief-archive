# CVE 重大新聞｜2026-12-25

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 4 則，都沒有標【與我們的產品線相關】：CISA KEV 新增的四筆（Quantum CatDV、Movable Type）、Trellix HX、Windows 的 SMB 簽章、DNSSEC 驗證缺陷。每一個寫出編號的 CVE 都查了 Red Hat、NVD、CISA KEV、EPSS（12/25 02:12 查）。

我們產品自己的 CVE（Turbonomic 與 Concert 的 CVE-2026-158198、3scale 的 CVE-2026-154632、Palsys One 的 CVE-2026-143945）寫在 [產品動態](products.md)，不在這裡重複。

CISA KEV 今天讀到的是 catalogVersion 2026.12.23，共 1867 筆，比昨天的 1863 多 4 筆，寫在第一則。

### CISA KEV 新增四筆，期限都是 12-26：Quantum CatDV 的 CVE-2026-156441、CVE-2026-156442，Movable Type 的 CVE-2026-125615、CVE-2026-144980

- 發生什麼事：CISA KEV（已知遭利用漏洞清單）今天讀到 catalogVersion 2026.12.23，共 1867 筆，比昨天的 1863 多 4 筆。四筆都是 2026-12-23 加入、2026-12-26 到期，期限只有三天。
  - CVE-2026-156441：Quantum CatDV（影音素材管理系統）沒有限制建立使用者帳號，缺少身分驗證。
  - CVE-2026-156442：Quantum CatDV 的 SQL 注入。The Hacker News 的報導寫，這兩個是在一家執行 CatDV Server 10.8.0 的客戶環境被當成零時差漏洞利用：攻擊者建立管理員帳號，再用報表功能寫入檔案。
  - CVE-2026-125615：Six Apart Movable Type（部落格與內容管理系統）的作業系統指令注入，位置在 mt-wizard.cgi。
  - CVE-2026-144980：Movable Type Data API 的問題（清單上的名稱是 Observable Discrepancy）。
  - SecurityWeek 的報導另外提到第三個 Movable Type 漏洞 CVE-2026-139968（Perl 程式碼注入）：Six Apart 在 12月24日更新公告說已遭利用，但今天的 KEV 沒有列。
- 受影響版本：CatDV：NVD 的說明寫 CatDV Server 10.8.1 之前的版本。Movable Type：見下面修補版本，早於這些版本的都受影響。
- 嚴重度：CatDV：CVE-2026-156441 是 9.1；CVE-2026-156442 通報單位給 7.7、NVD 評 8.1。Movable Type：CVE-2026-125615 與 CVE-2026-139968 的 CVSS 4.0 是 9.3，CVE-2026-144980 是 8.7。見下面的查證。
- 是否已有修補：都有。
  - CatDV：NVD 的說明指向 10.8.1。
  - CVE-2026-125615：2026-12-01 修在 Movable Type 9.3.2、9.0.12、8.8.8（Premium 是 9.3.2、9.0.12、2.20）。
  - CVE-2026-144980：2026-12-22 修在 9.3.3、9.0.13、8.8.9（Premium 是 9.3.3、9.0.13、2.21）。CVE-2026-139968 的修正版本報導怎麼寫我沒有記清楚，不寫。
- 攻擊現況：四筆都在 CISA KEV 上，已有人實際利用。CVE-2026-125615 的 EPSS 是 0.74634，是今天查的 CVE 裡最高的。
- 影響：都不是我們代理的產品。
  - Movable Type 在日本與臺灣的企業官網、機關網站還看得到。客戶有用的話，12月1日與12月22日兩批更新都要裝，只裝第一批不夠。
  - CatDV 是媒體業用的系統，我們的金融與公部門客戶比較少見；有影音製作單位的可以問一下。
  - 昨天寫的兩筆（ServiceNow、Apple 各一筆，編號見昨天的晨報）期限是今天 12-25。
  - 到期日是美國聯邦機關的期限，對我們的客戶沒有強制力，可以當成排修補順序的參考。
  - 讀的是 The Hacker News、SecurityWeek 的報導與 KEV 的清單資料；Quantum 與 Six Apart 的原廠公告沒有打開。
- 來源：https://thehackernews.com/2026/12/hackers-exploit-two-quantum-catdv-zero.html （2026-12-24）；https://www.securityweek.com/three-movable-type-vulnerabilities-exploited-in-attacks/ （2026-12-24）；https://www.cisa.gov/known-exploited-vulnerabilities-catalog （catalogVersion 2026.12.23）。讀了兩篇報導與清單的 JSON 資料；原廠公告沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-156441：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Analyzed，CNA（cve@mitre.org） 的 CVSS 3.1 9.1，CWE-306；KEV：已列入（加入 2026-12-23，到期 2026-12-26，catalogVersion 2026.12.23）；EPSS：0.01404，百分位 0.74183（分數日期 2026-12-24）（12/25 02:12 查）
  - CVE-2026-156442：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Analyzed，CNA（cve@mitre.org） 的 CVSS 3.1 7.7、NVD 的 CVSS 3.1 8.1，CWE-89；KEV：已列入（加入 2026-12-23，到期 2026-12-26，catalogVersion 2026.12.23）；EPSS：0.00868，百分位 0.60734（分數日期 2026-12-24）（12/25 02:12 查）
  - CVE-2026-125615：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Analyzed，CNA（vultures@jpcert.or.jp） 的 CVSS 4.0 9.3、CNA（vultures@jpcert.or.jp） 的 CVSS 3.0 9.8，CWE-78；KEV：已列入（加入 2026-12-23，到期 2026-12-26，catalogVersion 2026.12.23）；EPSS：0.74634，百分位 0.99518（分數日期 2026-12-24）（12/25 02:12 查）
  - CVE-2026-144980：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Analyzed，CNA（vultures@jpcert.or.jp） 的 CVSS 4.0 8.7、CNA（vultures@jpcert.or.jp） 的 CVSS 3.0 7.5，CWE-203；KEV：已列入（加入 2026-12-23，到期 2026-12-26，catalogVersion 2026.12.23）；EPSS：0.01172，百分位 0.69279（分數日期 2026-12-24）（12/25 02:12 查）
  - CVE-2026-139968：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Deferred，CNA（vultures@jpcert.or.jp） 的 CVSS 4.0 9.3、CNA（vultures@jpcert.or.jp） 的 CVSS 3.0 9.8，CWE-94；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.01089，百分位 0.67268（分數日期 2026-12-24）（12/25 02:12 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 15 個 CVE 都查了 Red Hat 的 CVE 資料，其中 10 個回 404。

### Trellix HX 的三個重大漏洞遭利用：CVE-2026-107101、CVE-2026-107105、CVE-2026-13403，最高 CVSS 10.0，可不登入執行指令

- 發生什麼事：The Hacker News 2026-12-24 的報導。端點偵測與回應產品 Trellix HX（原 FireEye HX）的管理主機有三個重大漏洞，已經被用來攻擊。
  - CVE-2026-107101：用 Host 標頭注入繞過身分驗證。
  - CVE-2026-107105：繞過身分驗證後可以上傳任意檔案。
  - CVE-2026-13403：伺服器端請求偽造（SSRF），可讓沒有登入的人在主機上執行指令。
- 受影響版本：報導寫的是 Trellix HX 的管理主機（HX Console）；確切的版本範圍我沒有記下來，不寫。
- 嚴重度：Trellix 給的 CVSS 4.0 分數：CVE-2026-107101 是 9.2、CVE-2026-107105 是 9.2、CVE-2026-13403 是 10.0。
- 是否已有修補：有，是 hotfix。報導寫的是 HX-DMZ HF1。暫時的做法是限制誰連得到管理介面（WebUI）、SSH 與 3000 埠。
- 攻擊現況：已遭利用。報導寫 Trellix 在 2026-12-05 確認是零時差攻擊，荷蘭的 NCSC-NL 發出警告，歐盟的已遭利用漏洞清單在 2026-12-16 列入。美國 CISA 的 KEV 今天沒有列這三個。
- 影響：不是我們代理的產品，但金融業與公部門有人在用（含 FireEye 時期留下來的）。
  - 資安產品的管理主機被打下來，等於攻擊者拿到所有端點的控制權；這一類要排在最前面。
  - 先確認管理介面有沒有對不該連的網段開放，再排 hotfix。
  - 只讀了 The Hacker News 的報導，Trellix 的公告沒有打開。
- 來源：https://thehackernews.com/2026/12/attackers-exploit-3-critical-trellix-hx.html （2026-12-24）。讀了報導；Trellix 的公告沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-107101：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Awaiting Analysis，CNA（trellixpsirt@trellix.com） 的 CVSS 4.0 9.2，CWE-290；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.00699，百分位 0.55010（分數日期 2026-12-24）（12/25 02:12 查）
  - CVE-2026-107105：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Awaiting Analysis，CNA（trellixpsirt@trellix.com） 的 CVSS 4.0 9.2，CWE-288；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.00702，百分位 0.55147（分數日期 2026-12-24）（12/25 02:12 查）
  - CVE-2026-13403：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Awaiting Analysis，CNA（trellixpsirt@trellix.com） 的 CVSS 4.0 10.0，CWE-918；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.00679，百分位 0.54235（分數日期 2026-12-24）（12/25 02:12 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 15 個 CVE 都查了 Red Hat 的 CVE 資料，其中 10 個回 404。

### SMB 簽章的 CVE-2026-126983：Microsoft 承認 Windows 也受影響而且還沒有修補；Samba 已在 12月10日修好

- 發生什麼事：The Hacker News 2026-12-24 的報導。SMB 3.1.1 用 AES-GMAC 做簽章時，在 SMB Multichannel 的工作階段綁定會重複使用 nonce（只能用一次的數值）。重複使用會洩漏簽章金鑰，攻擊者之後可以偽造簽章。這個漏洞先前的晨報沒有寫過。
- 受影響版本：報導寫 Windows 11 23H2 到 26H2、Windows Server 2022 與 2025。Samba 這一側，Red Hat 的 CVE 資料是同一個編號。
- 嚴重度：Microsoft 評 CVSS 7.4，類型是 spoofing；Red Hat 評 Important、7.4。報導寫 Samba 專案自己給 8.1。
- 是否已有修補：Windows 還沒有，報導引用 Microsoft 的說法是正在開發安全更新。Samba 已在 2026-12-10 修好，版本是 4.25.3、4.24.10、4.23.14，做法是拿掉 AES-GMAC。
  - Microsoft 給的暫時措施：要求 SMB 加密。報導提到用 RDMA 的環境有例外，強制加密可能造成藍色當機畫面（Bug Check 0x27），要先看 Microsoft 的說明。
- 攻擊現況：報導寫已公開揭露、沒有看到實際攻擊；不在 CISA KEV。
- 影響：不是我們代理的產品，但檔案伺服器幾乎每個客戶都有。
  - 攻擊者要先能在網路上攔截或參與 SMB 連線；風險最高的是跨網段、沒有加密的檔案分享。
  - Windows 檔案伺服器：修補出來之前，評估能不能開 SMB 加密；有 RDMA（例如 Storage Spaces Direct、Hyper-V 用的 SMB Direct）的環境先不要動，照 Microsoft 的說明做。
  - Linux 上的 Samba：更新到上面的版本。RHEL 的修正公告今天沒有查。
  - 只讀了 The Hacker News 的報導與 Red Hat 的 CVE 資料，Microsoft 的公告沒有打開。
- 來源：https://thehackernews.com/2026/12/microsoft-warns-of-unpatched-smb-flaw.html （2026-12-24）；Red Hat 的 CVE 資料 https://access.redhat.com/security/cve/CVE-2026-126983 。讀了報導與 CVE 資料；Microsoft 的公告沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-126983：Red Hat：Important，CVSS 3.1 7.4（分數狀態 verified，沒有標 draft）；NVD：Awaiting Analysis，CNA（secalert@redhat.com） 的 CVSS 3.1 7.4，CWE-323；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.01127，百分位 0.68204（分數日期 2026-12-24）（12/25 02:12 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 15 個 CVE 都查了 Red Hat 的 CVE 資料，其中 10 個回 404。

### DNSSEC 的驗證缺陷讓攻擊者替別人的網域偽造「不存在」的答案：BIND 9 是 CVE-2026-11721、Unbound 是 CVE-2026-44690、PowerDNS Recursor 是 CVE-2026-52688

- 發生什麼事：The Hacker News 2026-12-23 的報導。Palo Alto Networks 的 Unit 42 與三所美國大學的研究人員公開一項研究：幾套主流的 DNS 遞迴解析器在驗證 DNSSEC 簽章時，沒有確實檢查簽章紀錄（RRSIG）裡的標籤數。攻擊者只要控制一個被委派的子網域，就能讓解析器把假的答案寫進快取。
  - 手法和「aggressive NSEC」有關：解析器會用已經驗證過的「這一段名稱不存在」的紀錄，自己推論出其他查詢的答案，不再去問上游。
  - Red Hat 對 Unbound 這一筆的說明：攻擊者可以操控同一層其他網域（sibling zones）的解析結果，屬於快取污染。
- 受影響版本：BIND 9、Unbound（1.7.0 到 1.25.1）、PowerDNS Recursor、Knot Resolver。Knot Resolver 沒有 CVE 編號。
- 嚴重度：三個 CVE 的通報單位都給 CVSS 3.1 的 7.5；Red Hat 對 Unbound 的 CVE-2026-44690 評 8.6，對 BIND 的 CVE-2026-11721 評 7.5。
- 是否已有修補：有，而且是 2026-07-22 就發了，研究細節現在才公開。
  - BIND 9：9.20.26、9.21.24、9.20.26-S1。報導沒有寫 9.18 線的修正版本。
  - Unbound：1.25.2。
  - PowerDNS Recursor：5.2.12、5.3.9、5.4.4。
  - Knot Resolver：5.7.7、6.4.1。
- 攻擊現況：報導寫沒有已知的實際攻擊；三個都不在 CISA KEV。
- 影響：不是我們代理的產品，但客戶內部的 DNS 很多就是這幾套。
  - 修補已經出了五個月。客戶自己架遞迴解析器的，確認版本有沒有到上面的號碼；研究細節公開之後，被利用的機會會變高。
  - Red Hat 把 BIND 與 Unbound 都評為 Important；RHEL 上的套件是否都已更新，今天沒有查。
  - OpenShift 叢集內的 DNS 是 CoreDNS，不在這份研究點名的四套裡；CoreDNS 受不受影響報導沒有寫，我不能下結論。
  - 只讀了 The Hacker News 的報導與 Red Hat 的 CVE 資料，研究論文與各專案的公告沒有打開。
- 來源：https://thehackernews.com/2026/12/dnssec-flaw-let-attackers-trick-major.html （2026-12-23）；Red Hat 的 CVE 資料 https://access.redhat.com/security/cve/CVE-2026-44690 、https://access.redhat.com/security/cve/CVE-2026-11721 。讀了報導與 CVE 資料；研究論文沒有打開。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-11721：Red Hat：Important，CVSS 3.1 7.5（分數狀態 verified，沒有標 draft）；NVD：Analyzed，CNA（security-officer@isc.org） 的 CVSS 3.1 7.5，CWE-1284；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.00395，百分位 0.35619（分數日期 2026-12-24）（12/25 02:12 查）
  - CVE-2026-44690：Red Hat：Important，CVSS 3.1 8.6（分數狀態 verified，沒有標 draft）；NVD：Analyzed，CNA（sep@nlnetlabs.nl） 的 CVSS 3.1 7.5，CWE-345；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.00153，百分位 0.04382（分數日期 2026-12-24）（12/25 02:12 查）
  - CVE-2026-52688：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：Awaiting Analysis，CNA（security@open-xchange.com） 的 CVSS 3.1 7.5，CWE-295、CWE-345；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.00122，百分位 0.02021（分數日期 2026-12-24）（12/25 02:12 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 15 個 CVE 都查了 Red Hat 的 CVE 資料，其中 10 個回 404。
