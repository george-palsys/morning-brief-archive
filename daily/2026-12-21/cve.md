# CVE 重大新聞｜2026-12-21

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 2 則。第一則和我們的產品線沒有直接關係：1Password 瀏覽器延伸套件自動填入選單的旁路問題，沒有 CVE 編號，只讀了 iThome 的報導。第二則是週一的彙整：把涵蓋期間 CISA KEV 新增與本週到期的每一筆，以及「週末補看」標題提到的 CVE，逐筆查 NVD、KEV、EPSS（Red Hat 產品的加查 Red Hat），是下午把這一份改寫成 v5 時補的。週末期間沒有讀到其他適合放進來的重大 CVE 新聞。

直接影響我們產品、原廠已經發布產品公告的 CVE，寫在產品動態，這裡不重複。今天有一個：OpenShift 的 Topology Aware Lifecycle Manager 的 CVE-2026-155150（CVSS 9.9），見 [產品動態](products.md)，四個來源的查證也寫在那裡。

CISA KEV 今天讀到的是 catalogVersion 2026.12.18，共 1861 筆，和昨天讀到的相同，沒有新增。

提醒兩個到期日：昨天晨報寫的 Mitel 8 筆，到期日就是今天 2026-12-21；CVE-2026-0342（Palo Alto Networks PAN-OS）是 2026-12-24。

### 1Password 瀏覽器延伸套件的自動填入選單有旁路：惡意網頁量選單的高度，就能推出信用卡號前後各 4 碼與 email；沒有 CVE 編號

- 發生什麼事：iThome 2026-12-18 的報導。資安公司 Terra 的研究人員 Oren Yomtov 揭露 1Password 瀏覽器延伸套件的一個旁路（side channel）問題。旁路的意思是：攻擊者讀不到資料本身，但從別的可以觀察的現象把資料推出來。這一則沒有 CVE 編號，放在這裡是因為密碼管理工具是我們每天在用的東西。
  - 條件：密碼庫是解鎖的狀態，使用者開到惡意網頁。不需要使用者點任何東西。
  - 原理：1Password 的自動填入建議選單放在封閉式的 Shadow DOM 裡，網頁讀不到內容，但量得到選單的高度。網頁在輸入框裡一個字一個字試，建議項目有沒有出現會讓高度改變，就能推出內容。
  - 能推出的資料：姓名、email、信用卡號的前後各 4 碼。
  - 研究人員的測試：約 15 秒推出 3 張卡的前後各 4 碼；連同一組完整的 email，不到 30 秒。
  - 1Password 的修正分兩次：12月1日的 8.12.48.25 版把信用卡的建議改成用項目標題比對；12月15日的 8.12.50.20 版把身分資料也改掉。
  - 還沒有完全關掉的部分：email 與使用者名稱的建議預設仍然會顯示。Terra 建議到「Autofill & save」的「Suggestions」關掉「Show emails and usernames in autofill suggestions」。
  - 報導沒有寫 CVE 編號與 CVSS 分數，也沒有寫有沒有人實際拿來攻擊。
- 受影響版本：1Password 瀏覽器延伸套件 8.12.50.20 之前的版本（信用卡的部分是 8.12.48.25 之前）。
- 嚴重度：報導沒有寫 CVSS 分數，也沒有 CVE 編號。
- 是否已有修補：有，但不完整。8.12.48.25（12月1日）與 8.12.50.20（12月15日）；email 與使用者名稱的建議要自己到設定裡關。
- 攻擊現況：報導沒有寫攻擊現況。這是研究人員的揭露與測試。
- 影響：1Password 不是我們代理的產品。和我們有關的是做法：組內與客戶端都有人用瀏覽器的密碼管理延伸套件。
  - 有用 1Password 的同事：確認延伸套件已經是 8.12.50.20 或更新，並照 Terra 的建議關掉 email 與使用者名稱的建議。瀏覽器延伸套件通常會自動更新，但要看過版本才算數。
  - 洩漏的不是密碼本身，是姓名、email 與卡號的一部分；這些可以拿來做更像真的釣魚信。
  - 其他密碼管理工具有沒有同樣的問題，報導沒有寫，不能推論。
  - 客戶問到「機器用的密碼與金鑰」時要分清楚：這一則是人用的密碼管理工具；系統之間的憑證與金鑰是 Vault 的範圍，不經過瀏覽器，不受這一類問題影響。
  - 只讀了 iThome 的報導，Terra 的研究原文與 1Password 的發行說明沒有打開。
- 來源：https://www.ithome.com.tw/news/181479 （2026-12-18）。讀了報導全文；Terra 的研究原文與 1Password 的發行說明沒有打開。

### 週一彙整：CISA KEV 這四天新增 10 筆、本週到期 11 筆，連同週末補看標題提到的 CVE 共 29 個，逐筆查證

- 發生什麼事：這一則不是新的事件，是 v5 規定的查證。v5 起，晨報裡每一個寫到的 CVE 都要查 NVD、CISA KEV、FIRST EPSS（Red Hat 產品再加查 Red Hat）。今天是星期一，摘要的「週末補看」列了週六、週日每一則的標題與兩張 KEV 清單，裡面一共提到 29 個 CVE，逐筆寫在這裡。各 CVE 的內容在週六、週日那兩份的原文，這裡不重寫。
  - CISA KEV 讀到的是 catalogVersion 2026.12.18（2026-12-18 發布，共 1861 筆），14:36 讀的。NVD 與 EPSS 是 14:40 到 14:44 查的，每一筆後面寫了時間。
  - EPSS 是「未來 30 天內被利用的機率」的估計值，百分位是它在所有 CVE 裡的排名。這裡只並列數字，不訂「多少以上算急」的門檻。
- 涵蓋期間（12/18 到 12/21）KEV 新增的 10 筆：
  - CVE-2026-152070｜Acronis Acronis Backup｜加入 2026-12-18｜到期 2027-01-01
    - 查證：NVD：Awaiting Analysis，CNA（security@acronis.com）的 CVSS 3.0 8.8，CWE-863；KEV：已列入，加入 2026-12-18，到期 2027-01-01，勒索軟體使用 Unknown（catalogVersion 2026.12.18）；EPSS：0.00801，百分位 0.58456（分數日期 2026-12-20）（12/21 14:42 查）
  - CVE-2026-152079｜Acronis Acronis Backup｜加入 2026-12-18｜到期 2027-01-01
    - 查證：NVD：Awaiting Analysis，CNA（security@acronis.com）的 CVSS 3.0 8.8，CWE-78；KEV：已列入，加入 2026-12-18，到期 2027-01-01，勒索軟體使用 Unknown（catalogVersion 2026.12.18）；EPSS：0.03502，百分位 0.89781（分數日期 2026-12-20）（12/21 14:42 查）
  - CVE-2026-146857｜Mitel MiCollab｜加入 2026-12-18｜到期 2026-12-21
    - 查證：NVD：Deferred，CNA（cve@mitre.org）的 CVSS 3.1 7.2，CWE-89；KEV：已列入，加入 2026-12-18，到期 2026-12-21，勒索軟體使用 Unknown（catalogVersion 2026.12.18）；EPSS：0.01649，百分位 0.77831（分數日期 2026-12-20）（12/21 14:43 查）
  - CVE-2026-146859｜Mitel MiCollab｜加入 2026-12-18｜到期 2026-12-21
    - 查證：NVD：Deferred，CNA（cve@mitre.org）的 CVSS 3.1 7.2，CWE-78；KEV：已列入，加入 2026-12-18，到期 2026-12-21，勒索軟體使用 Unknown（catalogVersion 2026.12.18）；EPSS：0.03403，百分位 0.89487（分數日期 2026-12-20）（12/21 14:43 查）
  - CVE-2026-146868｜Mitel MiCollab and MiVoice｜加入 2026-12-18｜到期 2026-12-21
    - 查證：NVD：Awaiting Analysis，CNA（cve@mitre.org）的 CVSS 3.1 9.9，CWE-434；KEV：已列入，加入 2026-12-18，到期 2026-12-21，勒索軟體使用 Unknown（catalogVersion 2026.12.18）；EPSS：0.02095，百分位 0.82679（分數日期 2026-12-20）（12/21 14:42 查）
  - CVE-2026-146879｜Mitel MiCollab｜加入 2026-12-18｜到期 2026-12-21
    - 查證：NVD：Deferred，CNA（cve@mitre.org）的 CVSS 3.1 6.5，CWE-798；KEV：已列入，加入 2026-12-18，到期 2026-12-21，勒索軟體使用 Unknown（catalogVersion 2026.12.18）；EPSS：0.01572，百分位 0.76755（分數日期 2026-12-20）（12/21 14:43 查）
  - CVE-2026-146888｜Mitel MiCollab｜加入 2026-12-18｜到期 2026-12-21
    - 查證：NVD：Deferred，CNA（cve@mitre.org）的 CVSS 3.1 9.0，CWE-78；KEV：已列入，加入 2026-12-18，到期 2026-12-21，勒索軟體使用 Unknown（catalogVersion 2026.12.18）；EPSS：0.03068，百分位 0.88337（分數日期 2026-12-20）（12/21 14:42 查）
  - CVE-2026-155111｜Mitel MiCollab｜加入 2026-12-18｜到期 2026-12-21
    - 查證：NVD：Deferred，CNA（cve@mitre.org）的 CVSS 3.1 8.1，CWE-1188；KEV：已列入，加入 2026-12-18，到期 2026-12-21，勒索軟體使用 Unknown（catalogVersion 2026.12.18）；EPSS：0.01642，百分位 0.77741（分數日期 2026-12-20）（12/21 14:43 查）
  - CVE-2026-155112｜Mitel MiCollab｜加入 2026-12-18｜到期 2026-12-21
    - 查證：NVD：Deferred，CNA（cve@mitre.org）的 CVSS 3.1 8.8，CWE-78；KEV：已列入，加入 2026-12-18，到期 2026-12-21，勒索軟體使用 Unknown（catalogVersion 2026.12.18）；EPSS：0.03215，百分位 0.88862（分數日期 2026-12-20）（12/21 14:43 查）
  - CVE-2026-155117｜Mitel MiCollab｜加入 2026-12-18｜到期 2026-12-21
    - 查證：NVD：Deferred，CNA（cve@mitre.org）的 CVSS 3.1 7.8，CWE-426；KEV：已列入，加入 2026-12-18，到期 2026-12-21，勒索軟體使用 Unknown（catalogVersion 2026.12.18）；EPSS：0.00601，百分位 0.50356（分數日期 2026-12-20）（12/21 14:43 查）
- 本週一到週五（12/21 到 12/25）到期的 11 筆：
  - CVE-2026-146857｜Mitel MiCollab｜到期 2026-12-21
    - 查證：NVD：Deferred，CNA（cve@mitre.org）的 CVSS 3.1 7.2，CWE-89；KEV：已列入，加入 2026-12-18，到期 2026-12-21，勒索軟體使用 Unknown（catalogVersion 2026.12.18）；EPSS：0.01649，百分位 0.77831（分數日期 2026-12-20）（12/21 14:43 查）
  - CVE-2026-146859｜Mitel MiCollab｜到期 2026-12-21
    - 查證：NVD：Deferred，CNA（cve@mitre.org）的 CVSS 3.1 7.2，CWE-78；KEV：已列入，加入 2026-12-18，到期 2026-12-21，勒索軟體使用 Unknown（catalogVersion 2026.12.18）；EPSS：0.03403，百分位 0.89487（分數日期 2026-12-20）（12/21 14:43 查）
  - CVE-2026-146868｜Mitel MiCollab and MiVoice｜到期 2026-12-21
    - 查證：NVD：Awaiting Analysis，CNA（cve@mitre.org）的 CVSS 3.1 9.9，CWE-434；KEV：已列入，加入 2026-12-18，到期 2026-12-21，勒索軟體使用 Unknown（catalogVersion 2026.12.18）；EPSS：0.02095，百分位 0.82679（分數日期 2026-12-20）（12/21 14:42 查）
  - CVE-2026-146879｜Mitel MiCollab｜到期 2026-12-21
    - 查證：NVD：Deferred，CNA（cve@mitre.org）的 CVSS 3.1 6.5，CWE-798；KEV：已列入，加入 2026-12-18，到期 2026-12-21，勒索軟體使用 Unknown（catalogVersion 2026.12.18）；EPSS：0.01572，百分位 0.76755（分數日期 2026-12-20）（12/21 14:43 查）
  - CVE-2026-146888｜Mitel MiCollab｜到期 2026-12-21
    - 查證：NVD：Deferred，CNA（cve@mitre.org）的 CVSS 3.1 9.0，CWE-78；KEV：已列入，加入 2026-12-18，到期 2026-12-21，勒索軟體使用 Unknown（catalogVersion 2026.12.18）；EPSS：0.03068，百分位 0.88337（分數日期 2026-12-20）（12/21 14:42 查）
  - CVE-2026-155111｜Mitel MiCollab｜到期 2026-12-21
    - 查證：NVD：Deferred，CNA（cve@mitre.org）的 CVSS 3.1 8.1，CWE-1188；KEV：已列入，加入 2026-12-18，到期 2026-12-21，勒索軟體使用 Unknown（catalogVersion 2026.12.18）；EPSS：0.01642，百分位 0.77741（分數日期 2026-12-20）（12/21 14:43 查）
  - CVE-2026-155112｜Mitel MiCollab｜到期 2026-12-21
    - 查證：NVD：Deferred，CNA（cve@mitre.org）的 CVSS 3.1 8.8，CWE-78；KEV：已列入，加入 2026-12-18，到期 2026-12-21，勒索軟體使用 Unknown（catalogVersion 2026.12.18）；EPSS：0.03215，百分位 0.88862（分數日期 2026-12-20）（12/21 14:43 查）
  - CVE-2026-155117｜Mitel MiCollab｜到期 2026-12-21
    - 查證：NVD：Deferred，CNA（cve@mitre.org）的 CVSS 3.1 7.8，CWE-426；KEV：已列入，加入 2026-12-18，到期 2026-12-21，勒索軟體使用 Unknown（catalogVersion 2026.12.18）；EPSS：0.00601，百分位 0.50356（分數日期 2026-12-20）（12/21 14:43 查）
  - CVE-2026-144435｜F5 AI Guardrails and Red Team｜到期 2026-12-23
    - 查證：NVD：Analyzed，CNA（f5sirt@f5.com）的 CVSS 4.0 8.5、CNA（f5sirt@f5.com）的 CVSS 3.1 6.5，CWE-918；KEV：已列入，加入 2026-12-09，到期 2026-12-23，勒索軟體使用 Unknown（catalogVersion 2026.12.18）；EPSS：0.05105，百分位 0.92778（分數日期 2026-12-20）（12/21 14:44 查）
  - CVE-2026-23871｜Meta Platforms WhatsApp｜到期 2026-12-23
    - 查證：NVD：Analyzed，CNA（cve-assign@fb.com）的 CVSS 3.1 3.5，CWE-918；KEV：已列入，加入 2026-12-09，到期 2026-12-23，勒索軟體使用 Unknown（catalogVersion 2026.12.18）；EPSS：0.02656，百分位 0.86507（分數日期 2026-12-20）（12/21 14:43 查）
  - CVE-2026-0342｜Palo Alto Networks PAN-OS｜到期 2026-12-24
    - 查證：NVD：Analyzed，CNA（psirt@paloaltonetworks.com）的 CVSS 4.0 8.3、NVD的 CVSS 3.1 7.5，CWE-347；KEV：已列入，加入 2026-12-10，到期 2026-12-24，勒索軟體使用 Unknown（catalogVersion 2026.12.18）；EPSS：0.04342，百分位 0.91685（分數日期 2026-12-20）（12/21 14:43 查）
- 週末補看的標題提到、不在上面兩張清單裡的 16 個：
  - CVE-2026-140094｜出自 12/19（六）產品動態
    - 查證：Red Hat：Important，CVSS 3.1 9.9（分數狀態 verified，沒有標 draft）；NVD：Awaiting Analysis，CNA（secalert@redhat.com）的 CVSS 3.1 9.9，CWE-842；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.00584，百分位 0.49462（分數日期 2026-12-20）（12/21 14:40 查）
  - CVE-2026-133146｜出自 12/19（六）CVE
    - 查證：NVD：Analyzed，CNA（responsible-disclosure@pingidentity.com）的 CVSS 4.0 9.5、NVD的 CVSS 3.1 9.8，CWE-184；KEV：已列入，加入 2026-12-17，到期 2026-12-20，勒索軟體使用 Unknown（catalogVersion 2026.12.18）；EPSS：0.02714，百分位 0.86804（分數日期 2026-12-20）（12/21 14:40 查）
  - CVE-2026-151754｜出自 12/19（六）CVE
    - 查證：NVD：Analyzed，CNA（mandiant-cve@google.com）的 CVSS 4.0 9.2、NVD的 CVSS 3.1 9.8，CWE-306、CWE-78；KEV：已列入，加入 2026-12-17，到期 2026-12-20，勒索軟體使用 Unknown（catalogVersion 2026.12.18）；EPSS：0.02784，百分位 0.87151（分數日期 2026-12-20）（12/21 14:40 查）
  - CVE-2026-154269｜出自 12/19（六）CVE
    - 查證：NVD：Analyzed，CISA-ADP的 CVSS 3.1 5.3，CWE-863；KEV：已列入，加入 2026-12-17，到期 2026-12-20，勒索軟體使用 Unknown（catalogVersion 2026.12.18）；EPSS：0.01687，百分位 0.78298（分數日期 2026-12-20）（12/21 14:41 查）
  - CVE-2026-143945｜出自 12/19（六）CVE
    - 查證：NVD：Awaiting Analysis，CNA（ce714d77-add3-4f53-aff5-83d477b104bb）的 CVSS 3.0 9.8，CWE-416；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.04790，百分位 0.92367（分數日期 2026-12-20）（12/21 14:41 查）
  - CVE-2026-149556｜出自 12/19（六）CVE
    - 查證：NVD：Awaiting Analysis，CNA（security@vmware.com）的 CVSS 3.1 9.3，CWE-119；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.00476，百分位 0.42611（分數日期 2026-12-20）（12/21 14:41 查）
  - CVE-2026-149565｜出自 12/19（六）CVE
    - 查證：NVD：Awaiting Analysis，CNA（security@vmware.com）的 CVSS 3.1 8.8，CWE-78；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.00890，百分位 0.61180（分數日期 2026-12-20）（12/21 14:41 查）
  - CVE-2026-150577｜出自 12/19（六）CVE
    - 查證：NVD：Awaiting Analysis，CNA（security@apache.org）的 CVSS 4.0 7.8、CNA（security@apache.org）的 CVSS 3.1 10.0，CWE-444；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.00729，百分位 0.56020（分數日期 2026-12-20）（12/21 14:41 查）
  - CVE-2026-150543｜出自 12/19（六）CVE
    - 查證：NVD：Awaiting Analysis，CNA（security@apache.org）的 CVSS 4.0 7.8、CNA（security@apache.org）的 CVSS 3.1 10.0，CWE-863；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.00790，百分位 0.58099（分數日期 2026-12-20）（12/21 14:41 查）
  - CVE-2026-99362｜出自 12/20（日）產品動態
    - 查證：Red Hat：Critical，CVSS 3.1 9.4（分數狀態 verified，沒有標 draft）；NVD：Received，CNA（416baaa9-dc9f-4396-8d5f-8c081fb06d67）的 CVSS 3.1 9.8；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.08300，百分位 0.95191（分數日期 2026-12-20）（12/21 14:41 查）
  - CVE-2026-139281｜出自 12/20（日）產品動態
    - 查證：Red Hat：Critical，CVSS 3.1 9.1（分數狀態 verified，沒有標 draft）；NVD：Received，CNA（416baaa9-dc9f-4396-8d5f-8c081fb06d67）的 CVSS 3.1 9.1；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.01625，百分位 0.77490（分數日期 2026-12-20）（12/21 14:41 查）
  - CVE-2026-139120｜出自 12/20（日）產品動態
    - 查證：Red Hat：Important，CVSS 3.1 9.8（分數狀態 verified，沒有標 draft）；NVD：Received，CNA（416baaa9-dc9f-4396-8d5f-8c081fb06d67）的 CVSS 3.1 9.8；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.01248，百分位 0.70939（分數日期 2026-12-20）（12/21 14:41 查）
  - CVE-2026-123633｜出自 12/20（日）產品動態
    - 查證：NVD：Modified，CNA（f5sirt@f5.com）的 CVSS 4.0 9.2、CNA（f5sirt@f5.com）的 CVSS 3.1 8.1，CWE-416；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.24259，百分位 0.97961（分數日期 2026-12-20）（12/21 14:42 查）
  - CVE-2026-123007｜出自 12/20（日）產品動態
    - 查證：NVD：Modified，CNA（f5sirt@f5.com）的 CVSS 4.0 9.2、CNA（f5sirt@f5.com）的 CVSS 3.1 8.1，CWE-191、CWE-787；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.48840，百分位 0.98934（分數日期 2026-12-20）（12/21 14:42 查）
  - CVE-2026-114938｜出自 12/20（日）產品動態
    - 查證：NVD：Modified，CNA（secalert_us@oracle.com）的 CVSS 3.1 8.1，CWE-122；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.72739，百分位 0.99468（分數日期 2026-12-20）（12/21 14:42 查）
  - CVE-2026-98432｜出自 12/20（日）CVE
    - 查證：NVD：Modified，CNA（416baaa9-dc9f-4396-8d5f-8c081fb06d67）的 CVSS 3.1 9.8，CWE-416；KEV：未列入（catalogVersion 2026.12.18）；EPSS：0.85109，百分位 0.99718（分數日期 2026-12-20）（12/21 14:42 查）
- 受影響版本：各筆不同，見週六、週日那兩份的原文：[12-19 產品動態](../2026-12-19/products.md)、[12-19 CVE](../2026-12-19/cve.md)、[12-20 產品動態](../2026-12-20/products.md)、[12-20 CVE](../2026-12-20/cve.md)。
- 嚴重度：各筆的 CVSS 寫在上面每一筆的「查證」裡，NVD 的分數與 CNA（發布編號的單位）的分數分開列；CISA-ADP 是 CISA 替這個 CVE 補上的分數。
- 是否已有修補：各筆不同，這一則沒有重新查修補狀態，以週六、週日那兩份的原文為準。
- 攻擊現況：列入 KEV 的就是已經有人實際利用，上面每一筆的「查證」寫了有沒有列入。沒有列入 KEV 的，這一則沒有另外查攻擊現況。
- 影響：
  - 這 29 個裡，和我們產品線直接有關的在週末那兩份已經寫過：OpenShift 的 CVE-2026-140094、CVE-2026-99362、CVE-2026-139281、CVE-2026-139120（12-19、12-20 產品動態），Concert 的 CVE-2026-123633、CVE-2026-123007、CVE-2026-114938（12-20 產品動態）。今天補上的是四個來源的數字。
  - KEV 這兩張清單上的產品（Mitel、Acronis、WhatsApp、F5 AI Guardrails and Red Team、Palo Alto Networks PAN-OS）都不是我們代理的產品。Mitel 那 8 筆的到期日就是今天。
  - EPSS 的分數每天會變，這裡是 2026-12-20 的分數（12/21 查到的最新一天）。
  - 這一則只查了四個來源的數值，沒有重讀各 CVE 的原廠公告。
- 來源：CISA KEV JSON https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json （catalogVersion 2026.12.18，2026-12-18）；NVD CVE API 2.0 https://services.nvd.nist.gov/rest/json/cves/2.0 ；FIRST EPSS API https://api.first.org/data/v1/epss ；Red Hat Security Data API https://access.redhat.com/hydra/rest/securitydata/cve/CVE-2026-140094.json （另查了 CVE-2026-99362、CVE-2026-139281、CVE-2026-139120）。都是 2026-12-21 下午查的，數值照 API 回傳的內容寫。
