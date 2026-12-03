# CVE 重大新聞｜2026-12-04

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 4 則，第一則落在我們的產品線上（JBCS httpd）。四則依序是 JBCS httpd 2.4.62 SP8 修的兩個 CVE、JetBrains TeamCity On-Premises 的 build agent 冒充漏洞（9.1）、CODESYS Control 不需登入的遠端執行程式碼（9.8）、vBulletin 的 vBulletin2Shell 出現公開的概念驗證程式。OpenShift 四條舊版本線的安全更新寫在產品動態，不在這裡重複。

CISA KEV 今天沒有新增（catalogVersion 2026.11.30，共 1810 筆，和昨天相同）。

另外兩件不單獨成則：Google 在 2026-12-01 發布 Chrome 158，一次修 229 個漏洞（iThome 2026-12-03 報導寫重大 21 個、高風險 182 個、中度 21 個、低度 5 個；Windows 與 macOS 的版本是 158.0.8127.107/.108，Linux 與 Android 是 158.0.8127.107），報導沒有逐一列 CVE 編號，所以只在這裡帶過（https://www.ithome.com.tw/news/180973 ）。昨天寫過的 Cacti 4HTTP2Shell 今天沒有讀到新的進展。

預告兩件，和昨天相同：Node.js 預定在 2026-12-09 當天或稍後發布安全更新（https://seclists.org/oss-sec/2026/q4/973 ）；Samba 預告 2026-12-10 發布安全更新（https://seclists.org/oss-sec/2026/q4/972 ）。這兩個連結今天沒有重新打開。

### 【與我們的產品線相關】CVE-2026-104269、CVE-2026-106023：JBCS httpd 2.4.62 SP8 修 mod_security 檢查繞過（8.6）與 mod_md 阻斷服務（7.5）

- 發生什麼事：Red Hat 在 2026-12-03 發布 Red Hat JBoss Core Services Apache HTTP Server 2.4.62 Service Pack 8，兩張安全公告 RHSA-2026:106969 與 RHSA-2026:106968 的等級都是 Important。CVE-2026-104269 是 mod_security 解析 multipart 的 filename 參數時與後端不一致，可以繞過檢查；CVE-2026-106023 是 httpd 的 mod_md 有 NULL pointer dereference，可造成阻斷服務。
- 受影響版本：JBCS httpd 2.4.62 Service Pack 7 與更早的版本（SP8 取代 SP7）。要有載入 mod_security 或 mod_md 才分別和這兩個 CVE 有關。
- 嚴重度：Red Hat 的 CVE 頁，CVE-2026-104269 的 CVSS 3.1 為 8.6（AV:N/AC:L/PR:N/UI:N/S:C/C:N/I:H/A:N），CVE-2026-106023 的 CVSS 3.1 為 7.5（AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H）。兩個都是從網路、不需要登入。
- 是否已有修補：有，2.4.62 Service Pack 8。RPM 只提供 RHEL 8；RHEL 9、RHEL 10 用 ZIP 封存檔。
- 攻擊現況：讀到的 Red Hat 頁面沒有提到實際攻擊；不在 CISA KEV。
- 影響：直接是我們的產品線。用 JBCS httpd 加 mod_security 當 WAF 的客戶，CVE-2026-104269 代表上傳檔案的檢查規則可能被繞過，建議優先排升級；只當反向代理、沒有載入這兩個模組的，照一般維護時程。版本與升級方式見產品動態 JBCS httpd 一則。
- 來源：https://access.redhat.com/errata/RHSA-2026:106969 ；https://access.redhat.com/errata/RHSA-2026:106968 ；https://access.redhat.com/security/cve/CVE-2026-104269 ；https://access.redhat.com/security/cve/CVE-2026-106023 。

### CVE-2026-136858：JetBrains TeamCity On-Premises，不需登入就能冒充已授權的 build agent，攔截建置並拿到建置用的機密，CVSS 9.1

- 發生什麼事：The Hacker News 在 2026-12-03 報導，JetBrains 在 2026-12-02 公布 TeamCity On-Premises 的漏洞 CVE-2026-136858。能用 HTTP(S) 連到 TeamCity 伺服器的人，不需要登入，就能冒充一個既有的、已授權的 build agent；之後可以攔截派給這個 agent 的建置工作、讀到建置用的機密，並竄改建置結果與產出物。漏洞由 Jiawei Guo 在 2026-11-24 通報。
- 受影響版本：TeamCity On-Premises 的所有版本。TeamCity Cloud 不需要動作。
- 嚴重度：CVSS 9.1（報導沒有寫版本）。
- 是否已有修補：有。修正版是 2026.1.7、2026.2.3、2026.3；2021.2 或更新的版本另有安全修補外掛。暫時無法升級的，報導轉述的緩解做法是在反向代理上只允許預期的 agent IP 連 `/app/agents` 與它底下的路徑。
- 攻擊現況：JetBrains 表示沒有證據顯示已遭利用；不在 CISA KEV。報導另外提到 TeamCity 較早的 CVE-2026-63077（9.8）曾被 CISA 列為已遭利用，所以這個產品是攻擊者會盯的目標。
- 影響：TeamCity 不在我們 CI/CD 產品線追蹤的 12 個工具裡，和產品線沒有直接關係。但它的意義和產品線很近：CI/CD 伺服器上放著原始碼、簽章金鑰與部署用的憑證，冒充 build agent 等於直接拿到供應鏈的入口。客戶有自架 TeamCity 的，請儘快升級，並檢查 agent 連線的來源限制。
- 來源：https://thehackernews.com/2026/12/critical-jetbrains-teamcity-flaw-lets.html 。JetBrains 的公告 https://blog.jetbrains.com/teamcity/2026/12/cve-2026-136858/ 打不開（回 403），內容出自 The Hacker News。

### CVE-2026-127148：CODESYS Control，不需登入送出特製的連線協定請求就能遠端執行程式碼，CVSS 9.8，26 項產品受影響，其中 13 項的修正版預定 12 月才出

- 發生什麼事：CERT@VDE 在 2026-11-30 發布公告 VDE-2026-169。CODESYS Control 的 CmpChannelMgr 與 CmpChannelMgrEmbedded 元件檢查長度不正確（CWE-787，越界寫入），攻擊者不需要登入，對 online protocol 送出特製的請求就能遠端執行程式碼。同一份公告另有 4 個需要登入才能利用的漏洞：CVE-2026-127149（7.1）、CVE-2026-127147（6.5）、CVE-2026-127150（5.5）、CVE-2026-127146（4.3）。The Hacker News 在 2026-12-03 報導，這是「PLC2SHELL」研究的一部分，整個研究約 40 個漏洞、其中 11 個有 CVE 編號，研究人員在實驗室示範過打 Schneider Modicon M241 等設備。通報者是 Felix Eberstaller（Limes Security）與 Luca Borzacchiello（Nozomi Networks）。
- 受影響版本：公告列 26 項產品，分兩組。
  - 第一組 13 項，3.0.0.0 以上、低於 3.5.22.50：CODESYS Control RTE (SL)、Control RTE (for Beckhoff CX) SL、Control Win (SL)、Development System 3、Edge Gateway for Windows、Embedded Target Visu Toolkit、Gateway、HMI (SL)、OPC DA Server SL、PLCHandler、Remote Target Visu、Runtime Toolkit、Safety SIL2。
  - 第二組 13 項，3.5.0.0 以上、低於 4.24.0.0：Control for BeagleBone SL、Control for IOT2000 SL、Control for Linux ARM SL、Control for Linux SL、Control for PFC100 SL、Control for PFC200 SL、Control for PLCnext SL、Control for Raspberry Pi SL、Control for WAGO Touch Panels 600 SL、Control for emPC-A/iMX6 SL、Edge Gateway for Linux、TargetVisu for Linux SL、Virtual Control SL。
- 嚴重度：CVSS 3.1 為 9.8（AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H），出自 CERT@VDE 的公告。
- 是否已有修補：一部分有。第一組在 3.5.22.50 修正；第二組的修正版 4.24.0.0 公告寫「planned in December 2026」，還沒有出。緩解做法：用防火牆與網段隔離限制誰能連到 online protocol 的服務，遠端連線走 VPN。
- 攻擊現況：The Hacker News 寫目前沒有已知的利用（CISA 的紀錄寫 exploitation 為 none、automatable）；不在 CISA KEV。
- 影響：和我們的產品線沒有直接關係。CODESYS 是很多廠牌 PLC 與工控設備內建的執行環境，受影響的不只是 CODESYS 自己的產品，還有採用它的設備商，設備商各自的修補時程要看各家公告。客戶有 OT 環境的（製造業、公部門的水電與交通設施），重點是確認 PLC 的工程連接埠沒有暴露在辦公網路或網際網路上；第二組設備在修正版出來之前只能靠網路隔離。
- 來源：https://certvde.com/en/advisories/VDE-2026-169/ （原文讀了）；https://thehackernews.com/2026/12/critical-codesys-flaw-lets-hackers-take.html 。

### CVE-2026-137330：vBulletin 的 vBulletin2Shell，不需登入的遠端執行程式碼，概念驗證程式已公開，修補版 11 月 19 日就已發布

- 發生什麼事：The Hacker News 在 2026-12-03 報導，論壇軟體 vBulletin 的 CVE-2026-137330 在 2026-12-01 有了公開的概念驗證程式（研究人員 Duarte Santos 公開）。漏洞在處理 BBCode 附件設定時有 PHP object injection，攻擊者不需要登入就能遠端執行程式碼，被取名 vBulletin2Shell。同一次更新還修了 CVE-2026-137328（可讀取別人的私人訊息）與 CVE-2026-137329（可讀取別人儲存的搜尋）。
- 受影響版本：vBulletin 6.2.2、6.2.3、6.2.4 尚未套用 Patch Level 1 的版本；更早版本的情形報導沒有寫清楚，這裡不寫。
- 嚴重度：VulnCheck 評 CVSS 3.1 為 9.8、CVSS 4.0 為 9.3。
- 是否已有修補：有。2026-11-19 發布 6.2.2 Patch Level 1、6.2.3 Patch Level 1、6.2.4 Patch Level 1。沒有官方的暫時緩解做法。vBulletin Cloud 已自動修補。
- 攻擊現況：概念驗證程式已公開；報導寫還沒有確認的攻擊，不在 CISA KEV。
- 影響：和我們的產品線沒有直接關係。不需登入、概念驗證程式又已公開，掃描與攻擊出現的門檻很低。客戶或客戶的子公司、社群網站如果還有 vBulletin 論壇，請確認已套用 Patch Level 1，並檢查 12 月 1 日之後的存取紀錄。
- 來源：https://thehackernews.com/2026/12/critical-vbulletin-flaw-gets-public.html 。vBulletin 官方公告沒有另外打開。
