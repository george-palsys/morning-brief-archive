# 產品動態｜2026-12-10

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

上一份晨報是 2026-12-09，這一份是那之後的變化。26 項：有更新 3、無更新 21、無法確認 1、無公開來源 1。有更新的 3 項是 OpenShift、Vault、CI/CD；CI/CD 有三個工具更新，各寫一則，所以下面共 5 則。

今天最要緊的是第一則：Red Hat 在 2026-12-08 一次發布 OpenShift 九條版本線的安全更新，裡面有三個 CVSS 9.9 的漏洞，其中兩個是低權限使用者可以把叢集元件的高權限 token 騙到自己的端點。第二則是 HashiCorp 事件的後續，對自建的 Vault 是好消息：原廠確認安裝檔沒有被動過。

### OpenShift：九條版本線同一天發布安全更新（2026-12-08），含三個 CVSS 9.9 的漏洞，低權限使用者可騙走叢集元件的高權限 token

→ [產品頁](../../products/openshift.md)

- 類別：安全公告
- 內容：Red Hat 在 2026-12-08 發布九張 OpenShift Container Platform 的安全更新 errata，Red Hat 的嚴重度都是 Important。
  - RHSA-2026:108005：5.0.4
  - RHSA-2026:108659：4.22.25
  - RHSA-2026:108660：4.21.45
  - RHSA-2026:108661：4.20.49
  - RHSA-2026:108662：4.19.58
  - RHSA-2026:110671：4.18.62
  - RHSA-2026:110673：4.16.77
  - RHSA-2026:110672：4.14.80
  - RHSA-2026:110674：4.12.105
  - 九張都有的 CVE-2026-126533（CVSS 9.9，CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:H）：k8s.io/client-go 的 metadata client 沒有檢查路徑片段。攻擊者建立一個帶有惡意 owner reference 的物件，kube-controller-manager 的垃圾回收器（garbage collector）就會把自己的高權限 service account token 送到攻擊者指定的端點。Red Hat 寫的緩解方法：限制 kube-controller-manager 對外的連線，只允許連到 API server。
  - 九張都有的 CVE-2026-141373（CVSS 9.9，向量同上）：同一個根因，發生在 Operator Lifecycle Manager（OLM）的 catalog-operator。Red Hat 寫的緩解方法：限制 openshift-operator-lifecycle-manager 這個 namespace 對外的連線，只允許連到 API server。
  - 九張都有的 CVE-2026-124275（CVSS 7.6，AV:A/AC:H/PR:H）：kube-apiserver 處理 JSONPath 時有競爭條件。CRD 的 additionalPrinterColumns 用了 range 迭代、又以表格格式（as=Table）查詢時，可能讓攻擊者以 kube-apiserver 的身分執行程式或讓它當掉。攻擊者要先有建立或修改 CRD 的權限。Red Hat 寫的是除了更新之外沒有緩解方法。
  - 只有 5.0.4 多列的 CVE-2026-133354（CVSS 9.9）：OLMv0 的角色聚合（role aggregation）讓擁有 namespace edit 或 admin 權限的租戶，自動取得 operator 自訂資源的聚合權限；在某些 operator 的情境下可以一路提升到 cluster-admin。Red Hat 的說明是新版本預設關閉角色聚合、改用允許清單，並寫「Existing clusters should configure OLMConfig according to the remediation guidance」。這個 CVE 的頁面只列出 5.0 的 RHSA-2026:108005。
  - iThome 2026-12-09 的報導（https://www.ithome.com.tw/news/181154 ）另外寫到，預設關閉角色聚合預計從 OpenShift 5.1 開始。這一句是媒體轉述，我沒有在 Red Hat 的頁面上對到。
  - 另一件沒有變的事：CVE-2026-139281（Linux kernel，Red Hat 評 Critical）仍沒有 OpenShift 的修補 errata，RHCOS 仍列為受影響；RHEL 的 errata 仍是 17 張，和昨天相同。
- 對我們的影響：OpenShift 是我們代理的產品，這一批要排進客戶的修補計畫，而且九條版本線全部都中，不分新舊。
  - 兩個 9.9 的漏洞（CVE-2026-126533、CVE-2026-141373）只需要低權限帳號。多租戶的叢集（開發人員自己有 namespace 權限的那種）風險最高；只有少數管理員能登入的叢集風險低一些，但仍要修。
  - 來不及升級的環境，先照 Red Hat 寫的緩解方法做：把 kube-controller-manager 與 openshift-operator-lifecycle-manager namespace 的對外連線限制到只剩 API server。離線（air-gapped）環境本來就連不出去，token 被送到外部端點的路比較難走通，但叢集內部的端點仍然可以當接收端，不能當成不受影響。
  - 離線環境升級前要先把新的 release 映像鏡射進去，請先確認客戶目前的 z-stream 與升級路徑。
  - 5.0 的客戶多一件事：既有叢集要照 Red Hat 的 remediation guidance 設定 OLMConfig。那份說明的內文我今天沒有打開，設定值請以 Red Hat 的頁面為準。
  - CVE-2026-133354 在 4.x 是否受影響，CVE 頁面上沒有列 4.x 的 errata，我無法確認，不要對客戶說 4.x 不受影響。
- 來源：https://access.redhat.com/errata/RHSA-2026:108005 ；https://access.redhat.com/errata/RHSA-2026:108659 ；https://access.redhat.com/errata/RHSA-2026:108660 ；https://access.redhat.com/errata/RHSA-2026:108661 ；https://access.redhat.com/errata/RHSA-2026:108662 ；https://access.redhat.com/errata/RHSA-2026:110671 ；https://access.redhat.com/errata/RHSA-2026:110673 ；https://access.redhat.com/errata/RHSA-2026:110672 ；https://access.redhat.com/errata/RHSA-2026:110674 ；https://access.redhat.com/security/cve/CVE-2026-126533 ；https://access.redhat.com/security/cve/CVE-2026-141373 ；https://access.redhat.com/security/cve/CVE-2026-124275 ；https://access.redhat.com/security/cve/CVE-2026-133354 。九張 errata 讀的是 Red Hat 的機器可讀版本（CSAF），四個 CVE 讀的是 Red Hat 安全資料 API 的紀錄；errata 網頁本身與 remediation guidance 沒有打開。

### Vault：HCSEC-2026-64 後續，HashiCorp 確認 Vault 安裝檔完整、自建的 Vault 不受影響；HCP Terraform 另外發現未經授權的存取並暫停服務

→ [產品頁](../../products/vault.md)

- 類別：安全公告
- 內容：這是昨天第一則的後續。HashiCorp 的 HCSEC-2026-64 公告在 December 8, 2026（21:49 UTC）與 December 9, 2026（16:13 UTC）各補了一段，公告的 Updated Date 是 December 9, 2026。仍然沒有 CVE 編號，Vault 的版本仍是 2.2.2。
  - 12 月 8 日的更新：惡意活動是在 December 5, 2026 發現的。Signore1 簽章金鑰的調查已經完成，沒有證據顯示金鑰被入侵或被帶走；12 月 4 日到 8 日之間沒有未經授權而成功的發布簽章；原始碼庫的完整性檢查沒有發現被動過；Vault Enterprise 與 Community 版發布檔的完整性已經驗證，沒有問題。調查還在繼續，範圍包含 Terraform provider 與 Vault 的 credential engine。
  - 12 月 9 日的更新：HashiCorp 在 HCP Terraform（以前叫 Terraform Cloud）的環境裡發現未經授權的存取，已經暫停 HCP Terraform 的服務。
  - 同一段寫明：自建與地端的產品（Vault、Terraform、Packer、Boundary、Consul、Nomad）不受這次未經授權存取的影響，不在範圍內；原文是「Vault Self Hosted and Terraform Self Hosted customers are not impacted」。
  - 同一段寫明：releases.hashicorp.com 與 IBM Passport Advantage 上的 Vault、Terraform、Packer、Boundary、Consul、Nomad 發布檔已經驗證為真；HashiCorp 自己維護的 Terraform provider 與 Vault plugin 也已經驗證發布完整性。第三方、社群與合作夥伴的 provider 不經過 HashiCorp 的 CI 與簽章流程，不在驗證範圍內。
  - 12 月 7 日那幾項預防建議（檢查紀錄與入侵指標、Terraform 用 lock file 固定版本、只用官方管道、暫時不要自動升級），12 月 8 日的更新寫仍然有效；12 月 9 日的更新沒有提到要不要解除。
- 對我們的影響：對我們的 Vault 客戶是好消息，但還沒有到可以完全放手的時候。
  - 客戶的 Vault 都是自建的，原廠已經寫明不受影響，從 IBM Passport Advantage 或 releases.hashicorp.com 下載的安裝檔也驗證過。昨天建議「這幾天不要重新下載安裝檔」可以放寬：有需要時可以下載，但照常核對雜湊值與簽章。
  - 「暫時不要自動升級」這一項原廠還沒有說解除，建議再維持幾天，等公告寫明調查結束。
  - 有客戶或同事用 HCP Terraform（雲端版）的，服務目前被原廠暫停，受影響的是那一塊；放在 HCP Terraform 裡的變數與憑證是否外洩，公告還沒有說，原廠寫會個別通知。
  - Vault 的 credential engine 還在調查範圍內，結果出來前先不下定論。
- 來源：https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems/78844 （Updated Date December 9, 2026）。公告全文讀完；新聞媒體的後續報導沒有採用。

### CI/CD/Jenkins：Security Advisory 2026-12-09，12 個外掛共 18 個 CVE，Git client Plugin 有一個 High 的 OS 指令注入

→ [產品頁](../../products/cicd.md)

- 類別：安全公告
- 內容：Jenkins 專案在 2026-12-09 發布 Jenkins Security Advisory 2026-12-09。這一次都是外掛的問題，沒有 Jenkins 本體（core）的漏洞；Jenkins LTS 仍是 2.580.3。18 個 CVE 的編號是 CVE-2026-148490 到 CVE-2026-148507，嚴重度是 1 個 High、14 個 Medium、3 個 Low。
  - 唯一的 High，CVE-2026-148490（SECURITY-4266）：Git client Plugin 6.7.1 與更早的版本，Git Publisher 推送時沒有檢查 remote URL 與 refspec，可以被用來在 agent 上執行作業系統指令；如果工作跑在內建節點（built-in node），就是在 controller 上執行。修正版是 Git client Plugin 6.7.2。
  - Git client Plugin 另有 CVE-2026-148491（Medium，Git LFS 憑證外露），同樣在 6.7.2 修正。
  - Git Plugin：CVE-2026-148492、CVE-2026-148493（都是 Low），修正版 5.11.1。
  - Pipeline: Input Step Plugin：CVE-2026-148494（Low），修正版 569.v0f8e151653c2。
  - Email Extension Plugin：CVE-2026-148495、CVE-2026-148496、CVE-2026-148497、CVE-2026-148498、CVE-2026-148499（都是 Medium），修正版 2038.2044.v80df5262e03a_。
  - GitHub Branch Source Plugin：CVE-2026-148500（Medium，fork 的 pull request 信任判斷），修正版 1989.v8b_98b_d4859b_7。
  - Config File Provider Plugin：CVE-2026-148501（Medium，遮罩），修正版 1016.v45ec4d9795b_c。
  - Generic Webhook Trigger Plugin：CVE-2026-148502（Medium，阻斷服務），修正版 2.5.0。
  - GitLab Branch Source Plugin：CVE-2026-148503（Medium），修正版 751.v1c8069c57e13。
  - MCP Server Plugin：CVE-2026-148504（Medium），修正版 0.202.vdb_1a_a_9cfe7b_1。
  - OpenText Application Automation Tools Plugin：CVE-2026-148505（Medium），修正版 26.4。
  - ORAS Parameters Plugin：CVE-2026-148506（Medium），修正版 57.v51b_175e3db_c9。
  - ORAS Artifact Manager Plugin：CVE-2026-148507（Medium），修正版 25.v7ccd50b_f8895。
- 對我們的影響：我們在 CI/CD 的 POC 與交付裡常用 Jenkins，Git client Plugin 與 Git Plugin 幾乎每一套 Jenkins 都有裝，這一則要處理。
  - 先升 Git client Plugin 到 6.7.2。能設定工作內容的人就能利用這個漏洞，所以開放給多個團隊自己建工作的 Jenkins 優先。
  - 仍在內建節點上跑建置的環境風險最高，因為指令會直接在 controller 上執行；這也是把建置移到 agent 的好理由。
  - 離線環境的外掛要手動下載 .hpi 檔再匯入，請連同相依的外掛一起確認版本。
  - 其餘 11 個外掛照客戶實際安裝的清單對一次即可，沒裝的不用管。
- 來源：https://www.jenkins.io/security/advisory/2026-12-09/ （2026-12-09）。公告全文讀完。

### CI/CD/Azure DevOps：Azure DevOps Server Patch 10（December 8, 2026），Search 加上驗證，裝完要重新設定 Search

→ [產品頁](../../products/cicd.md)

- 類別：修補
- 內容：Microsoft 在 December 8, 2026 發布 Azure DevOps Server Patch 10。
  - 內容有安全性修正，並替 Search 加上 X-Pack 驗證。release notes 寫明，在這之前 Search 的網址不需要帳號密碼就連得到。
  - 裝完之後必須做的事：重新設定 Search。release notes 給的做法是先執行 `.\Configure-TFSSearch.ps1 -Operation remove`，再帶帳號密碼重新執行設定；或是用設定精靈重做。
  - 另外修正了 Code Search 搜尋結果的問題。
- 對我們的影響：自建 Azure DevOps Server 並啟用 Search 的客戶要排這一版。重點不只是裝修補，裝完沒有重新設定 Search 的話，驗證不會生效。Search 與主機分開安裝的環境，兩邊都要處理。沒有啟用 Search 的客戶，照一般修補節奏即可。
- 來源：https://learn.microsoft.com/en-us/azure/devops/server/release-notes/azuredevopsserver?view=azure-devops （Release Date December 8, 2026）。讀了 Patch 10 這一段；這一版修的安全性問題對應哪些 CVE，release notes 這一段沒有列。

### CI/CD/Sonatype Nexus Repository：3.98.4（December 8, 2026）加強 proxy 請求的安全檢查，3.98.5（December 9, 2026）修正 Conda 套件問題

→ [產品頁](../../products/cicd.md)

- 類別：修補
- 內容：Sonatype 在 3.98 這條版本線連出兩個修補版；最新的版本線仍是 3.99.1，沒有變。
  - 3.98.4（December 8, 2026）：NEXUS-56101，release notes 的原文是「Improved security checks for proxy requests to help protect internal network resources」。
  - 3.98.5（December 9, 2026）：NEXUS-57421，修正版本號裡有 `+` 的 Conda 套件問題。
- 對我們的影響：不急。還停在 3.98 線、又有設 proxy repository 的客戶，建議升到 3.98.5 或直接到 3.99.1。3.98.4 那一項從文字看是防止 proxy 功能被用來連內部網路的資源，但 Sonatype 沒有給 CVE 編號，也沒有寫嚴重度，不要對客戶說成已知漏洞。
- 來源：https://help.sonatype.com/en/sonatype-nexus-repository-3-98-0-release-notes.html （3.98.5 的日期是 December 9, 2026）。讀了 3.98.4 與 3.98.5 兩段。

#### 今日無更新

21 項，名單與各產品目前的版本見 [26 項產品現況](../../products/README.md)。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。GitHub 上的部署用 Helm chart（codedx/srm-k8s）最新仍是 v1.91.0（2026-11-17），但那只是部署工具的版本，不能代表產品本身有沒有更新。

以下是個別來源或個別項目沒能確認，或有變動但不算產品更新，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- OpenShift：九張 errata 讀的是機器可讀版本，errata 網頁與 CVE-2026-133354 的 remediation guidance 沒有打開；CVE-2026-133354 在 4.x 是否受影響無法確認（見上面第一則）。
- WebSphere Application Server：IBM 安全公告查詢裡，968 筆公告的發布日期欄位全部變成 2026-12-07，公告編號與順序都沒有變，最上面仍是 node/7298902。這是 IBM 那邊整批改了日期欄位，不是新公告，當成無更新，比對紀錄的日期維持 2026-12-01。
- WebSphere Liberty：和 WebSphere Application Server 同一個現象，最上面仍是 node/7298902，Liberty 最新仍是 26.0.0.11，當成無更新。
- CI/CD/GitHub Actions：GitHub Changelog 在 2026-12-08 有一則「Secret scanning for GitHub Actions workflow logs is generally available」，但 GitHub 把它歸在 Application Security，不是 Actions 的標籤。照我們比對 Actions 標籤的做法當成無更新，Actions 標籤最新仍是 2026-12-02 那一則；這一則寫在這裡讓你知道。
- Rancher / RKE2：文件站的安全公告頁表格仍是空的（連續七天），改用 rancher/rancher 的 GitHub Security Advisories 比對，沒有新公告。v2.16.0 的 release notes 網址仍回 404，是否已正式 GA 無法確認。
- JBoss EAP：Customer Portal 的 release notes 文章需要訂閱，沒有讀；用 Red Hat Product Errata 與文件站的版本選單比對。
- NeuVector：舊的 SUSE 文件網址仍回 404，讀的是 https://open-docs.neuvector.com/releasenotes/5x ，最新仍是 5.7.0。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：Jenkins、Azure DevOps、Sonatype Nexus Repository；無法確認的：無。
