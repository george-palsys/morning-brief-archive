# 產品動態｜2026-12-15

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

上一份晨報是 2026-12-14，這一份是那之後的變化。26 項：有更新 3、無更新 21、無法確認 1、無公開來源 1。有更新的 3 項是 OpenShift、CI/CD（Tekton）、Palsys One，各寫一則，共 3 則。

今天最要緊的是第一則。Red Hat 在 2026-12-14 一次發布七份 OpenShift 的安全公告，5.0.5、4.22.26、4.20.50、4.19.59 四個修補版都是 Important；RHSB-2026-022 講的 CVE-2026-133354 出現在 4.22.26、4.20.50、4.19.59 的 CVE 清單裡，5.0.5 的清單裡沒有。第二則是 Tekton 的五個 LTS 修補版。第三則是 HCL AppScan on Cloud 把 SAST 的 AI 分析改成預設開啟，並移除 `-aisast` 旗標，會影響用到這個旗標的 CI/CD 腳本。

CI/CD 昨天列為無法確認，今天因為 Tekton 有更新，整項列為有更新；JFrog Artifactory 仍然讀不到 Self-Managed 的版號，寫在第二則與最下面的各工具狀態裡。

### OpenShift：Red Hat 在 2026-12-14 發布 5.0.5、4.22.26、4.20.50、4.19.59 四個修補版與 4.21.46 的 extras；4.22.26、4.20.50、4.19.59 的 CVE 清單裡有 RHSB-2026-022 的 CVE-2026-133354

→ [產品頁](../../products/openshift.md)

- 類別：新版本與安全公告
- 內容：
  - Red Hat Product Errata 在 2026-12-14 一次發布七份 OpenShift Container Platform 的安全公告（RHSA），下面逐份列出。上一次讀到的最新版本是 5.0.4、4.22.25、4.21.45、4.20.49、4.19.58。
  - RHSA-2026:113676：OpenShift Container Platform 5.0.5 bug fix and security update，Important。CVE 清單：CVE-2026-116591、CVE-2026-139996、CVE-2026-140094、CVE-2026-19706、CVE-2026-33814、CVE-2026-78660。對應的 RPM 公告是 RHSA-2026:113674。
  - RHSA-2026:113677：OpenShift Container Platform 5.0.5 security and extras update，Moderate。CVE 清單：CVE-2026-84503（ansible-core 的參數注入，可能導致遠端執行程式）。
  - RHSA-2026:113671：OpenShift Container Platform 4.22.26 bug fix and security update，Important。CVE 清單共 11 個：CVE-2026-116591、CVE-2026-133354、CVE-2026-140094、CVE-2026-19706、CVE-2026-33814、CVE-2026-56866、CVE-2026-78659、CVE-2026-78660、CVE-2026-94439、CVE-2026-94448、CVE-2026-97030。對應的 RPM 公告是 RHSA-2026:113669。
  - RHSA-2026:113672：OpenShift Container Platform 4.22.26 security and extras update，Important。CVE 清單：CVE-2026-33814、CVE-2026-78659、CVE-2026-84503。
  - RHSA-2026:113697：OpenShift Container Platform 4.21.46 security and extras update，Important。CVE 清單：CVE-2026-33814、CVE-2026-84503。4.21.46 本體的「bug fix and security update」今天在清單裡沒有看到，只有 extras 這一份。
  - RHSA-2026:113687：OpenShift Container Platform 4.20.50 bug fix and security update，Important。CVE 清單共 17 個：CVE-2026-114605、CVE-2026-116591、CVE-2026-133354、CVE-2026-140094、CVE-2026-19706、CVE-2026-33814、CVE-2026-42997、CVE-2026-56866、CVE-2026-78663、CVE-2026-78667、CVE-2026-78669、CVE-2026-94439、CVE-2026-94440、CVE-2026-94448、CVE-2026-97030、CVE-2026-97031、CVE-2026-97032。對應的 RPM 公告是 RHSA-2026:113685。
  - RHSA-2026:113701：OpenShift Container Platform 4.19.59 bug fix and security update，Important。CVE 清單共 13 個：CVE-2026-114605、CVE-2026-116591、CVE-2026-133354、CVE-2026-140094、CVE-2026-19706、CVE-2026-33814、CVE-2026-35469、CVE-2026-39829、CVE-2026-42997、CVE-2026-78663、CVE-2026-78667、CVE-2026-94448、CVE-2026-97032。對應的 RPM 公告是 RHSA-2026:113699。
  - 和 RHSB-2026-022 的關係：那份公告講的 OLM 角色聚合問題，CVE 編號是 CVE-2026-133354。這個編號出現在 4.22.26、4.20.50、4.19.59 的 CVE 清單裡，5.0.5 的清單裡沒有。RHSB-2026-022 的公告頁今天仍然沒有列 errata 編號，仍寫更新到修正版「as it becomes available for your channel」，而且只做更新不會修好既有的叢集，OLMConfig 的緩解設定仍然要套。
  - 各份公告都寫 release notes「will be updated shortly」；文件站的 release notes 今天沒有重新讀。
  - 同一天另有五份不是 z-stream 的 RHBA：RHBA-2026:114095（5.0 的 openperouter-operator）、RHBA-2026:113994（5.1 的 dpdk-base）、RHBA-2026:113992（4.14 的 dpdk-base）、RHBA-2026:113972（4.22 的 dpdk-base）、RHBA-2026:114192（RHEL-8 Middleware Containers）。
- 對我們的影響：客戶的 OpenShift 4.19、4.20、4.22 與 5.0 今天都有新的修補版，等級是 Important。
  - 在 4.22、4.20、4.19 的客戶：這一版的 CVE 清單裡有 RHSB-2026-022 的 CVE-2026-133354，可以排進更新計畫；更新之後 OLMConfig 的緩解設定仍然要套，這一點公告頁沒有改。
  - 在 5.0 的客戶：5.0.5 的清單裡沒有 CVE-2026-133354，RHSB-2026-022 的處理維持先套緩解設定。
  - 在 4.21 的客戶：今天只看到 extras 的公告，4.21.46 本體的公告還沒看到，明天再看。
  - 離線安裝的客戶：可以開始準備鏡像同步，實際的映像檔版本以各份公告與 release notes 為準。
- 來源：https://access.redhat.com/errata/RHSA-2026:113676 （2026-12-14）。其餘六份的網址是把最後的編號換成各自的 RHSA 編號。讀的是 Red Hat Product Errata 的清單，以及各份公告的類型、嚴重度、CVE 清單與說明；每個 CVE 修的是哪個元件沒有逐一查，修補版今天沒有實際安裝。

### CI/CD/Tekton：tektoncd/pipeline 在 2026-12-14 發布五個 LTS 修補版，v1.15.7 與 v1.12.5 修了 resolvers 基底映像檔裡 libcurl 的四個 CVE

→ [產品頁](../../products/cicd.md)

- 類別：新版本
- 內容：
  - tektoncd/pipeline 的 GitHub Releases 在 2026-12-14 同時發布五個版本：v1.18.1、v1.15.7、v1.12.5、v1.9.11、v1.6.10，都標示為 LTS 線的修補版。
  - v1.15.7：release notes 寫「Fix critical libcurl CVEs in resolvers base image (#11077)」，列出 CVE-2026-8927、CVE-2026-8926、CVE-2026-11856、CVE-2026-9079；做法是把 tini-git 的映像檔摘要更新到 Alpine 3.24。
  - v1.12.5：同一項 libcurl 修正（#11078）。
  - v1.18.1、v1.9.11、v1.6.10：release notes 只列相依套件的版本更新。
  - 最新的 minor 版仍是 v1.19.0（2026-11-30），今天沒有新的 minor 版。tektoncd/pipeline 的 GitHub Security Advisories 沒有新公告，最上面仍是 GHSA-wjxp-xrpv-xpff。
  - 其餘工具今天都確認過、沒有更新：Jenkins（LTS 2.580.3）、GitLab（19.6.3）、GitHub Actions（actions/runner v2.339.0）、Azure DevOps（Server Patch 10）、OpenShift Pipelines（errata 最新仍是 1.24.4 與 1.23.5）、Argo CD（v3.6.6）、OpenShift GitOps（errata 最新仍是 1.22.6）、Flux（v2.10.2）、Harbor（v2.15.5 與 v2.16.0）、Sonatype Nexus Repository（3.99.2）。
  - JFrog Artifactory 仍然無法確認：Self-Managed 的發行說明要登入才看得到，沒有嘗試登入；公開的 JFrog Security Advisories 最上面一筆仍是 CVE-2026-82329。
- 對我們的影響：這是上游 Tekton 的修補，影響的是自己安裝上游 Tekton Pipelines 的客戶：在 v1.15 與 v1.12 這兩條 LTS 線上的，可以排更新到 v1.15.7 或 v1.12.5。用 Red Hat OpenShift Pipelines 的客戶不是直接用這些版本，要等 Red Hat 自己的 errata；OpenShift Pipelines 今天沒有新的 errata。這四個 libcurl 的 CVE 在 Tekton 裡能不能被利用，release notes 沒有寫。
- 來源：https://github.com/tektoncd/pipeline/releases （2026-12-14）。讀了五個版本的 release notes；四個 libcurl CVE 的內容沒有逐一查，修補版今天沒有實際安裝。

### Palsys One：HCL AppScan on Cloud「New on December 14, 2026」，SAST 的 AI 分析改成平台預設開啟，`appscan queue_analysis` 的 `-aisast` 旗標已移除

→ [產品頁](../../products/palsys-one.md)

- 類別：新版本
- 內容：
  - HCL AppScan on Cloud 的 What's new 頁面最上面多了「New on December 14, 2026」，上一次讀到的最上面一筆是「New on December 10, 2026」。
  - Static analysis client 更新到 8.0.1768。
  - SAST 掃描的 AI 分析現在在 AppScan on Cloud 平台上預設開啟。`appscan queue_analysis` 的 `-aisast` 旗標不再需要，而且已經移除。
  - 另有規則的更新，頁面沒有逐條列出。
  - AppScan 360° 的 What's new 頁面今天沒有變動，仍是 2.2.0。
- 對我們的影響：Palsys One 的底層是 HCL AppScan 的雲端掃描。有兩件事要留意：第一，客戶的 CI/CD 腳本如果呼叫 `appscan queue_analysis` 時帶了 `-aisast`，換到新版 client 之後這個旗標已經不存在，腳本可能會出錯，要先檢查再升級 client，實際的錯誤訊息今天沒有測。第二，AI 分析變成預設開啟，金融業與公部門客戶如果對「程式碼掃描結果是否經過 AI 處理」有規定，要先讓他們知道；頁面這一段沒有寫怎麼關掉。
- 來源：https://help.hcl-software.com/appscan/ASoC/appseccloud_whats_new_cm.html （New on December 14, 2026）。讀了這一筆的全部內容；新版 client 今天沒有實際安裝，`-aisast` 移除後的行為沒有測。

#### 今日無更新

21 項，名單與各產品目前的版本見 [26 項產品現況](../../products/README.md)。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。沒有嘗試登入。

以下是個別來源或個別項目沒能確認，或有變動但不算產品更新，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- OpenShift：4.21.46 本體的公告今天在清單裡沒有看到；文件站的 release notes 今天沒有重新讀；RHSB-2026-022 公告頁的修訂時間今天沒有讀到。
- CI/CD：JFrog Artifactory 的 Self-Managed 版號讀不到（要登入，沒有嘗試登入）；四個 libcurl CVE 在 Tekton 裡能不能被利用，release notes 沒有寫。
- Palsys One：新版 client 今天沒有實際安裝，腳本帶 `-aisast` 時會出現什麼錯誤沒有測；AI 分析能不能關掉，頁面這一段沒有寫。
- WebSphere Application Server、WebSphere Liberty：IBM 的 Recommended updates 頁（https://www.ibm.com/support/pages/node/715553 ）的 Modified 日期由 2026-11-30 變成 2026-12-14，但各版本的內容和上一次讀到的相同，26.0.0.12、9.0.5.30、8.5.5.32 的預計日期仍是 TBD，當成無更新。
- Coverity：Polaris 更新頁「December 2026」那一筆，頁面的 Last Updated 由 12/11/2026 變成 12/14/2026，看不出是哪一項內容改了；Coverity 最新仍是 2026.9.1，當成無更新。
- JBCS httpd：Red Hat Product Errata 的 JBCS 篩選最上面仍是 RHSA-2026:106969，CVE-2026-137827 還沒有 JBCS 的 errata，當成無更新。Red Hat 的 CVE-2026-137827 頁面今天沒有重新打開。
- NKP：Nutanix 安全公告清單最上面幾筆和昨天相同（#0066、#0061、#0063、#0069），當成無更新。各份 PDF 今天沒有重新下載比對。
- CI/CD/GitHub Actions：GitHub changelog 最上面的新項目都是 GitHub Copilot 的，沒有 Actions 的新項目，當成無更新。
- CI/CD/OpenShift GitOps：文件站入口今天仍轉到 1.22 的文件，errata 沒有新的，當成無更新。
- CI/CD/OpenShift Pipelines：文件站入口今天仍轉到 1.23 的文件，errata 沒有新的，當成無更新。
- Rancher / RKE2：文件站的安全公告頁表格仍是空的（連續十二天），改用 rancher/rancher 的 GitHub Security Advisories 比對，沒有新公告。v2.16.0 的 release notes 網址今天沒有重新確認，是否已正式 GA 無法確認。
- NeuVector：舊的 SUSE 文件網址仍回 404，讀的是 https://open-docs.neuvector.com/releasenotes/5x ，最新仍是 5.7.0。
- Confluent Platform：安全公告頁用一般方式讀回 403，改用瀏覽器開，清單最上面一筆和昨天相同。
- Vault：HashiCorp 的 Security at HashiCorp 頁用一般方式讀回 429，改用瀏覽器開得起來；這一頁本來就沒有可比對的清單。安全公告清單最上面仍是 HCSEC-2026-64。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：Tekton；無法確認的：JFrog Artifactory（Self-Managed 的發行說明要登入才看得到）。
