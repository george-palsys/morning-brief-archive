# CVE 重大新聞｜2026-12-07

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 2 則，第一則落在我們的產品線上（OpenShift 的節點作業系統），是前兩天那一則的後續。兩則依序是 Linux kernel 防火牆繞過漏洞的修補進度（RHEL 10 與 RHEL 9 的延長支援版本有修補了，OpenShift 還沒有）、Gemini CLI 的自動分類 workflow 漏洞。週末新揭露的漏洞少，其他來源今天讀到的都是前幾天寫過的（Veeam Service Provider Console、OpenEMR、CODESYS 的 CVE-2026-127148、USB2Shell 的 CVE-2026-98232），沒有重複寫，也沒有湊數。

CISA KEV 今天沒有新增（catalogVersion 2026.12.04，共 1814 筆，和昨天相同）。

預告兩件，和前幾天相同：Node.js 預定在 2026-12-09 當天或稍後發布安全更新（https://seclists.org/oss-sec/2026/q4/973 ）；Samba 預告 2026-12-10 發布安全更新（https://seclists.org/oss-sec/2026/q4/972 ）。這兩個連結今天沒有重新打開。

### 【與我們的產品線相關】CVE-2026-139281 後續：RHEL 10 與 RHEL 9.6、9.2 的延長支援版本有修補了，OpenShift 的 RHCOS 仍列為受影響、還沒有修補

- 發生什麼事：這是 2026-12-05、12-06 晨報 CVE 第一則的後續，漏洞本身沒有新的說法：Linux kernel 的 Netfilter 連線追蹤（nf_conntrack）重組 IPv6 分片時算錯位置，不需登入就能讓有狀態防火牆的規則被繞過。今天重新讀 Red Hat 的 CVE 資料，變動在修補進度：比昨天多了六張 errata，涵蓋 RHEL 10 與 RHEL 9 的兩個延長支援版本，但 OpenShift 還是沒有。
- 受影響版本：今天 Red Hat 的 CVE 資料裡仍列為受影響（Affected）、沒有對應 errata 的有：Red Hat OpenShift Container Platform 4 的 RHCOS（openshift/ose-rhel-coreos-8 與 openshift/ose-rhel-coreos-9）、Red Hat OpenShift Container Platform 5 的 RHCOS（openshift/ose-rhel-coreos-10 與 openshift/ose-rhel-coreos-9）、Red Hat Enterprise Linux 7 與 8 的 kernel-rt、Red Hat Enterprise Linux for NVIDIA 26 的 kernel。要特別說明的一點：昨天列為受影響的「Red Hat Enterprise Linux 9 的 kernel」與「Red Hat Enterprise Linux 9 的 kernel-rt」，今天不在受影響清單裡，但已修補清單裡也沒有一張寫「Red Hat Enterprise Linux 9」（不帶小版本）的 errata，只有 9.6 與 9.2 的延長支援版本。RHEL 9 目前最新的小版本到底修了沒有，從這份資料無法確認。
- 嚴重度：沒有變。Red Hat 評 Critical，CVSS 3.1 為 9.1（AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N）。iThome 2026-12-04 的報導寫 Canonical 評 6.9，Debian 確認 Debian 12 與 13 受影響、還沒有給分數；Canonical 與 Debian 的頁面今天沒有打開。
- 是否已有修補：部分有，共十一張 errata。昨天已經有的五張：RHSA-2026:107608（Red Hat Enterprise Linux 8，2026-12-03）、RHSA-2026:107921（Red Hat Enterprise Linux 6 Extended Lifecycle Support，2026-12-03）、RHSA-2026:108619（Red Hat Enterprise Linux 8.6 的延長支援版本，2026-12-04）、RHSA-2026:108700（Red Hat Enterprise Linux 7 Extended Lifecycle Support，2026-12-04）、RHSA-2026:108721（Red Hat Enterprise Linux 8.4 的延長支援版本，2026-12-04）。今天多的六張：
  - RHSA-2026:109164（Red Hat Enterprise Linux 10，2026-12-05，kernel 6.12.0-264.24.1.el10_3）
  - RHSA-2026:109165（Red Hat Enterprise Linux 10.2 Extended Update Support，2026-12-05）
  - RHSA-2026:109167（Red Hat Enterprise Linux 10.0 Extended Update Support，2026-12-05）
  - RHSA-2026:109177（Red Hat Enterprise Linux 9.6 Extended Update Support，2026-12-06，kernel 5.14.0-570.162.1.el9_6）
  - RHSA-2026:109178（Red Hat Enterprise Linux 9.2 Update Services for SAP Solutions 的 kernel-rt，2026-12-06）
  - RHSA-2026:109179（Red Hat Enterprise Linux 9.2 Update Services for SAP Solutions 的 kernel，2026-12-06）
  - OpenShift Container Platform 4、5 還沒有。緩解做法仍是前兩天寫的停用 IPv6（https://access.redhat.com/solutions/8709 ，那篇文章今天也沒有打開）。
- 攻擊現況：今天讀到的 Red Hat 資料沒有提到實際攻擊；不在 CISA KEV（今天的清單查過）。
- 影響：和 OpenShift、Rancher / RKE2 的節點直接相關，跑在 RHEL 上的 JBoss EAP、WebSphere、MQ 也在同一台機器上。今天可以對客戶更新的有三句。第一，RHEL 10 的有修補可以排（RHSA-2026:109164）。第二，RHEL 9 的客戶要先看自己在哪一個小版本：買了 9.6 Extended Update Support 或 9.2 Update Services for SAP Solutions 的，有修補了；跟著最新小版本走的，今天的資料看不出來有沒有，請客戶直接在 Customer Portal 查自己系統適用的 errata，不要由我們替他判斷已修或未修。第三，OpenShift 4 與 5 仍然沒有修補，能做的還是確認節點有沒有啟用 IPv6，並持續看 OpenShift 的 z-stream errata；RHCOS 的 kernel 是跟著 OpenShift 的版本一起出的，客戶不能自己在節點上裝 RHEL 的 kernel errata。
- 來源：https://access.redhat.com/security/cve/CVE-2026-139281 。讀的是 CVE 資料的機器可讀版本；十一張 errata 的內容沒有打開。Canonical 與 Debian 的說法出自 https://www.ithome.com.tw/news/181021 （2026-12-04）。

### CVE-2026-85259：Gemini CLI 與 run-gemini-cli GitHub Action 的自動分類 workflow，任何能在公開 repository 開 issue 的人都可能執行指令或讀取機密檔案，CVSS 10

- 發生什麼事：來自 SecurityWeek 2026-12-04 的每週彙整。Google 揭露 CVE-2026-85259，問題在 Gemini CLI 與 run-gemini-cli 這個 GitHub Action 的自動分類（triage）workflow，也就是 repository 收到 issue 時自動交給 Gemini 整理的那種流程。報導寫，任何能在公開 repository 開 issue 的人，都可能藉此執行指令或讀取機密檔案。彙整只有一段文字，沒有寫攻擊的細節。
- 受影響版本：2026 年 5 月 12 日之前釋出的 Gemini CLI 與 run-gemini-cli GitHub Action。確切的版本號，報導沒有寫。
- 嚴重度：報導寫 CVSS 10；沒有寫 CVSS 的版本。
- 是否已有修補：有，修正在 2026 年 5 月就釋出了。但報導特別提醒：把範例 workflow 複製到自己專案裡的，要自己更新那些檔案，升級工具本身不會連帶改掉。
- 攻擊現況：報導引述 SOCRadar 的說法，目前沒有實際攻擊的通報。不在 CISA KEV（今天的清單查過）。
- 影響：和我們代理的產品沒有直接關係，所以不標成相關；會碰到的是在 GitHub Actions 裡讓 AI 自動處理 issue 或 pull request 的客戶與我們自己的專案。重點不在 Gemini 這一家，而是這種流程的共同弱點：issue 的內容是任何外人都能寫的，一旦它被當成給 AI 的指示，而那個 workflow 又拿得到 repository 的 secret 或寫入權限，就等於讓外人指揮一個有權限的程式。可以轉述的檢查有三項：repository 裡有沒有從範例複製來的 AI triage workflow；它是由誰都能觸發的事件（開 issue、留言）啟動的嗎；它執行時拿得到哪些 secret 與權限。這三項的說法是我們整理的，報導只寫了「複製範例 workflow 的專案要自己更新」。
- 來源：https://www.securityweek.com/in-other-news-exploited-veeam-bugs-ai-assisted-linux-hacking-plc2shell-vulnerabilities/ （2026-12-04）。只讀了彙整裡的這一段；Google 的安全公告與 SOCRadar 的文章沒有打開。
