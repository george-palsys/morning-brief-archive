# 產品動態｜2027-01-01

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

26 項產品今天都檢查過：有更新 4 項、無更新 20 項、無法確認 1 項、無公開來源 1 項。有更新的四項：Instana、Concert、Bob 是 IBM 在 2026-12-31 發布的安全公告（Concert 一天四份，其中一份是 Keycloak 的登入繞過）；Confluent Platform 是新的 patch 8.4.2。

#### 今日有更新

### Instana：IBM 發布自架版的安全公告，44 個 CVE，Build 1.0.285 到 1.0.327 受影響，修正是 Build 1.0.329

→ [產品頁](../../products/instana.md)

- 類別：安全公告
- 內容：
  - IBM 發布安全公告 node/7303316，標題是「Multiple vulnerabilities in IBM Observability with Instana (OnPrem)」。IBM 的查詢結果把日期列為 2026-12-31、等級列為 High。
  - 內容：自架版（OnPrem）的 Instana 帶到的元件共有 44 個 CVE。44 這個數字是我用程式從公告文字數的。
  - 受影響：IBM Observability with Instana (OnPrem) 的 Build 1.0.285 到 1.0.327。
  - 修正：Build 1.0.329。公告指向 https://www.ibm.com/docs/en/instana-observability/standard/1.0.329?topic=notes-offline-docs 。
  - 公告上分數最高的幾個是 9.8。今天逐一查證並寫出編號的是其中三個：
  - CVE-2026-19931：公告寫 9.8（分數來源 CISA ADP）。libcurl 在使用 Negotiate 驗證時錯誤地重複使用 HTTP 連線（CWE-488）。Red Hat 給的是 Moderate、6.5，和公告差很多。
  - CVE-2026-42581：公告寫 9.8。Netty 處理 HTTP/1.0 請求的方式可以被用來做請求走私（request smuggling）。Red Hat 給 Important、7.2；NVD 上有三個不同的分數（5.8、9.8、7.2）。
  - CVE-2026-111497：公告寫 9.8（分數來源 NVD）。Google Brotli 解壓縮程式的緩衝區溢位。Red Hat 給 Important、8.1。這一個今天的 EPSS 是 0.99999（百分位 0.9999），是今天查的 CVE 裡最高的；但它不在 CISA KEV。
  - 其餘 41 個今天沒有逐一查證，這裡不寫編號。
  - 沒有暫時措施（Workarounds and Mitigations: None）。
  - 公告頁面的 Change History 寫「31 Dec 2027: Initial Publication」，年份和今天對不起來，應該是筆誤；晨報照查詢結果的日期寫 2026-12-31。
- 對我們的影響：自架 Instana 的客戶要確認目前的 Build；還在 1.0.327 以前的要排升級到 1.0.329。
  - 1.0.329 不是今天才出的版本：文件站的 What’s new 從 2026-11-02 起最上面就是 1.0.329。所以這份公告是「請升到已經出的版本」，不用等新版。
  - 離線（air-gapped）安裝的客戶，升級要先把新版的映像檔帶進去；公告指向的就是離線文件那一頁。
  - SaaS 版由 IBM 更新，客戶不用動。公告標題只寫 OnPrem。
  - CVE-2026-111497（Brotli）的 EPSS 很高，代表模型估計它在外面被利用的機率很高；它在 Instana 裡實際走不走得到那段程式，公告沒有寫。Bob 今天的公告也有這一個。
  - 三個 CVE 的分數，公告和 Red Hat 差很多（例如 9.8 對 6.5）。客戶問起時照來源各自說，不要只講最高的那個數字。
  - 沒有實際升級過；44 個裡只逐一查證了三個。
- 來源：https://www.ibm.com/support/pages/node/7303316 （IBM 查詢結果列 2026-12-31）。讀了公告的摘要、CVE 清單、受影響版本、修正與暫時措施；逐一查證的是三個 9.8 分的。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-19931：Red Hat：Moderate，CVSS 3.1 6.5（分數狀態 verified，沒有標 draft）；NVD：Modified，CISA-ADP 的 CVSS 3.1 9.8，CWE-488；KEV：未列入（catalogVersion 2026.12.31）；EPSS：0.00720，百分位 0.55637（分數日期 2026-12-31）（01/01 02:11 查）
  - CVE-2026-42581：Red Hat：Important，CVSS 3.1 7.2（分數狀態 verified，沒有標 draft）；NVD：Modified，CNA（security-advisories@github.com） 的 CVSS 3.1 5.8、NVD 的 CVSS 3.1 9.8、NVD 上的另一個來源（0b0ca135） 的 CVSS 3.1 7.2，CWE-444；KEV：未列入（catalogVersion 2026.12.31）；EPSS：0.00669，百分位 0.53564（分數日期 2026-12-31）（01/01 02:11 查）
  - CVE-2026-111497：Red Hat：Important，CVSS 3.1 8.1（分數狀態 verified，沒有標 draft）；NVD：Analyzed，CNA（cve-coordination@google.com） 的 CVSS 4.0 9.2、NVD 的 CVSS 3.1 9.8，CWE-252、CWE-787；KEV：已列入（加入 2026-10-27，到期 2026-11-10，catalogVersion 2026.12.31）；EPSS：0.99999，百分位 0.99990（分數日期 2026-12-31）（01/01 02:11 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 14 個 CVE 都查了 Red Hat 的 CVE 資料，8 個有資料，6 個回 404。

### Concert：IBM 一天發布四份安全公告，其中一份是 Keycloak 的登入繞過（CVE-2026-127227，9.6），修正指向 Concert Software 3.2.0 與 Platform 的 patch

→ [產品頁](../../products/concert.md)

- 類別：安全公告
- 內容：
  - IBM 在「IBM Concert Software」這個查詢名稱下新增四份安全公告，查詢結果都列 2026-12-31：node/7303313、node/7303320、node/7303319、node/7303318。
  - 第一份 node/7303313（等級 Critical）：標題「IBM Concert Software is affected by a security vulnerability (CVE-2026-127227)」。只有一個 CVE，是內建的 Keycloak（負責登入的元件）的問題：
  - CVE-2026-127227：CVSS 9.6（分數來源 Red Hat）。Keycloak 在「透過外部身分提供者登入」的流程有缺陷，攻擊者可以登入成任何一個本機使用者，包含 realm 的管理員。Red Hat 的 CVE 資料列 Critical、9.6。
  - 受影響：IBM Concert Software 1.0.0 到 3.2.0，條件是使用內建的 Keycloak（公告寫 keycloak-embedded）。注意 3.2.0 也在受影響的範圍內。
  - 修正（公告的對照表）：Concert Platform 3.0.5（隨 Concert Protect 3.2.0）套 3.0.5-patch01；Platform 3.0.4.1（隨 Protect 3.1.0.5）套 3.0.4.1-patch01；Platform 3.0.3.3（隨 Protect 3.1.0.3、3.1.0.4）、3.0.3.2（隨 Protect 3.1.0.2）、3.0.3（隨 Protect 3.1.0）要先升到 3.0.4.1 再套 patch。
  - 另外三份是「帶到的元件」的公告，受影響的都是 IBM Concert Software 1.0.0 到 3.1.0，修正都是升到 IBM Concert Software 3.2.0（公告寫它包含 Concert Protect 3.2.0 與 Concert Platform 3.0.5，從 IBM Entitled Registry 取得）：
  - node/7303320（等級 Critical）：約 30 個 CVE（我用程式數出 29 與 30 兩種結果，差一個）。今天查證的一個是 CVE-2026-104846（Seroval，公告寫 9.8；Red Hat 給 Important、7.1，分數狀態是 draft）。
  - node/7303319（等級 High）：94 個 CVE 編號。今天查證的兩個：CVE-2026-50195（containerd 的 CRI checkpoint 匯入，公告寫 9.9；Red Hat 給 Moderate、6.7）；CVE-2026-15633（公告寫 9.8，分數來源 IBM，CWE-494）。
  - CVE-2026-15633 是 Concert 自己的漏洞，不是帶到的元件：公告寫套件安裝過程中會執行 shell script，而沒有足夠的驗證。這一筆 NVD 今天查無紀錄，Red Hat 也沒有，EPSS 沒有分數；只有 IBM 公告上的說明。
  - node/7303318（查詢結果列的等級是 Medium）：56 個 CVE 編號。今天查證的一個是 CVE-2026-42284（GitPython，公告寫 9.8；Red Hat 給 Important、7.5）。等級寫 Medium，但裡面有 9 分以上的 CVE，兩邊對不起來，照來源寫。
  - 四份公告都寫沒有暫時措施（Workarounds and Mitigations: None）。四份的 Change History 都寫「31 Dec 2027: Initial Publication」，年份應該是筆誤。
  - 各份公告的 CVE 數量都是我用程式從公告文字數的；四份之間有沒有重複的編號沒有比對，所以不加總。
- 對我們的影響：有 Concert 的客戶先看 Keycloak 那一份：用內建 Keycloak、又接了外部身分提供者的環境最要緊。
  - CVE-2026-127227 的後果是「登入成任何人，包含管理員」。Concert 裡放的是應用程式的弱點、憑證與合規資料，管理權限被拿走等於這些全部外露。
  - 修正分兩步，容易漏掉第二步：升到 Concert Software 3.2.0 只解決另外三份公告；Keycloak 這一個在 3.2.0 還是受影響，要再套 Platform 3.0.5-patch01。
  - 還在 Protect 3.1.0.4 以前的環境（Platform 3.0.3.x），公告的路徑是先升到 Platform 3.0.4.1 再套 patch，或直接升 3.2.0 再套 3.0.5-patch01。哪一條比較適合，要看客戶的版本與停機時間。
  - 文件站今天的 What’s new 最上面還是 3.1.0.4（頁面 Last Updated 2026-12-22）。3.2.0 的文件頁我今天沒有去找，所以 3.2.0 的安裝與升級步驟沒有讀到；產品現況表的版本先不改。
  - 離線（air-gapped）環境：3.2.0 的映像檔要從 IBM Entitled Registry 先拉下來再帶進去；patch 的取得方式公告有對照表，我沒有實際下載過。
  - 2026-12-25 寫過 Concert Protect 3.1.0.5 只出現在安全公告裡；今天公告直接跳到 3.2.0。
  - 沒有實際升級或套過 patch；四份公告合計一百多個 CVE，今天只查證了五個。
- 來源：https://www.ibm.com/support/pages/node/7303313 （Keycloak）；https://www.ibm.com/support/pages/node/7303320 ；https://www.ibm.com/support/pages/node/7303319 ；https://www.ibm.com/support/pages/node/7303318 。IBM 查詢結果都列 2026-12-31。讀了四份公告的摘要、CVE 清單、受影響版本與修正；逐一查證的是五個。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-127227：Red Hat：Critical，CVSS 3.1 9.6（分數狀態 verified，沒有標 draft）；NVD：Awaiting Analysis，CNA（secalert@redhat.com） 的 CVSS 3.1 9.6，CWE-841；KEV：未列入（catalogVersion 2026.12.31）；EPSS：0.01541，百分位 0.76520（分數日期 2026-12-31）（01/01 02:11 查）
  - CVE-2026-15633：Red Hat：查了，Red Hat 的 CVE 資料沒有這一筆（回 404）；NVD：查無這一筆（API 回 totalResults 0）；KEV：未列入（catalogVersion 2026.12.31）；EPSS：尚無分數（01/01 02:11 查）
  - CVE-2026-50195：Red Hat：Moderate，CVSS 3.1 6.7（分數狀態 verified，沒有標 draft）；NVD：Analyzed，CNA（security-advisories@github.com） 的 CVSS 4.0 5.6、NVD 的 CVSS 3.1 9.9，CWE-345、CWE-829；KEV：未列入（catalogVersion 2026.12.31）；EPSS：0.00332，百分位 0.27777（分數日期 2026-12-31）（01/01 02:11 查）
  - CVE-2026-104846：Red Hat：Important，CVSS 3.1 7.1（分數狀態 draft）；NVD：Deferred，CNA（security-advisories@github.com） 的 CVSS 3.1 9.8，CWE-843；KEV：未列入（catalogVersion 2026.12.31）；EPSS：0.00433，百分位 0.38848（分數日期 2026-12-31）（01/01 02:11 查）
  - CVE-2026-42284：Red Hat：Important，CVSS 3.1 7.5（分數狀態 verified，沒有標 draft）；NVD：Modified，CNA（security-advisories@github.com） 的 CVSS 3.1 8.1、NVD 的 CVSS 3.1 9.8，CWE-88；KEV：未列入（catalogVersion 2026.12.31）；EPSS：0.00619，百分位 0.51083（分數日期 2026-12-31）（01/01 02:11 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 14 個 CVE 都查了 Red Hat 的 CVE 資料，8 個有資料，6 個回 404。

### Bob：IBM 發布 Bob 本體的安全公告，139 個 CVE 編號，1.0.2 到 2.3.0 受影響，修正是 Bob 2.4 與 Bob Shell 2.2.0

→ [產品頁](../../products/bob.md)

- 類別：安全公告
- 內容：
  - IBM 發布安全公告 node/7303276，標題是「Multiple Vulnerabilities in IBM Bob」。IBM 的查詢結果把日期列為 2026-12-31、等級列為 High。
  - 和昨天（2026-12-31 晨報）那一份不同：昨天的 node/7303142 講的是加購的 Bob Premium Package for DevSecOps；今天這一份講的是 Bob 本體。
  - 內容：Bob 帶到的元件共有 139 個 CVE 編號，其中 131 個有分數。數字是我用程式從公告文字數的。
  - 受影響：IBM Bob 1.0.2 到 2.3.0。
  - 修正：升到 IBM Bob V 2.4 與 Bob Shell 2.2.0。這兩個版本就是 IDE Changelog 與 Shell Changelog 目前最上面的版本（2.4.0、2.2.0），已經出了。
  - 今天逐一查證並寫出編號的兩個：
  - CVE-2026-140097：公告寫 9.8。Vite 的開發伺服器（dev server）可以被用來遠端執行程式。NVD 給 9.8，GitHub 給 CVSS 4.0 的 9.1，Red Hat 給 Important、8.1。今天的 EPSS 是 0.59478。
  - CVE-2026-111497：公告寫 9.8。Google Brotli 解壓縮程式的緩衝區溢位，和今天 Instana 公告的是同一個。EPSS 0.99999。
  - 其餘 137 個今天沒有逐一查證，這裡不寫編號。
  - 沒有暫時措施（Workarounds and Mitigations: None）。Change History 寫「31 Dec 2027: Initial Publication」，年份應該是筆誤。
- 對我們的影響：Bob 裝在開發人員的電腦上，處理方式是請使用者更新到 2.4 與 Shell 2.2.0。
  - 139 個聽起來很多。照 2026-12-31 深入主題的讀法：先看修正版本只有一組（Bob 2.4、Shell 2.2.0），所以動作只有一個，就是更新。
  - Bob 是 IDE 與命令列工具，更新是在每一台開發人員的電腦上做。客戶如果有集中派送軟體的機制，要確認 Bob 在不在裡面；鎖版本的環境要排更新。
  - 兩個查證過的 CVE 今天都不在 CISA KEV，但 EPSS 都偏高（0.59 與 0.99999）。這些元件在 Bob 裡走不走得到有問題的程式，公告沒有寫。
  - 正在試用或 POC 的客戶，直接用最新版就不在受影響範圍。
  - 沒有實際更新過；139 個裡只逐一查證了兩個。
- 來源：https://www.ibm.com/support/pages/node/7303276 （IBM 查詢結果列 2026-12-31）。讀了公告的摘要、CVE 清單、受影響版本、修正與暫時措施；逐一查證的是兩個。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-140097：Red Hat：Important，CVSS 3.1 8.1（分數狀態 verified，沒有標 draft）；NVD：Analyzed，CNA（security-advisories@github.com） 的 CVSS 4.0 9.1、NVD 的 CVSS 3.1 9.8，CWE-116；KEV：已列入（加入 2026-12-11，到期 2026-12-14，catalogVersion 2026.12.31）；EPSS：0.59478，百分位 0.99172（分數日期 2026-12-31）（01/01 02:11 查）
  - CVE-2026-111497：Red Hat：Important，CVSS 3.1 8.1（分數狀態 verified，沒有標 draft）；NVD：Analyzed，CNA（cve-coordination@google.com） 的 CVSS 4.0 9.2、NVD 的 CVSS 3.1 9.8，CWE-252、CWE-787；KEV：已列入（加入 2026-10-27，到期 2026-11-10，catalogVersion 2026.12.31）；EPSS：0.99999，百分位 0.99990（分數日期 2026-12-31）（01/01 02:11 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 14 個 CVE 都查了 Red Hat 的 CVE 資料，8 個有資料，6 個回 404。

### Confluent Platform：release notes 出現 8.4.2，DEK Registry 只把 Vault 的憑證送給信任的 Vault 位址，升級前可能要先設環境變數

→ [產品頁](../../products/confluent-platform.md)

- 類別：新版本
- 內容：
  - Confluent Platform 的 release notes 頁今天多了「Confluent Platform release 8.4.2」；昨天最新的 patch 還是 8.4.1。
  - 日期：changelog 頁寫「Version 8.4.2 Released December 2026」，只寫到月份，沒有寫哪一天。我是今天（2027-01-01）第一次讀到。
  - release notes 寫的變更都在 DEK Registry（做欄位層級加密時管理金鑰的元件）：
  - 以後 DEK Registry 只會把 VAULT_TOKEN，或 VAULT_APPROLE_ROLE_ID 與 VAULT_APPROLE_SECRET_ID，送到和 VAULT_ADDR 相符的 Vault 位址，或列在新的環境變數 VAULT_TRUSTED_ADDRESSES 裡的位址。
  - 升級前要注意：如果共用的 hcvault KEK（存在 HashiCorp Vault 裡、用來加密資料金鑰的金鑰）是靠伺服器自己的 Vault 憑證在用，升級前要先設好上面其中一個變數；不然用這些 KEK 的加密與解密會失敗。
  - 共用 KEK 的 KMS 機密屬性不再出現在 DEK Registry 的回應裡（是直接從 kmsProps 拿掉，不是遮蔽）。
  - 更新共用 KEK 時如果沒有帶機密，會保留原本存的值。
  - release notes 沒有把這些變更寫成安全公告，也沒有 CVE 編號。Confluent 的安全公告清單今天最上面和昨天相同。
- 對我們的影響：同時有 Confluent Platform 與 Vault 的客戶，升 8.4.2 之前要先檢查 DEK Registry 的 Vault 設定。
  - 這是我們產品線裡兩個產品接在一起的地方：Confluent 的欄位層級加密用 HashiCorp Vault 當金鑰管理（hcvault）。
  - 會出事的情境：KEK 指向的 Vault 位址和 VAULT_ADDR 不一樣（例如有多座 Vault，或位址寫法不同），升級後 DEK Registry 不再把憑證送過去，加解密就失敗。對 Kafka 來說就是生產者或消費者開始出錯。
  - 升級前的檢查：列出所有 hcvault 的共用 KEK 指向哪些 Vault 位址，和 VAULT_ADDR 比對；不一樣的加進 VAULT_TRUSTED_ADDRESSES。這個檢查步驟是我從 release notes 的說明整理的，不是 Confluent 寫的程序。
  - 沒有用 DEK Registry 或欄位層級加密的客戶，這一項變更沒有影響。
  - 變更的方向是「憑證不要送到不信任的位址」，看起來是安全性的修正；但 Confluent 沒有這樣寫，也沒有 CVE，我不下結論。
  - 8.4.2 還有沒有別的修正，changelog 的完整內容我沒有逐條讀；沒有實際升級過。
- 來源：https://docs.confluent.io/platform/current/release-notes/index.html ；changelog：https://docs.confluent.io/platform/current/release-notes/changelog.html#cp-changelog-8-4-2 （寫 Released December 2026，沒有寫哪一天）。讀了 release notes 頁 8.4.2 的段落；changelog 只確認了版本與月份。
- 查證：來源頁沒有寫 CVE 編號，這一則沒有要查的 CVE。

#### 今日無更新

20 項，逐項列出。「原廠最近一次更新」是各來源中新版本或安全公告最新一筆的日期，「最後檢查」是 GeorgeAI 去看的日期。完整的表在 [26 項產品現況](../../products/README.md)。

- WebSphere Application Server 見產品頁：原廠最近一次更新 2026-12-29（公告），最後檢查 2027-01-01
- WebSphere Liberty 26.0.0.11：原廠最近一次更新 2026-12-29（公告），最後檢查 2027-01-01
- MQ 見產品頁：原廠最近一次更新 2026-12-08（公告），最後檢查 2027-01-01
- Turbonomic 8.21.5：原廠最近一次更新 2026-12-23（公告），最後檢查 2027-01-01
- Black Duck SCA 2026.11.0：原廠最近一次更新 2026-12-15（版本），最後檢查 2027-01-01
- Coverity 2026.12.0：原廠最近一次更新 2026-12-22（版本），最後檢查 2027-01-01
- Seeker 2026.5.1：原廠最近一次更新 2026-07-07（版本），最後檢查 2027-01-01
- NeuVector 5.7.0：原廠最近一次更新 2026-11-20（公告），最後檢查 2027-01-01
- AppScan 見產品頁：原廠最近一次更新 未讀到，最後檢查 2027-01-01
- JBoss EAP 8.1 Update 9.1：原廠最近一次更新 2026-12-21（公告），最後檢查 2027-01-01
- CI/CD 見產品頁：原廠最近一次更新 2026-12-28（版本），最後檢查 2027-01-01
- GCM 2.0.0：原廠最近一次更新 2026-12-28（公告），最後檢查 2027-01-01
- QSE 2.4.0.0：原廠最近一次更新 2026-12-18（版本），最後檢查 2027-01-01
- Vault 2.2.3：原廠最近一次更新 2026-12-21（版本），最後檢查 2027-01-01
- OpenShift 5.0.6：原廠最近一次更新 2026-12-21（公告），最後檢查 2027-01-01
- 3scale 2.16.5：原廠最近一次更新 2026-12-23（版本），最後檢查 2027-01-01
- JBCS httpd 2.4.62 SP9：原廠最近一次更新 2026-12-16（公告），最後檢查 2027-01-01
- Rancher / RKE2 見產品頁：原廠最近一次更新 2026-12-17（版本），最後檢查 2027-01-01
- NKP 2.19：原廠最近一次更新 2026-12-22（公告），最後檢查 2027-01-01
- Palsys One 見產品頁：原廠最近一次更新 2026-12-27（版本），最後檢查 2027-01-01

說明：

- AppScan 寫「未讀到」：這一項的新版本與安全公告來源頁面上都沒有日期。
- NeuVector 的新版本來源只寫到月份（2026-11），這裡用的是安全公告 GHSA-3x2m-c67v-vw77 的日期。
- JBoss EAP 的 2026-12-21 是安全公告來源頁上最新的一筆（RHBA-2026:120616），那一筆是 RHBA（修正公告），不是 RHSA；最新的版本來源日期是 2026-11-11。
- Palsys One 的「原廠最近一次更新」寫 2026-12-27，是 HCL AppScan on Cloud 的 What's new 最上面那一筆標的日期（New on December 27, 2026），2026-12-26 已經讀到並寫過，今天不算新的更新。
- WebSphere Application Server、WebSphere Liberty 的 2026-12-29 是安全公告 node/7302928，2026-12-31 已經寫過，今天沒有新的，列為無更新。
- OpenShift 今天沒有新的公告，Red Hat Product Errata 的篩選結果和昨天相同，列為無更新。
- QSE 的 What's new 頁最上面的版本仍是 2.4.0.0，列為無更新。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)（原廠最近一次更新 2026-12-22，版本，srm-k8s v1.92.0；最後檢查 2027-01-01）：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。沒有嘗試登入。srm-k8s（部署用的 Helm chart）最新仍是 2026-12-22 的 v1.92.0；這是 chart 的版本，不是 SRM 的 release notes，不能當成產品更新。

以下是個別來源或個別項目沒能確認，或有變動但不算產品更新，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- Instana：公告列的 44 個 CVE 只逐一查證三個 9.8 分的。
- Concert：四份公告的 CVE 只逐一查證五個；CVE-2026-15633 在 NVD 查無紀錄。公告寫的修正版 Concert Software 3.2.0 在文件站的 What's new 還沒有看到（最上面仍是 3.1.0.4），3.2.0 的文件頁今天沒有去找；產品現況表的版本先不改。
- Bob：公告列的 139 個 CVE 編號只逐一查證兩個。IDE 與 Shell 的 Changelog 最上面仍是 2.4.0 與 2.2.0，就是公告寫的修正版本。
- Confluent Platform：8.4.2 的發布日 changelog 只寫到月份（December 2026）；changelog 沒有逐條讀。安全公告清單用一般方式讀回 403，改用瀏覽器開，最上面和昨天相同（有編號的最新是 CONFSA-2026-37）。
- Instana、Concert、Bob：四個公告頁（Concert 四份都是）的 Change History 寫「31 Dec 2027: Initial Publication」，年份應該是筆誤；晨報照查詢結果的日期 2026-12-31 寫。
- WebSphere Liberty：IBM Security Bulletins 入口用 Liberty 的查詢名稱仍查不到 node/7302928（2026-12-31 寫過的那一筆）；今天沒有新的公告。
- CI/CD：JFrog Artifactory 的 Self-Managed 版號仍讀不到（要登入）。其餘 11 個工具今天都確認沒有更新，整項列為無更新。Argo CD 的發行頁仍有 v3.7.0-rc1，是候選版本，不算。
- Rancher / RKE2：RKE2 的發行頁有 v1.38.0-rc3，是候選版本，不算。
- Palsys One：HCL AppScan on Cloud 最上面那一筆的日期仍寫 December 27, 2026，沒有新的日期條目。
- Coverity：2026.12.0 那一頁的網址是 coverity-current-release-notes.html，來源清單上的網址仍是 2026.9.1 那一頁（還打得開），清單要不要改等 George 決定。
- OpenShift：Red Hat 的安全資料（CSAF）2026-12-29 之後沒有我們追蹤產品的公告。
- GCM：公告寫的修正版 2.1.0.0（IBM Quantum Safe Cryptography Manager）在文件站仍然沒有對應的文件頁；release notes 仍是 2.0.0 的文件。
- Turbonomic：公告寫的 8.22.0 與修補 8.22.0.1 在文件站還沒有看到，文件站最新仍是 8.21.5；產品現況表的版本先不改。
- Vault：HashiCorp 的安全公告清單用一般方式讀回 429，改用瀏覽器開，最上面仍是 HCSEC-2026-64。
- NeuVector：舊的 SUSE 文件網址仍回 404，讀的是 https://open-docs.neuvector.com/releasenotes/5x ，最新仍是 5.7.0。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天沒有工具有更新；無法確認的：JFrog Artifactory（Self-Managed 的發行說明要登入才看得到）；其餘 11 個工具無更新。
