# 產品動態｜2026-12-14

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

上一份晨報是 2026-12-13，這一份是那之後的變化。26 項：有更新 0、無更新 23、無法確認 2、無公開來源 1。

今天沒有任何一項產品有新版本、新的安全公告或終止支援公告。各來源都重新打開過，除了 JFrog Artifactory 之外，最新一筆都和上一份晨報（2026-12-13 02:10 蒐集）相同；有變動但不算產品更新的來源寫在下面「今日無法確認」的第二份清單。

無法確認比昨天多 1 項，是 CI/CD。原因是 12 個工具裡的 JFrog Artifactory：JFrog 把發行說明改版，自行安裝版（Self-Managed）的版本資訊搬到要登入的入口，公開頁面上已經看不到版號。依規格，CI/CD 只要有一個工具無法確認、又沒有任何工具有更新，整項就列為無法確認。其餘 11 個工具今天都確認過，沒有更新。

#### 今日無更新

23 項，名單與各產品目前的版本見 [26 項產品現況](../../products/README.md)。

#### 今日無法確認

2 項：

- Software Risk Manager (SRM)：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。沒有嘗試登入。
- CI/CD：JFrog Artifactory 無法確認，其餘 11 個工具無更新。原本的發行說明網址 https://docs.jfrog.com/releases/docs/artifactory-release-notes 今天轉到新的入口頁 https://docs.jfrog.com/release-info/docs/get-started-with-release-notes ，頁面寫 Self-Managed 的版本資訊、已知問題與終止支援資訊放在「Authenticated Release Notes (Login required)」，點進去是 JFrog 的登入頁。沒有嘗試登入。最後一次讀到的是 2026-12-13 的 Self-managed 7.173.27。JFrog 自己的安全公告頁（https://docs.jfrog.com/release-info/docs/jfrog-security-advisories ）仍然公開，今天第一次讀，最上面一筆是 CVE-2026-82329（28 Aug 2026），只建立基準。

以下是個別來源或個別項目沒能確認，或有變動但不算產品更新，所屬產品的當天狀態不受影響，不算在上面的 2 項裡：

- JBCS httpd：Red Hat Product Errata 的 JBCS 篩選最上面仍是 RHSA-2026:106969，CVE-2026-137827 還沒有 JBCS 的 errata，當成無更新。Red Hat 的 CVE-2026-137827 頁面今天沒有重新打開。
- OpenShift：Red Hat Security Bulletins 的清單和昨天相同，最上面仍是 RHSB-2026-022；公告頁的內文今天讀了兩次都沒有讀到文字，沒有逐字比對有沒有再修訂，依清單當成無更新。
- NKP：Nutanix 安全公告清單最上面幾筆和昨天相同（#0066、#0061、#0063、#0069、#0067、#0060）；#0066、#0069、#0060、#0061 的 PDF 重新下載，轉成文字後和昨天完全相同，當成無更新。#0063 與 #0067 清單寫的對象不是 NKP，PDF 沒有讀。
- CI/CD/GitHub Actions：GitHub changelog 12 月 12 日的新項目都是 GitHub Copilot 的（只讀了標題），沒有 Actions 的新項目，當成無更新。
- CI/CD/OpenShift GitOps：文件站入口今天仍轉到 1.22 的文件，errata 沒有新的，當成無更新。
- CI/CD/OpenShift Pipelines：文件站入口今天仍轉到 1.23 的文件，errata 沒有新的，當成無更新。
- Rancher / RKE2：文件站的安全公告頁表格仍是空的（連續十一天），改用 rancher/rancher 的 GitHub Security Advisories 比對，沒有新公告。v2.16.0 的 release notes 網址今天沒有重新確認，是否已正式 GA 無法確認。
- NeuVector：舊的 SUSE 文件網址仍回 404，讀的是 https://open-docs.neuvector.com/releasenotes/5x ，最新仍是 5.7.0。
- Confluent Platform：安全公告頁用一般方式讀回 403，改用瀏覽器開，清單最上面一筆和昨天相同。
- Vault：HashiCorp 的 Security at HashiCorp 頁用一般方式讀回 429，改用瀏覽器開得起來；這一頁本來就沒有可比對的清單。安全公告清單最上面仍是 HCSEC-2026-64。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：無；無法確認的：JFrog Artifactory（Self-Managed 的發行說明改成要登入才看得到）。
