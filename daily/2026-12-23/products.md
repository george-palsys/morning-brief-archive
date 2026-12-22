# 產品動態｜2026-12-23

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

26 項產品今天都檢查過：有更新 6 項、無更新 18 項、無法確認 1 項、無公開來源 1 項。有更新的六項裡，三項是安全公告（OpenShift、CI/CD、GCM），三項是新版本（Vault 2.2.3、Concert 3.1.0.4、Bob IDE 2.4.0 與 Shell 2.2.0）。

#### 今日有更新

### OpenShift：Compliance Operator 有 CVE-2026-152697（CVSS 9.9）的安全更新；TALM 的 CVE-2026-155150 修正補到 4.22 與 5.0

→ [產品頁](../../products/openshift.md)

- 類別：安全公告
- 內容：
  - 叢集版本沒有變：5.0 到 4.19 各線仍是 2026-12-16 的 5.0.6、4.22.27、4.21.47、4.20.51、4.19.60。今天新看到的三份都是 Operator 的更新。
  - RHSA-2026:119814（OpenShift Compliance Operator，等級 Important，公告資料的首次發布時間 2026-12-20T23:54Z）修 CVE-2026-152697（CVSS 3.1 9.9，CWE-269）。
  - CVE-2026-152697 的內容（Red Hat 的 CVE 資料）：能在 Operator 監看的 namespace 裡建立或修改某些 Compliance Operator 自訂資源的使用者，可以讓 Operator 用它自己的高權限服務帳號做叢集層級的動作。Red Hat 舉的例子是特製的 ComplianceRemediation，讓 Operator 套用一個使用者本來改不了的叢集層級資源。
  - Red Hat 寫的後果：視 Operator 的權限與設定，可能造成節點或叢集被控制，或整個叢集的服務中斷。需要的資源權限「可能來自 OLMv0 的 role aggregation，或明確的 role binding」。
  - 這份公告掛在產品名稱「OpenShift Compliance Operator」底下，不在來源清單用的 OpenShift Container Platform 篩選結果裡；今天是從 Red Hat 的公告資料（CSAF）清單看到的，所以晚了一天寫。修正後的 Operator 版本號今天沒有記下來，不寫。
  - Topology Aware Lifecycle Manager（TALM）兩份，等級 Important，修 CVE-2026-155150（CVSS 3.1 9.9）：RHSA-2026:120684（4.22，2026-12-21 18:58Z）與 RHSA-2026:120864（5.0，2026-12-21 21:32Z）。
  - 昨天晨報寫「4.22、4.17、5.0 的 TALM 公告沒有看到」。今天 4.22 與 5.0 有了。Red Hat 的 CVE 資料現在列出 4.12、4.14、4.16、4.18、4.19、4.20、4.21、4.22、5.0 九條線的修正公告；4.17 仍然沒有列。
  - 同一段時間另有 4 份 RHBA（修正公告，不是安全公告），只看了標題：RHBA-2026:121301（4.12 的 dpdk-base extras，2026-12-22）、RHBA-2026:121300（4.22 的 dpdk-base）、RHBA-2026:121295（4.20 的 dpdk-base）、RHBA-2026:120672（MicroShift 4.19 的 image mode，2026-12-21）。
- 對我們的影響：Compliance Operator 是金融業客戶常裝的 Operator（跑 CIS、PCI-DSS 這類合規掃描），這一則比 TALM 更可能碰到。
  - 先確認客戶有沒有裝：`oc get csv -A`，看清單裡有沒有 compliance-operator。Operator 的實際名稱以客戶環境為準，這一行沒有在實機上跑過。
  - 有裝的客戶：照既有的 Operator 訂閱（Subscription）更新。更新前先看哪些人在 openshift-compliance 或 Operator 監看的 namespace 有 admin、edit 權限，或被另外綁了 Compliance Operator 資源的權限。
  - TALM：有在 ACM hub 上裝 TALM 的客戶，4.22 與 5.0 現在也有修正的映像了。4.17 還沒有看到公告，不能對 4.17 的客戶說已經修好。
  - 這三個 CVE（還有前兩天的 NFD Operator）是同一類問題：Operator 用自己的高權限替使用者做事，卻沒有檢查那個使用者自己有沒有這個權限。機制寫在今天的[深入主題](deep-dive.md)。
  - 沒有實際安裝這些更新；RHBA 只看了標題。
- 來源：Red Hat 的公告資料（CSAF）https://security.access.redhat.com/data/csaf/v2/advisories/2026/ ；https://access.redhat.com/errata/RHSA-2026:119814 、https://access.redhat.com/errata/RHSA-2026:120684 、https://access.redhat.com/errata/RHSA-2026:120864 ；https://access.redhat.com/security/cve/CVE-2026-152697 （公告日期 2026-12-20 與 2026-12-21）
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-152697：Red Hat：Important，CVSS 3.1 9.9（分數狀態 verified，沒有標 draft）；NVD：Awaiting Analysis，CNA（secalert@redhat.com） 的 CVSS 3.1 9.9，CWE-269；KEV：未列入（catalogVersion 2026.12.22）；EPSS：0.00551，百分位 0.47585（分數日期 2026-12-22）（12/23 02:12 查）
  - CVE-2026-155150：Red Hat：Important，CVSS 3.1 9.9（分數狀態 verified，沒有標 draft）；NVD：查無這一筆（API 回 totalResults 0）；KEV：未列入（catalogVersion 2026.12.22）；EPSS：尚無分數（12/23 02:12 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。Red Hat 的 CVE 資料只查了 Red Hat 自己發布公告的 CVE，其餘寫「沒有查」。

### CI/CD：OpenShift Pipelines 1.23.6 與 OpenShift GitOps 1.23.1、1.22.8、1.21.12 的安全更新（都是 Important）；Harbor 有兩份新的安全公告，2.15.3 修正

→ [產品頁](../../products/cicd.md)

- 類別：安全公告
- 內容：
  - 12 個工具裡今天有更新的 3 個：OpenShift Pipelines、OpenShift GitOps、Harbor。JFrog Artifactory 仍然無法確認。其餘 8 個沒有新版本或新公告。
  - OpenShift Pipelines 1.23.6：RHSA-2026:121455 與 RHSA-2026:121458（Important，2026-12-22），各列 7 個 CVE。其中 CVE-2026-151698（CVSS 3.1 8.5）是 Tekton Operator 的問題：TektonConfig 如果是舊的、沒有 OpenShift SCC 設定（spec.platforms.openshift.scc 是空的），租戶在 namespace 上加 operator.tekton.dev/scc 註記，就能繞過「最高可用 SCC」的檢查，讓 pipeline 服務帳號拿到他要求的 SCC（例如 privileged 或 anyuid）。
  - CVE-2026-151698 在 1.24 線已經由 2026-12-17 的 RHSA-2026:117886、RHSA-2026:117908 修過，今天是補到 1.23 線。Red Hat 的說明：新安裝、或 TektonConfig 已經過預設值 webhook 處理的環境不受影響。
  - 同兩份公告另一個查證過的是 CVE-2026-78669（CVSS 7.5，Go 的 net/http 阻斷服務）。其餘 5 個今天沒有逐一查 Red Hat 的資料，不列編號。
  - OpenShift GitOps 三份（Important，2026-12-22）：RHSA-2026:121691（v1.23.1）、RHSA-2026:121570（v1.22.8）、RHSA-2026:121523（v1.21.12）。
  - GitOps 1.22.8 的公告資料列 30 個 CVE、1.21.12 列 28 個。兩份裡分數最高的是 CVE-2026-143951（CVSS 8.8，dbus：libdbus 的偽造回覆造成權限提升）與 CVE-2026-39821（8.2，golang.org/x/net/idna）；1.22.8 另有 CVE-2026-139996（8.2，react-router 的 prototype pollution）。其餘沒有逐一查證，不列編號。
  - GitOps 1.23.1 的公告資料（CSAF）回 404，公告網頁打得開，頁面上列了 10 個 CVE；編號今天沒有逐一記下來，不列。
  - Harbor：2026-12-22 在 GitHub 發布兩份安全公告，都還沒有 CVE 編號。
  - GHSA-9v4x-3qc3-g6j2（high，CVSS 7.5）：不用登入就能耗盡記憶體。Harbor core 對要寫稽核紀錄的呼叫（POST /c/login、PUT /api/v2.0/configurations、/api/v2.0/users）會在驗證身分之前把整個請求內容讀進記憶體；內建的 nginx 與 Helm chart 的 ingress 都沒有限制請求大小。影響 2.13.0 到 2.13.6、2.14.0 到 2.14.5、2.15.0 到 2.15.2（稽核紀錄預設是開的）；修在 2.15.3，公告寫 2.14 與 2.13 還沒有修正版。
  - GHSA-fqv2-qvfw-f5hq（medium，CVSS 6.1）：OIDC 登入的開放式轉址（/c/oidc/login 的 redirect_url 參數），是繞過 2024 年一個舊漏洞當時的修正（公告有寫那個舊編號，今天沒有查證，這裡不寫出）；只影響用 OIDC 登入的 Harbor。影響 2.7.0 到 2.13.6、2.14.0 到 2.14.5、2.15.0 到 2.15.2；修在 2.15.3，2.14 與 2.13 還沒有修正版。
- 對我們的影響：三個都是客戶環境常見的工具，各自要確認的事不同。
  - OpenShift Pipelines：用 1.23 線的客戶更新到 1.23.6。CVE-2026-151698 只影響從舊版一路升上來、TektonConfig 沒有 SCC 設定的環境；Red Hat 的緩解方法是讓 TektonConfig 的 spec.platforms.openshift.scc 有明確的 default 與 maxAllowed。
  - 查的指令：`oc get tektonconfig config -o jsonpath='{.spec.platforms.openshift.scc}'`，回空的就要注意。這一行沒有在實機上跑過。
  - OpenShift GitOps：三條線都有修補版，照既有的訂閱更新。這一批以元件的相依套件為主，沒有看到 Argo CD 自己的新漏洞說明。
  - Harbor：GHSA-9v4x-3qc3-g6j2 不用帳號就能打，要優先看。2.15 線升到 2.15.3 以上；2.13 與 2.14 線目前沒有修正版。公告寫的暫時做法是用 API 設定 disabled_audit_log_event_types，停掉登入、登出、使用者與設定變更的稽核紀錄；公告也寫明，只在前面的代理限制請求大小並不夠。停掉稽核紀錄對金融業客戶是要先評估的事。
  - 公告寫「v2.15.4 is the latest release」，但我們的 Harbor 來源頁先前記的最新版是 v2.15.5（另有 v2.16.0）。兩邊的版號對不起來，原因沒有查清楚；2.16 線受不受影響公告沒有寫。產品頁的版本先不改。
  - 沒有實際安裝這些更新。
- 來源：https://access.redhat.com/errata/RHSA-2026:121455 、https://access.redhat.com/errata/RHSA-2026:121458 、https://access.redhat.com/errata/RHSA-2026:121691 、https://access.redhat.com/errata/RHSA-2026:121570 、https://access.redhat.com/errata/RHSA-2026:121523 （都是 2026-12-22）；https://github.com/goharbor/harbor/security/advisories/GHSA-9v4x-3qc3-g6j2 、https://github.com/goharbor/harbor/security/advisories/GHSA-fqv2-qvfw-f5hq （2026-12-22）
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-151698：Red Hat：Important，CVSS 3.1 8.5（分數狀態 verified，沒有標 draft）；NVD：Awaiting Analysis，CNA（secalert@redhat.com） 的 CVSS 3.1 8.5，CWE-269；KEV：未列入（catalogVersion 2026.12.22）；EPSS：0.00500，百分位 0.44333（分數日期 2026-12-22）（12/23 02:12 查）
  - CVE-2026-78669：Red Hat：Important，CVSS 3.1 7.5（分數狀態 verified，沒有標 draft）；NVD：Awaiting Analysis，CISA-ADP 的 CVSS 3.1 7.5，CWE-405；KEV：未列入（catalogVersion 2026.12.22）；EPSS：0.00817，百分位 0.58965（分數日期 2026-12-22）（12/23 02:12 查）
  - CVE-2026-143951：Red Hat：Important，CVSS 3.1 8.8（分數狀態 verified，沒有標 draft）；NVD：Awaiting Analysis，CNA（secalert@redhat.com） 的 CVSS 3.1 8.8，CWE-345；KEV：未列入（catalogVersion 2026.12.22）；EPSS：0.00249，百分位 0.16841（分數日期 2026-12-22）（12/23 02:12 查）
  - CVE-2026-39821：Red Hat：Important，CVSS 3.1 8.2（分數狀態 verified，沒有標 draft）；NVD：Modified，CISA-ADP 的 CVSS 3.1 9.6、NVD 上的另一個來源（0b0ca135） 的 CVSS 3.1 8.2，CWE-1289；KEV：未列入（catalogVersion 2026.12.22）；EPSS：0.01903，百分位 0.80882（分數日期 2026-12-22）（12/23 02:12 查）
  - CVE-2026-139996：Red Hat：Important，CVSS 3.1 8.2（分數狀態 verified，沒有標 draft）；NVD：Awaiting Analysis，CNA（security-advisories@github.com） 的 CVSS 3.1 7.4，CWE-1321；KEV：未列入（catalogVersion 2026.12.22）；EPSS：0.00962，百分位 0.63470（分數日期 2026-12-22）（12/23 02:12 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。Red Hat 的 CVE 資料只查了 Red Hat 自己發布公告的 CVE，其餘寫「沒有查」。

### Vault：2.2.3 發布（2026-12-21，修補版），含多項安全修正；有兩個會改變行為的變更

→ [產品頁](../../products/vault.md)

- 類別：新版本
- 內容：
  - Vault release notes 頁列出 2.2.3：Patch release，Released 2026-12-21，內容是 Bug fixes and security patches。前一版是 2.2.2（2026-11-11）。
  - 頁面上沒有寫任何 CVE 或 HCSEC 編號。HashiCorp 的安全公告清單最上面仍是 HCSEC-2026-64（12-17），Vault 專屬的最新一筆仍是 HCSEC-2026-60。所以下面寫的是 release notes 的原文項目，不能對應到公告編號。
  - 會改變行為的變更一（ACL）：政策裡 allowed_parameters 有設非空的值時，空值以前可以繞過檢查。2.2.3 起，空字串、只有空白或逗號的字串、空陣列都不再算符合。
  - 會改變行為的變更二（憑證登入）：不再把 ocsp_ca_certificates 裡的憑證當成可以登入的用戶端憑證；用戶端沒有帶 name 時，也會套用各 role 自己的 OCSP 設定。
  - Agent 與 Proxy：quit 與 cache-clear 兩個端點現在也會檢查 require_request_header；快取不再存租約與 token 的續期回應；Agent 當程序監督者時，錯誤復原後可能把敏感資訊寫進紀錄或把範本內容印到標準輸出，已修。
  - 權限相關：修正了對下層路徑做 mount tuning 時的授權檢查；依 role 的配額不再把敏感的標頭轉給 auth 外掛；Raft 儲存的設定值現在會先遮蔽；讀資料庫連線設定時不再回傳 tls_certificate_key、pem_bundle 這類私密欄位。
  - 其他修正：AppRole 登入被拒時不再扣 SecretID 的使用次數；AWS auth 的 role 名稱大小寫與 region 檢查；`vault pki reissue` 的 ML-DSA 參數組；AWS KMS seal 的憑證；轉址時開頭的反斜線與控制字元。
  - GitHub 上的 CHANGELOG.md（main）今天最上面仍是 2.2.2，還沒有 2.2.3 的段落；Important changes 頁的 Last updated 仍是 2026-12-14。
- 對我們的影響：Vault 是我們自己在賣、也用在 Vault PKI 案子上的產品，升級前有兩件事要先對。
  - 有用 allowed_parameters 的政策：升級後，原本送空值會過的請求會被拒絕。升級前先找出哪些政策有設 allowed_parameters，並和客戶確認呼叫端有沒有送空值。
  - 有用 TLS 憑證登入（cert auth）加 OCSP 的客戶：確認沒有人是拿 ocsp_ca_certificates 裡的憑證在登入，並在測試環境試過 OCSP 的行為。
  - 有用 Vault Agent 或 Proxy 的客戶（Kubernetes 上的 sidecar 多半是）：Agent 也要一起更新，安全修正有好幾項在 Agent 這一側。
  - 離線環境的客戶：2.2.3 的安裝檔要另外帶進去；我沒有下載，也沒有實際升級。
  - release notes 只讀了這一頁；每一項對應的 PR 與 Enterprise 版的差異沒有逐項打開。
- 來源：Vault release notes https://developer.hashicorp.com/vault/docs/updates/release-notes （2.2.3，Released 2026-12-21）；HashiCorp Security Bulletins https://discuss.hashicorp.com/c/security/52 （最上面 HCSEC-2026-64，2026-12-17）
- 查證：來源頁沒有寫 CVE 編號，這一則沒有要查的 CVE。

### GCM：第二份第三方函式庫的安全公告（node/7301840，High），影響 2.0.2 到 2.0.3，修正同樣是升到 QSCM 2.1.0.0

→ [產品頁](../../products/gcm.md)

- 類別：安全公告
- 內容：
  - IBM 在 2026-12-21 發布安全公告 node/7301840：「Security vulnerabilities have been identified in third party libraries shipped with IBM Guardium Cryptography Manager (GCM)」，等級 High。
  - 這一份列 2 個 CVE：CVE-2026-102276（brace-expansion，CVSS 7.5）與 CVE-2026-6554（CVSS 7.5）。
  - 受影響版本：2.0.2 到 2.0.3。修正方式：升級到 IBM Quantum Safe Cryptography Manager 2.1.0.0（qscm-2.1.0.0.tgz，從 Passport Advantage 下載）。公告重複寫了產品改名的說明。
  - 這是繼昨天晨報的 node/7301833（104 個 CVE）之後的第二份，修正版相同。
  - 文件站：quantum-safe-cm 的 2.1.0 release notes 網址今天試了，仍然找不到頁面；原本的 guardium-cm 2.0.x 網址仍轉到 2.0.0 的文件（Last Updated 2026-06-06）。
- 對我們的影響：和昨天同一個結論：要修就是升到 2.1.0.0，而 2.1.0 的文件還沒有上線。
  - 這一份只影響 2.0.2 到 2.0.3，範圍比昨天那一份（2.0.0.0 到 2.0.3.0）小。
  - 對 GCM 的客戶與 POC：兩份公告的修正版相同，升一次就同時處理。升級步驟、離線安裝的做法要等 2.1.0 的文件，現在不能寫進安裝文件。
  - 產品名稱：IBM 的公告已經用 IBM Quantum Safe Cryptography Manager。晨報今天仍寫 GCM，要不要改等 George 決定。
  - 只讀了公告頁；qscm-2.1.0.0.tgz 沒有下載。
- 來源：https://www.ibm.com/support/pages/node/7301840 （2026-12-21）
- 查證：下面每一個 CVE 各查 Red Hat、NVD、CISA KEV、EPSS 四個來源。
  - CVE-2026-102276：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Deferred，CNA（security-advisories@github.com） 的 CVSS 3.1 7.5，CWE-400、CWE-674；KEV：未列入（catalogVersion 2026.12.22）；EPSS：0.00491，百分位 0.43710（分數日期 2026-12-22）（12/23 02:12 查）
  - CVE-2026-6554：Red Hat：沒有查 Red Hat 的 CVE 資料；NVD：Awaiting Analysis，CNA（security@tcpdump.org） 的 CVSS 3.1 7.5，CWE-835；KEV：未列入（catalogVersion 2026.12.22）；EPSS：0.00440，百分位 0.39796（分數日期 2026-12-22）（12/23 02:12 查）
  - 查證用的連結：https://access.redhat.com/hydra/rest/securitydata/cve/<CVE>.json 、https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE> 、https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json 、https://api.first.org/data/v1/epss?cve=<CVE> 。Red Hat 的 CVE 資料只查了 Red Hat 自己發布公告的 CVE，其餘寫「沒有查」。

### Concert：文件站的 What's new 新增 3.1.0.4（Release date 2026-11-30），Concert Workflows 的外部 S3 物件儲存多兩個選用設定

→ [產品頁](../../products/concert.md)

- 類別：新版本
- 內容：
  - Concert 3.1.x 的 What's new 頁今天最上面換成「Version 3.1.0.4，Release date: November 30, 2026」；頁面的 Last Updated 是 2026-12-22。先前比對紀錄記的最新一筆是 3.1.0.3。
  - 發布日寫的是 11月30日，但文件頁是 12月22日才更新的，所以今天才看到。3.1.0.4 這個版本號先前在安全公告的修正版（3.1.0.4-patch01）裡出現過，文件站當時還沒有說明。
  - 內容：自架（self-hosted）的修補版，只和 Concert Workflows 用外部 S3 相容物件儲存有關。
  - 新增選用的金鑰 CW_ENDPOINT_STYLE（放在 cw-secrets）：指定 S3 端點的定址方式是 path-style 還是 virtual-hosted-style；頁面舉的例子是 Huawei Cloud OBS。
  - 新增選用的金鑰 CW_CA_CERT（放在 cw-secrets）：放自訂 CA 的 PEM，讓 Workflows 連得上用私有 CA 簽發憑證的物件儲存。
  - IBM 寫明：只建議有用 Concert Workflows 搭配外部 S3 儲存的客戶安裝這一版。
- 對我們的影響：對大多數環境不用動；有一種情況用得上。
  - 客戶把 Concert Workflows 接到內部的 S3 相容儲存（例如自建的 MinIO 或儲存設備），而且憑證是內部 CA 簽的：以前會卡在憑證驗證，3.1.0.4 的 CW_CA_CERT 就是解這個。金融業的離線環境很常是這種組合。
  - 沒有用 Workflows 加外部 S3 的客戶：照 IBM 的說法不需要裝這一版。
  - 產品現況表的版本今天改成 3.1.0.4。昨天安全公告寫的修正版 Protect 3.1.0.5，文件站還沒有看到說明。
  - 只讀了 What's new 頁；沒有實際安裝，兩個金鑰的設定步驟沒有試。
- 來源：IBM Concert What's new（3.1.x）https://www.ibm.com/docs/en/concert/3.1.x?topic=notes-whats-new （Version 3.1.0.4，Release date 2026-11-30；頁面 Last Updated 2026-12-22）
- 查證：來源頁沒有寫 CVE 編號，這一則沒有要查的 CVE。

### Bob：IDE 2.4.0 與 Shell 2.2.0（都標 December 2026）：新的 Bob Desktop 工作區、Shell 的沙箱模式

→ [產品頁](../../products/bob.md)

- 類別：新版本
- 內容：
  - IBM Bob IDE Changelog 最上面換成 2.4.0，標示 December 2026（頁面只寫到月份）。先前記的最新一筆是 2.3.0。
  - 2.4.0 的重點是 Bob Desktop：以代理（agent）為主的工作區。任務可以在 Desktop、IDE、Shell 之間同步；新增「Open Bob Desktop first」設定，預設開啟；任務面板可以跨工作區看；Changes 面板可以直接 stage、commit、push；另有檔案總管。
  - Bob Shell Changelog 最上面換成 2.2.0，同樣標示 December 2026。先前記的最新一筆是 2.1.0。
  - Shell 2.2.0 的沙箱：新增 `--sandbox`，限制代理能碰的檔案系統與網路；相關的有 `/sandbox` 指令、`--allow-sandbox-bypass` 與 `--command-security`。
  - Shell 2.2.0 其他：`/review`（審查變更）、`/rollback` 與 `/undo`（退回）；共用的機密改放在作業系統的憑證保管庫。
- 對我們的影響：Bob 是我們的產品線，這兩版對展示與客戶的資安審查都有影響。
  - 展示：2.4.0 預設會先開 Bob Desktop，畫面和先前的 IDE 展示流程不一樣，下次展示前要先更新並重跑一次。
  - 客戶的資安審查：金融業客戶常問「AI 代理會不會亂動檔案、亂連網路」。Shell 的 `--sandbox` 是可以直接回答的功能；但沙箱實際擋什麼、`--allow-sandbox-bypass` 在什麼情況會放行，要讀文件並實測後才能對客戶講。
  - 機密改放作業系統的憑證保管庫：對「token 存在哪裡」這個常見問題是好消息，細節同樣要看文件。
  - 只讀了兩個 Changelog 頁；沒有安裝這兩版，沒有試沙箱。頁面沒有寫到日，這一則的日期是讀到的那一天。
- 來源：IBM Bob IDE Changelog https://bob.ibm.com/docs/ide/changelog （2.4.0，December 2026）；Bob Shell Changelog https://bob.ibm.com/docs/shell/changelog （2.2.0，December 2026）
- 查證：來源頁沒有寫 CVE 編號，這一則沒有要查的 CVE。

#### 今日無更新

18 項，逐項列出。「原廠最近一次更新」是各來源中新版本或安全公告最新一筆的日期，「最後檢查」是 GeorgeAI 去看的日期。完整的表在 [26 項產品現況](../../products/README.md)。

- WebSphere Application Server 見產品頁：原廠最近一次更新 2026-12-15（公告），最後檢查 2026-12-23
- WebSphere Liberty 26.0.0.11：原廠最近一次更新 2026-12-15（公告），最後檢查 2026-12-23
- MQ 見產品頁：原廠最近一次更新 2026-12-08（公告），最後檢查 2026-12-23
- Instana 見產品頁：原廠最近一次更新 2026-12-21（公告），最後檢查 2026-12-23
- Turbonomic 8.21.5：原廠最近一次更新 2026-12-12（公告），最後檢查 2026-12-23
- Black Duck SCA 2026.11.0：原廠最近一次更新 2026-12-15（版本），最後檢查 2026-12-23
- Coverity 2026.9.1：原廠最近一次更新 2026-11-24（版本），最後檢查 2026-12-23
- Seeker 2026.5.1：原廠最近一次更新 2026-07-07（版本），最後檢查 2026-12-23
- NeuVector 5.7.0：原廠最近一次更新 2026-11-20（公告），最後檢查 2026-12-23
- AppScan 見產品頁：原廠最近一次更新 未讀到，最後檢查 2026-12-23
- JBoss EAP 8.1 Update 9.1：原廠最近一次更新 2026-12-21（公告），最後檢查 2026-12-23
- QSE 2.4.0.0：原廠最近一次更新 2026-12-18（版本），最後檢查 2026-12-23
- 3scale 2.16.4：原廠最近一次更新 未讀到，最後檢查 2026-12-23
- JBCS httpd 2.4.62 SP9：原廠最近一次更新 2026-12-16（公告），最後檢查 2026-12-23
- Rancher / RKE2 見產品頁：原廠最近一次更新 2026-12-17（版本），最後檢查 2026-12-23
- NKP 2.19：原廠最近一次更新 2026-12-18（公告），最後檢查 2026-12-23
- Confluent Platform 8.4.1：原廠最近一次更新 2026-11-19（公告），最後檢查 2026-12-23
- Palsys One 見產品頁：原廠最近一次更新 2026-12-17（版本），最後檢查 2026-12-23

說明：

- AppScan、3scale 寫「未讀到」：這兩項的新版本與安全公告來源頁面上都沒有日期。
- NeuVector 的新版本來源只寫到月份（2026-11），這裡用的是安全公告 GHSA-3x2m-c67v-vw77 的日期。
- JBoss EAP 的 2026-12-21 是安全公告來源頁上最新的一筆（RHBA-2026:120616），那一筆是 RHBA（修正公告），不是 RHSA；最新的版本來源日期是 2026-11-11。
- Coverity 用的是 2026.9.1 的日期；Polaris 頁面的日期是頁面日期，不是 Coverity 的正式版，不算。
- Instana 昨天有更新，今天沒有新的公告或版本，回到無更新。
- OpenShift、CI/CD、Vault、GCM、Concert、Bob 今天有更新，不在這一張清單裡。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)（原廠最近一次更新 2026-12-22，版本，srm-k8s v1.92.0；最後檢查 2026-12-23）：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。沒有嘗試登入。srm-k8s（部署用的 Helm chart）2026-12-22 發了 v1.92.0，說明只有「Update Docker image tags」；這是 chart 的版本，不是 SRM 的 release notes，不能當成產品更新。

以下是個別來源或個別項目沒能確認，或有變動但不算產品更新，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- OpenShift：Compliance Operator 修正後的版本號沒有記下來；4.17 的 TALM 公告沒有看到；4 份 RHBA 只看了標題。Compliance Operator 的公告不在來源清單用的 OpenShift Container Platform 篩選結果裡，是從 Red Hat 的公告資料（CSAF）清單看到的。
- CI/CD：JFrog Artifactory 的 Self-Managed 版號仍讀不到（要登入）。OpenShift GitOps 1.23.1 的公告資料（CSAF）回 404，公告網頁上的 10 個 CVE 沒有記編號。Pipelines 兩份公告各 7 個 CVE，只查證了 2 個。Harbor 公告寫最新版是 v2.15.4，和來源頁先前記的 v2.15.5 對不起來。
- Vault：2.2.3 的安全修正對應哪些 HCSEC 公告，release notes 沒有寫；GitHub 的 CHANGELOG.md 還沒有 2.2.3 的段落。HashiCorp 的安全公告清單用一般方式讀回 429，改用瀏覽器開，最上面仍是 HCSEC-2026-64。
- GCM：公告寫的修正版 2.1.0.0（IBM Quantum Safe Cryptography Manager）在文件站仍然沒有對應的文件頁；release notes 的網址仍轉到 2.0.0 的文件。
- Concert：3.1.0.4 的 Release date 是 2026-11-30，文件頁 2026-12-22 才更新。安全公告寫的 Protect 3.1.0.5 文件站還沒有說明。
- Bob：兩個 Changelog 頁都只寫到月份（December 2026），沒有發布的日。
- JBoss EAP：知識庫文章 7149700 的頁面今天顯示「Updated on December 22, 2026 at 3:40 PM」，標題仍是 8.1 Update 9.1，改了什麼沒有比對出來，當成無更新。Red Hat Product Errata 最上面仍是 RHBA-2026:120616。
- Rancher / RKE2：SUSE 文件站的 RKE2 頁今天列出 v1.37.4+rke2r1 與 v1.35.12+rke2r1（都是 2026-12-17），這兩版先前已經從 GitHub 發行頁寫過，今天只更新比對紀錄，不算新的更新。GitHub 上的 v1.38.0-rc2（2026-12-21）是候選版本，不算。
- NKP：Nutanix 產品更新頁的文章數從 35 變成 36，但 NKP 的最新一篇仍是 2.19；新增的那一篇是哪個產品沒有找出來。
- Coverity：來源頁有一頁的 Last Updated 今天是 12/21/2026，地端版仍是 2026.9.1；改了哪一段沒有比對出來。
- Black Duck SCA：文件頁第一次開是空白的，重開一次才讀得到，仍是 2026.11.0。
- NeuVector：舊的 SUSE 文件網址仍回 404，讀的是 https://open-docs.neuvector.com/releasenotes/5x ，最新仍是 5.7.0。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：OpenShift Pipelines、OpenShift GitOps、Harbor；無法確認的：JFrog Artifactory（Self-Managed 的發行說明要登入才看得到）。
