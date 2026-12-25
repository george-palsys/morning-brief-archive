# 產品動態｜2026-12-26

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

26 項產品今天都檢查過：有更新 3 項、無更新 21 項、無法確認 1 項、無公開來源 1 項。有更新的三項：Instana（IBM 兩份自架版安全公告）、CI/CD（Tekton Pipelines v1.20.0 與五個舊線修補版）、Palsys One（底層的 HCL AppScan on Cloud 多了一筆新功能說明）。

#### 今日有更新

### Instana：IBM 發布兩份自架版（OnPrem）安全公告，build 1.0.285 到 1.0.327 受影響，修在 1.0.329；第一份列 55 個 CVE，六個 IBM 寫 CVSS 9.8

→ [產品頁](../../products/instana.md)

- 類別：安全公告
- 內容：
  - IBM 發布兩份安全公告，標題都是「Multiple vulnerabilities in IBM Observability with Instana (OnPrem)」：node/7302657 與 node/7302546。兩份的 Change History 都寫 24 Dec 2026 初次發布。
  - 受影響：IBM Observability with Instana（OnPrem）Build 1.0.285 到 1.0.327。修正：build 1.0.329。兩份都寫沒有暫時措施（Workarounds and Mitigations: None）。
  - 第一份（node/7302657）：我用程式從公告文字數到 55 個不重複的 CVE 編號。其中 52 個讀到分數：9.0 以上 10 個、7.0 到 8.9 有 35 個、低於 7.0 有 7 個；另外 3 個的分數我沒有讀出來。
  - 公告上寫 CVSS 9.8 的有六個，今天逐一查證的就是這六個：
  - CVE-2026-96760：Authlib（Python 的 OAuth 與 JWT 函式庫）1.8.0 以下，`JsonWebSignature.deserialize_json()` 不檢查簽章、也不需要金鑰，就把內容當成驗證通過。公告的分數來源是 CISA ADP。
  - CVE-2026-104056：Authlib 1.7.2 以下，把服務探索（discovery）的 JSON 中繼資料不經驗證就快取，被污染的回應可以把各端點換成攻擊者的網址。公告的分數來源是 CISA ADP。
  - CVE-2026-112393、CVE-2026-112398、CVE-2026-112403：Pillow（Python 的影像函式庫）13.0.0 之前的堆積緩衝區溢位，分別在存 TIFF、解 FlashPix 的 JPEG 區塊、JPEG 解碼縮放時。公告的分數來源是 NVD。
  - CVE-2026-112900：Pillow 2.6.0 到 13.0.0 之前，處理 EPS 檔呼叫 Ghostscript 時可被注入參數。公告的分數來源是 NVD。
  - Red Hat 對這六個的評分比較低：Authlib 兩個是 7.5（Important）與 5.9（Moderate，draft），Pillow 四個都是 8.1（Important）。兩邊不一致，照來源各自寫。
  - 第二份（node/7302546）：四個沒有 CVE 編號的弱點 WS-2026-0043（7.5）、WS-2026-0044（5.3）、WS-2026-0045（7.5）、WS-2026-0046（9.3），都在 Go 套件 github.com/go-openapi/spec，分數來源是 Mend。
  - 修正說明的連結指向 1.0.329 的離線文件（https://www.ibm.com/docs/en/instana-observability/standard/1.0.329?topic=notes-offline-docs ）。
- 對我們的影響：有 Instana 自架版的客戶，確認 build 號碼；還在 1.0.327 以前的要排升級。
  - 已經在 1.0.329 的環境不在受影響範圍內。先前的晨報記的自架 Standard Edition 1.16.1 就是對應 1.0.329 這一版的文件。
  - SaaS 版公告沒有列；SaaS 由 IBM 更新。
  - 公告沒有寫這些函式庫用在 Instana 的哪一個元件，也沒有寫在 Instana 裡能不能被利用；這類公告通常是把元件裡帶到的函式庫漏洞全部列出來。這一句是我的理解，不是公告的說法。
  - 六個 9.8 的 EPSS 今天都低於 0.02，都不在 CISA KEV。
  - 兩份都沒有暫時措施，只能升級。離線（air-gapped）環境要先把 1.0.329 的映像與套件帶進去。
  - IBM 的查詢結果把 node/7302546 的日期列為 2026-12-23、等級列為 Low，公告頁面寫的是 24 Dec 2026；日期照公告頁面寫。
  - 第一份其餘 49 個 CVE 沒有逐一查證，沒有寫出編號。沒有實際升級過。
- 來源：https://www.ibm.com/support/pages/node/7302657 （2026-12-24 初次發布）；https://www.ibm.com/support/pages/node/7302546 （2026-12-24 初次發布）。讀了兩份公告的受影響版本、修正、暫時措施與 Change History；第一份的 CVE 清單是用程式整理的，逐一查證的是寫 9.8 的六個。
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-96760：Red Hat：Important，CVSS 3.1 7.5（分數狀態 verified，沒有標 draft）；NVD：Awaiting Analysis，CISA-ADP 的 CVSS 3.1 9.8，CWE-20、CWE-347、CWE-358、CWE-670；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.00467，百分位 0.41968（分數日期 2026-12-25）（12/26 02:12 查）
  - CVE-2026-104056：Red Hat：Moderate，CVSS 3.1 5.9（分數狀態 draft）；NVD：Awaiting Analysis，CISA-ADP 的 CVSS 3.1 9.8，CWE-345、CWE-346、CWE-829；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.00168，百分位 0.05905（分數日期 2026-12-25）（12/26 02:12 查）
  - CVE-2026-112393：Red Hat：Important，CVSS 3.1 8.1（分數狀態 verified，沒有標 draft）；NVD：Analyzed，CNA（security-advisories@github.com） 的 CVSS 4.0 9.2、NVD 的 CVSS 3.1 9.8，CWE-122；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.01019，百分位 0.65283（分數日期 2026-12-25）（12/26 02:12 查）
  - CVE-2026-112398：Red Hat：Important，CVSS 3.1 8.1（分數狀態 verified，沒有標 draft）；NVD：Analyzed，CNA（security-advisories@github.com） 的 CVSS 4.0 9.2、NVD 的 CVSS 3.1 9.8，CWE-122、CWE-787；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.00696，百分位 0.54821（分數日期 2026-12-25）（12/26 02:12 查）
  - CVE-2026-112403：Red Hat：Important，CVSS 3.1 8.1（分數狀態 verified，沒有標 draft）；NVD：Analyzed，CNA（security-advisories@github.com） 的 CVSS 4.0 9.2、NVD 的 CVSS 3.1 9.8，CWE-122；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.01711，百分位 0.78758（分數日期 2026-12-25）（12/26 02:12 查）
  - CVE-2026-112900：Red Hat：Important，CVSS 3.1 8.1（分數狀態 verified，沒有標 draft）；NVD：Analyzed，CNA（security-advisories@github.com） 的 CVSS 4.0 9.2、NVD 的 CVSS 3.1 9.8，CWE-78、CWE-88；KEV：未列入（catalogVersion 2026.12.23）；EPSS：0.01303，百分位 0.72210（分數日期 2026-12-25）（12/26 02:12 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。今天寫出編號的 7 個 CVE 都查了 Red Hat 的 CVE 資料，7 個都有資料。

### CI/CD（Tekton）：Tekton Pipelines v1.20.0 發布，StepAction 升到 v1、控制器設定可以每個命名空間各自覆寫；同一天有五條舊線的修補版

→ [產品頁](../../products/cicd.md)

- 類別：新版本
- 內容：
  - tektoncd/pipeline 在 2026-12-24（UTC 21:01）發布 v1.20.0，代號「Christmas Sphynx Bender」，是新的 minor 版。
  - StepAction 升到 `tekton.dev/v1`。StepAction 是可以重複使用的步驟定義；release notes 寫既有的 v1beta1 寫法照樣可以用。
  - 每個命名空間各自的控制器設定（TEP-0085，#9517）：以前控制器的設定是整座叢集一份，這一版可以讓個別命名空間覆寫。
  - 新的 alpha API：Artifacts（TEP-0192、TEP-0193），加了 `config-artifact-storage` 這個 ConfigMap 與 OCI 儲存提供者。release notes 明寫後續的 PR 進來之前沒有執行期的行為（No runtime behavior until follow-up PRs land）。
  - 修正：加強 resolver 處理 Secret 的方式（harden resolver secret handling）；用 cluster resolver 取得的 Task，裡面參照的本地 StepAction 改到該 Task 所在的命名空間去找（#8784）。
  - 同一天發布的舊線修補版：v1.18.2、v1.15.8、v1.12.6（這三個標 LTS），以及 v1.9.12、v1.6.11。內容以相依套件更新為主；v1.15.8 的說明有「Security: Fix CVEs — container images (#11136)」、v1.12.6 有「Security: Fix CVEs - http2/go-jose (#11137)」，都沒有在標題列出 CVE 編號。
  - CI/CD 其餘 11 個工具今天沒有更新：OpenShift Pipelines 仍是 1.25.0、1.24.5、1.23.6，Jenkins LTS 2.580.3、GitLab 19.6.4、Argo CD v3.6.7、Harbor v2.15.5、Nexus 3.99.2 都和昨天相同。
- 對我們的影響：這是上游 Tekton 的版本；客戶用的 OpenShift Pipelines 要等 Red Hat 把它帶進來。
  - OpenShift Pipelines 今天最新仍是 1.25。它哪一版會帶到 Tekton Pipelines v1.20，Red Hat 的文件今天沒有寫，我不推測。
  - 直接裝上游 Tekton 的客戶：還在用 v1beta1 StepAction 的不用急著改，release notes 寫照樣可以用。
  - 「每個命名空間各自的控制器設定」對多團隊共用一座叢集的環境有用，例如各團隊要不同的預設逾時或功能開關。實際能覆寫哪些設定我沒有讀 TEP 原文，不列。
  - Artifacts API 是 alpha，而且這一版還沒有實際行為，現階段知道有這件事就好。
  - 舊線修補版修了哪些 CVE，release notes 的標題沒有列編號，我沒有逐一打開 PR 查。
  - 只讀了 v1.20.0 與五個修補版的 release notes；沒有實際安裝。
- 來源：https://github.com/tektoncd/pipeline/releases/tag/v1.20.0 （2026-12-24）；https://github.com/tektoncd/pipeline/releases （同一天的 v1.18.2、v1.15.8、v1.12.6、v1.9.12、v1.6.11）。讀了六份 release notes；各 PR 與 TEP 原文沒有打開。
- 查證：來源頁沒有寫 CVE 編號，這一則沒有要查的 CVE。

### Palsys One：底層的 HCL AppScan on Cloud 新增「New on December 27, 2026」，AI 弱點關聯不再需要 IAST、新增 AI 資產檢視與 NIST AI RMF、EU AI Act 報告

→ [產品頁](../../products/palsys-one.md)

- 類別：新功能
- 內容：
  - HCL AppScan on Cloud 的 What's new 頁最上面多了「New on December 27, 2026」。這個日期比今天（12月26日）晚一天；我照來源頁面寫，沒有改。可能是 HCL 預先貼出的更新說明，功能是不是已經上線我沒有辦法從頁面確認。
  - AI 弱點關聯（AI-powered issue correlation）：把動態分析（DAST）與靜態分析（SAST）找到的問題互相對應。頁面寫不再依賴 IAST；條件是 SAST 與 DAST 兩種掃描都要啟用 RapidFix。
  - AI 資產檢視（AI assets view）：列出應用程式用到的 AI 代理、模型、MCP 伺服器、skills 與 AI 框架，也用來找沒有報備的 AI 使用（shadow AI）。
  - 新的合規報告與政策：NIST AI RMF 1.0、EU AI Act。
  - 功能性使用者（functional users，給自動化用的帳號）可以直接在介面上建立。
  - Subscriptions 頁面會顯示額度與用量。
  - 另外，12月24日那一筆的文字改寫過：寫明 DAST 引擎 10.13.1 修的是「用 Postman collection 掃 API 時使用的 Node.js 執行環境」的漏洞。內容和昨天晨報寫的是同一件事，不另外算。
- 對我們的影響：這是雲端服務的新功能，不用安裝；有兩項可以拿來和客戶談。
  - SAST 與 DAST 的結果互相對應，以前要靠 IAST 當中介。少一個要裝在應用程式裡的元件，導入門檻比較低；但兩邊都要開 RapidFix，客戶的訂閱有沒有包含要先確認。
  - AI 資產檢視與 NIST AI RMF、EU AI Act 報告，對應到客戶開始被問「你們的系統用了哪些 AI 元件」。和 2026-12-25 寫的臺北市政府 AI 代理人規範是同一個方向。這是我的對應。
  - 日期的問題：來源頁寫 12月27日，產品現況表的「原廠最近一次更新」也照寫 2026-12-27。這樣處理對不對，列在最後請 George 決定。
  - 只讀了 What's new 最上面兩筆；各功能的說明文件沒有打開，沒有實際操作過。
- 來源：https://help.hcl-software.com/appscan/ASoC/appseccloud_whats_new_cm.html （New on December 27, 2026；2026-12-26 讀到）。讀了 What's new 最上面兩筆；各功能的說明文件沒有打開。
- 查證：來源頁沒有寫 CVE 編號，這一則沒有要查的 CVE。

#### 今日無更新

21 項，逐項列出。「原廠最近一次更新」是各來源中新版本或安全公告最新一筆的日期，「最後檢查」是 GeorgeAI 去看的日期。完整的表在 [26 項產品現況](../../products/README.md)。

- WebSphere Application Server 見產品頁：原廠最近一次更新 2026-12-15（公告），最後檢查 2026-12-26
- WebSphere Liberty 26.0.0.11：原廠最近一次更新 2026-12-15（公告），最後檢查 2026-12-26
- MQ 見產品頁：原廠最近一次更新 2026-12-08（公告），最後檢查 2026-12-26
- Turbonomic 8.21.5：原廠最近一次更新 2026-12-23（公告），最後檢查 2026-12-26
- Black Duck SCA 2026.11.0：原廠最近一次更新 2026-12-15（版本），最後檢查 2026-12-26
- Coverity 2026.12.0：原廠最近一次更新 2026-12-22（版本），最後檢查 2026-12-26
- Seeker 2026.5.1：原廠最近一次更新 2026-07-07（版本），最後檢查 2026-12-26
- NeuVector 5.7.0：原廠最近一次更新 2026-11-20（公告），最後檢查 2026-12-26
- AppScan 見產品頁：原廠最近一次更新 未讀到，最後檢查 2026-12-26
- JBoss EAP 8.1 Update 9.1：原廠最近一次更新 2026-12-21（公告），最後檢查 2026-12-26
- Concert 3.1.0.4：原廠最近一次更新 2026-12-23（公告），最後檢查 2026-12-26
- GCM 2.0.0：原廠最近一次更新 2026-12-21（公告），最後檢查 2026-12-26
- QSE 2.4.0.0：原廠最近一次更新 2026-12-18（版本），最後檢查 2026-12-26
- Vault 2.2.3：原廠最近一次更新 2026-12-21（版本），最後檢查 2026-12-26
- Bob 見產品頁：原廠最近一次更新 2026-12（版本），最後檢查 2026-12-26
- OpenShift 5.0.6：原廠最近一次更新 2026-12-21（公告），最後檢查 2026-12-26
- 3scale 2.16.5：原廠最近一次更新 2026-12-23（版本），最後檢查 2026-12-26
- JBCS httpd 2.4.62 SP9：原廠最近一次更新 2026-12-16（公告），最後檢查 2026-12-26
- Rancher / RKE2 見產品頁：原廠最近一次更新 2026-12-17（版本），最後檢查 2026-12-26
- NKP 2.19：原廠最近一次更新 2026-12-22（公告），最後檢查 2026-12-26
- Confluent Platform 8.4.1：原廠最近一次更新 2026-11-19（公告），最後檢查 2026-12-26

說明：

- AppScan 寫「未讀到」：這一項的新版本與安全公告來源頁面上都沒有日期。
- NeuVector 的新版本來源只寫到月份（2026-11），這裡用的是安全公告 GHSA-3x2m-c67v-vw77 的日期。
- JBoss EAP 的 2026-12-21 是安全公告來源頁上最新的一筆（RHBA-2026:120616），那一筆是 RHBA（修正公告），不是 RHSA；最新的版本來源日期是 2026-11-11。
- Turbonomic、Concert、3scale 昨天有更新，今天沒有新的公告或版本，回到無更新。
- OpenShift 今天沒有新的公告，Red Hat Product Errata 的篩選最上面仍是 RHBA-2026:122173（2026-12-23），列為無更新。
- QSE 的 What's new 頁 Last Updated 仍是 2026-12-24，最上面的版本仍是 2.4.0.0，列為無更新。
- Instana、CI/CD、Palsys One 今天有更新，不在這一張清單裡。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)（原廠最近一次更新 2026-12-22，版本，srm-k8s v1.92.0；最後檢查 2026-12-26）：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。沒有嘗試登入。srm-k8s（部署用的 Helm chart）最新仍是 2026-12-22 的 v1.92.0；這是 chart 的版本，不是 SRM 的 release notes，不能當成產品更新。

以下是個別來源或個別項目沒能確認，或有變動但不算產品更新，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- Instana：IBM 的查詢結果把 node/7302546 的日期列為 2026-12-23，公告頁面寫 24 Dec 2026，照公告頁面寫。第一份公告的 55 個 CVE 只逐一查證了 IBM 寫 9.8 的六個，其餘 49 個沒有寫出編號。
- CI/CD：JFrog Artifactory 的 Self-Managed 版號仍讀不到（要登入）。Argo CD 的發行頁仍有 v3.7.0-rc1，是候選版本，不算。Tekton 舊線修補版的 release notes 提到修了 CVE，標題沒有列編號，沒有逐一查證，沒有寫出編號。
- Palsys One：HCL AppScan on Cloud 最新一筆的日期寫 December 27, 2026，比今天晚一天；照來源頁面寫，功能是不是已經上線無法從頁面確認。
- Coverity：2026.12.0 那一頁的網址是 coverity-current-release-notes.html，來源清單上的網址仍是 2026.9.1 那一頁（還打得開），清單要不要改等 George 決定。
- OpenShift：Red Hat 今天新出的 RHSA 屬於 Workload Availability 的幾個 Operator 與 OpenShift Data Foundation 的 cephcsi，不在清單用的 OpenShift Container Platform 篩選結果裡，沒有算成 OpenShift 的更新；這幾份公告沒有打開，編號不寫。
- GCM：公告寫的修正版 2.1.0.0（IBM Quantum Safe Cryptography Manager）在文件站仍然沒有對應的文件頁；release notes 的網址仍轉到 2.0.0 的文件。
- Turbonomic：公告寫的 8.22.0 與修補 8.22.0.1 在文件站還沒有看到，文件站最新仍是 8.21.5；產品現況表的版本先不改。
- Vault：HashiCorp 的安全公告清單用一般方式讀回 429，改用瀏覽器開，最上面仍是 HCSEC-2026-64。
- Confluent Platform：安全公告清單用一般方式讀回 403，改用瀏覽器開，最上面和昨天相同（有編號的最新是 CONFSA-2026-37）。
- NeuVector：舊的 SUSE 文件網址仍回 404，讀的是 https://open-docs.neuvector.com/releasenotes/5x ，最新仍是 5.7.0。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：Tekton；無法確認的：JFrog Artifactory（Self-Managed 的發行說明要登入才看得到）；其餘 10 個工具無更新。
