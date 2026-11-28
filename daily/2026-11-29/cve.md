# CVE 重大新聞｜2026-11-29

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 4 則，都是 2026-11-27 到 2026-11-28 公開的。沒有一則直接落在我們的 26 項產品上，今天也沒有原廠對我們產品線發新的安全公告；第一則和 CI/CD 的寫法有關，第四則 Red Hat 已寫明 OpenShift 不受影響。CISA KEV 今天沒有新增。

### CVE-2026-137964：ToolJet 的 GitHub Actions 發行流程把 PR 標題直接塞進 shell，合併後就會執行標題裡的指令

- 發生什麼事：GitHub Advisory Database 在 2026-11-27 收錄 CVE-2026-137964（GHSA-225h-ggv2-jwmr）。ToolJet 的 GitHub Actions 發行 workflow 在 `run:` 區塊裡直接寫 `TITLE="${{ github.event.pull_request.title }}"`，PR 標題會先被代換成文字再交給 shell。對 release/* 分支送一個標題帶 shell 特殊字元的 PR，合併後標題裡的指令就會在 workflow 裡執行；這個 workflow 手上有跨 repository 的 GITHUB_TOKEN，所以還能被拿去對企業版 repository 做未經授權的合併。
- 受影響版本：ToolJet 3.21.96-LTS 之前的版本。
- 嚴重度：GitHub Advisory Database 頁面寫 9.8（CVSS 3.1）與 9.3（CVSS 4.0）。ToolJet 自己 repo 上的公告（GHSA-74h3-686h-cmvf）嚴重度寫 Moderate，而且頁面顯示「No known CVE」；兩邊的評估不一致，分數以 GitHub Advisory Database 頁面為準照抄。
- 是否已有修補：有，3.21.96-LTS。修法是把不可信的內容改用 `env:` 傳進去，在 shell 裡用加引號的 `"$TITLE"` 引用，並把 token 的權限縮到最小。
- 攻擊現況：今天讀的兩個頁面都沒有寫遭利用。
- 影響：受影響的是 ToolJet 自己的開發流程，不是我們的產品。但這個寫法在 GitHub Actions 很常見：只要 `run:` 裡直接出現 `${{ github.event.... }}` 這類外部可控制的欄位（PR 標題、分支名稱、issue 內容），就有同樣的問題。幫客戶看 CI/CD pipeline，或自己寫 workflow 時，可以拿這個案例當檢查項目。
- 來源：https://github.com/advisories/GHSA-225h-ggv2-jwmr ；https://github.com/ToolJet/ToolJet/security/advisories/GHSA-74h3-686h-cmvf

### CVE-2026-138005、CVE-2026-138004、CVE-2026-138003：TRENDnet TEW-751DR 路由器的 UPnP 相關介面有三個可遠端利用的漏洞，攻擊手法已公開

- 發生什麼事：GitHub Advisory Database 在 2026-11-28 收錄三筆 TRENDnet TEW-751DR 1.03B01 的漏洞。CVE-2026-138005：htdocs/upnpinc/gena.php 的 GENA_notify_init（UPnP Event Handler）沒有檢查參數 uri，可以注入作業系統指令。CVE-2026-138004：/soap.cgi 的 soapcgi_main（UPnP IGD 控制端點）沒有檢查參數 service，可以注入作業系統指令；這一筆也影響 TEW-733GR。CVE-2026-138003：wfadev.cgi 的 FUN_0040ed90 處理 SOAPAction 時有 stack-based buffer overflow。三筆都寫可以從遠端發動，而且攻擊手法已經公開。
- 受影響版本：TRENDnet TEW-751DR 1.03B01；CVE-2026-138004 另外寫到 TEW-733GR。
- 嚴重度：CVE-2026-138005 與 CVE-2026-138004 都是 10.0（CVSS 3.1）與 9.3（CVSS 4.0）；CVE-2026-138003 是 9.0（CVSS 3.1 與 CVSS 4.0 相同），攻擊複雜度高。分數出自 GitHub Advisory Database 頁面。
- 是否已有修補：頁面沒有寫修補版本，也沒有寫原廠的回應；有沒有修補無法確認。
- 攻擊現況：攻擊手法已公開；沒有看到實際遭利用的報告，也不在 CISA KEV。
- 影響：和我們的產品線沒有直接關係。這是小型辦公室與家用等級的無線路由器，分點或居家辦公環境如果還在用，把 UPnP 關掉、管理介面不要對外，並準備汰換。
- 來源：https://github.com/advisories/GHSA-2vqf-x4r6-jffc ；https://github.com/advisories/GHSA-qxp2-hgrm-prcv ；https://github.com/advisories/GHSA-xfpw-5g69-225c

### CVE-2026-137974：RHEL 的 tuned 在 spindown-disk profile 下可讓本機使用者以 root 執行指令，RHEL 7 與 RHEL 8 受影響

- 發生什麼事：Red Hat 在 2026-11-27 公開 CVE-2026-137974。tuned 的 spindown-disk profile 的 script 以 root 重新掛載檔案系統之前，沒有檢查掛載來源；能建立 user-space（FUSE）檔案系統的本機使用者，可以做一筆特製的掛載項目，讓指令以 root 執行。只有裝了選用套件 `tuned-profiles-compat`、啟用 spindown-disk profile、而且系統上有 FUSE 執行檔時才會成立。
- 受影響版本：Red Hat 頁面列為受影響的是 Red Hat Enterprise Linux 7、Red Hat Enterprise Linux 8，以及 Fast Datapath for RHEL 8、RHEL 9、RHEL 10。Red Hat Enterprise Linux 9 與 Red Hat Enterprise Linux 10 列為不受影響；Red Hat Enterprise Linux 6 列為不在支援範圍。
- 嚴重度：Red Hat 評為 Important，7.0（CVSS 3.1，AV:L/AC:H/PR:L/UI:N）。
- 是否已有修補：頁面今天還沒有列出修正的 errata。緩解做法是移除套件 `dnf remove tuned-profiles-compat`，或改用別的 profile，例如 `tuned-adm profile balanced`。
- 攻擊現況：頁面沒有寫遭利用。
- 影響：和我們的產品線沒有直接關係，但 WebSphere、JBoss EAP、MQ 常裝在 RHEL 7 或 RHEL 8 上。條件很窄：先確認主機有沒有裝 `tuned-profiles-compat`、現用的 profile 是不是 spindown-disk，兩個都不是就不用動。
- 來源：https://access.redhat.com/security/cve/CVE-2026-137974 ；https://bugzilla.redhat.com/show_bug.cgi?id=2585500

### CVE-2026-137898：Linux-PAM 的 pam_econf 會到目前目錄下名為 (null) 的資料夾找設定，可被用來提權；Red Hat 寫 RHEL 與 OpenShift 不受影響

- 發生什麼事：Red Hat 在 2026-11-27 公開 CVE-2026-137898。Linux-PAM 用 libeconf 編譯、而且沒有設定 vendor 目錄時，usr_conf_dir 是 NULL，搜尋路徑會變成字串「(null):/etc」，於是目前工作目錄下一個叫 (null) 的相對路徑資料夾也會被拿來找設定。攻擊者在大家都能寫入的目錄放一份特製的環境變數設定，等管理者在那個目錄裡執行有特權的指令（例如 sudo），惡意的環境變數就會被載入，達成本機提權。上游的修正在 linux-pam 的 PR #1070（頁面日期 Nov 27, 2026）。
- 受影響版本：Red Hat 頁面：Red Hat Enterprise Linux 6、7、8、9、10 都列為不受影響；Red Hat OpenShift Container Platform 4 與 5（RHCOS）列為不受影響；Red Hat Hardened Images 列為受影響。其他 Linux 發行版有沒有受影響，今天沒有查。
- 嚴重度：Red Hat 評為 Important，7.3（CVSS 3.1，AV:L/AC:L/PR:L/UI:R）。
- 是否已有修補：上游有修正的 PR；Red Hat Hardened Images 的修正版本頁面今天沒有列。
- 攻擊現況：頁面沒有寫遭利用。
- 影響：RHEL 與 OpenShift 的客戶不用動作，Red Hat 已寫明不受影響。用其他發行版當容器 base image、而且 PAM 是搭配 libeconf 編譯的環境，要看各發行版自己的公告。
- 來源：https://access.redhat.com/security/cve/CVE-2026-137898 ；https://bugzilla.redhat.com/show_bug.cgi?id=2585412 ；https://github.com/linux-pam/linux-pam/pull/1070

CISA KEV：catalogVersion 2026.11.27，共 1808 筆，和上一份晨報相同，今天沒有新增。

今天看到但沒有寫成一則的（還沒有 CVE 編號，或嚴重度不到重大）：ntfs-3g 2026.11.23 修了多個 heap overflow 與本機提權問題，CVE 編號還在申請（oss-security，2026-11-28，https://seclists.org/oss-sec/2026/q4/913 ）；Windows 上的 Vim 9.2.1421 之前的版本，job_start()、term_start()、system() 用清單當參數時會從目前目錄執行程式，嚴重度 Medium，CVE 編號還在申請（https://seclists.org/oss-sec/2026/q4/914 ）。
