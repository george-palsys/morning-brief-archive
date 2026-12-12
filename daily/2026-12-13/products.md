# 產品動態｜2026-12-13

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

上一份晨報是 2026-12-12，這一份是那之後的變化。26 項：有更新 4、無更新 20、無法確認 1、無公開來源 1。有更新的 4 項是 OpenShift、Turbonomic、Vault、NKP，各寫一則，共 4 則，四則都是既有安全公告的修訂或新公告，沒有新版本。

今天最要緊的是第四則。Nutanix 在 December 11, 2026 新發安全公告 #0069（CVE-2026-139281），NKP 2.18、2.19 受影響，修正版還沒公布，可以先做的是在外圍防火牆擋外部 IPv6 流量；同一天 #0066（NGINX）修訂後 NKP 仍沒有修正版。第一則是 OpenShift：RHSB-2026-022 再修訂，多了九個 Operator 的對照表，代管服務改寫成不受影響。第二則是昨天 Turbonomic 公告的修訂，IBM Concert Optimize 3.0.0 到 3.0.4 也列入受影響。第三則是 HashiCorp 的事件更新：HCP Terraform 遭未經授權存取，自行安裝的 Vault 仍寫不受影響。

### OpenShift：RHSB-2026-022 在 December 11, 2026 再修訂，直接受影響的是 OpenShift Container Platform 5 與 4，代管服務改寫成不受影響，新增九個 Operator 的對照表；OpenShift 4 的修正版仍沒有日期

→ [產品頁](../../products/openshift.md)

- 類別：安全公告
- 內容：
  - Red Hat Security Bulletin RHSB-2026-022 的頁面今天寫「Updated December 11, 2026, 19:04」，上一次讀到的是 December 10, 2026, 18:34。
  - 直接受影響的產品：Red Hat OpenShift Container Platform 5 與 4。
  - 代管服務：今天的頁面寫 OpenShift Dedicated、ROSA、ARO「are not affected」。2026-12-11 讀到的版本曾把 ROSA 與 ARO 列在受影響，今天的寫法不同，以今天的頁面為準。
  - 新增「Operator Exposure at a Glance」對照表，共九個 Operator，各自對應一篇 KCS 文章：Red Hat Advanced Cluster Security for Kubernetes（CVE-2026-127925，KCS 7151037）；OpenShift Virtualization SSP（CVE-2026-123146，KCS 7151056）；Cluster Observability Operator（KCS 7151109）；Migration Toolkit for Virtualization（CVE-2026-124957，KCS 7151064）；Self Node Remediation（KCS 7151060）；Fence Agents Remediation（KCS 7151091）；Machine Deletion Remediation（KCS 7151092）；Storage-Based Remediation（KCS 7151093）；Kiali（KCS 7151090）。
  - 緩解：套用 OLMConfig（apiVersion `operators.coreos.com/v1`、kind `OLMConfig`、name `cluster`），把 `spec.features.roleAggregation.disable` 設成 `true`。頁面寫代管服務上沒有這個設定可用。
  - 修正：頁面寫更新到修正版「as it becomes available for your channel」，並寫明只做更新不會修好既有的叢集，緩解設定仍然要套。頁面上沒有 errata 編號，OpenShift 4 的修正日期沒有寫。
  - OpenShift 的版本沒有變，最新仍是 5.0.4；Red Hat Product Errata 的 OpenShift 篩選最上面仍是 RHBA-2026:113076（2026-12-10）。
- 對我們的影響：客戶的 OpenShift 4 與 5 都在範圍內。可以先請客戶對照九個 Operator 的清單，看自己的叢集裝了哪幾個，再照各自的 KCS 文章評估；OLMConfig 的緩解設定不用等修正版就能套，套之前先在測試叢集確認對現有 Operator 的影響。離線安裝的客戶要等修正版的 errata 出來後才能排鏡像同步，目前還沒有日期。
- 來源：https://access.redhat.com/security/vulnerabilities/RHSB-2026-022 （Updated December 11, 2026）。讀了今天頁面上的受影響產品、Operator 對照表與緩解段落；九篇 KCS 文章沒有逐篇打開，OLMConfig 今天沒有實際套用。

### Turbonomic：IBM 在 12 December 2026 修訂 NGINX 安全公告，把 IBM Concert Optimize 3.0.0 到 3.0.4 列入受影響；修正方式不變，仍是 8.21.5.1 修補

→ [產品頁](../../products/turbonomic.md)

- 類別：安全公告
- 內容：
  - 這是 2026-12-12 晨報第一則的後續。IBM 安全公告 node/7300048 的 Change History 新增一筆「12 Dec 2026: Clarify IBM Concert Optimize applicability」。
  - 標題改成「IBM Turbonomic and IBM Concert Optimize are affected by NGINX vulnerabilities…」。
  - 受影響版本現在列兩項：IBM Turbonomic On-Prem 8.0.0 - 8.21.5；IBM Concert Optimize 3.0.0 - 3.0.4。
  - 修正：Turbonomic 先升到 8.21.5，再套 Turbonomic patch 8.21.5.1。Concert Optimize 先升到 IBM Concert 與 IBM Concert Optimize 3.0.4，再套同一個 Turbonomic patch 8.21.5.1。
  - 四個 CVE 與分數沒有變：CVE-2026-123633、CVE-2026-123634、CVE-2026-123007、CVE-2026-113425，CVSS 都是 8.1（CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H），評分來源寫的是 F5。
  - 離線環境的做法沒有變：用 8.21.5.1 的 ISO 逐步做離線更新。
  - Turbonomic 的版本沒有變，仍是 8.21.5。
- 對我們的影響：昨天已經建議通知所有 Turbonomic On-Prem 8.x 的客戶，今天多一類：裝了 IBM Concert Optimize 3.0.0 到 3.0.4 的客戶也要通知，修補用的是同一個 8.21.5.1。Concert 產品本身的來源今天沒有變動，這次的修訂只寫在 Turbonomic 的公告裡，Concert 的客戶不一定會注意到。
- 來源：https://www.ibm.com/support/pages/node/7300048 （Modified 12 December 2026）。讀了公告全文與 Change History；今天沒有實際執行修補。

### Vault：HashiCorp 更新 HCSEC-2026-64（December 11, 2026），HCP Terraform 遭未經授權存取、少數客戶受影響；自行安裝的 Vault 仍寫不受影響

→ [產品頁](../../products/vault.md)

- 類別：安全公告
- 內容：
  - HashiCorp 的安全公告 HCSEC-2026-64 標題改成「(Updated: December 11, 2026)」，新增一段 Dec 11, 2026 18:25 UTC 的更新。上一次讀到的是 December 9, 2026 的版本。
  - 新的內容：HCP Terraform 的環境裡發生未經授權的存取；公告寫「A small subset of customers have been impacted, and we have notified those customers directly」。
  - HCP Terraform 的服務在加強防護期間維持暫停，調查還在進行。
  - December 9 的內容仍在：自行安裝（self-managed、on-prem）的 Vault、Terraform、Packer、Boundary、Consul、Nomad 不受影響；releases.hashicorp.com 與 IBM Passport Advantage 上的發行檔經過查驗是真的。
  - The Hacker News 2026-12-12 的報導補充：HCP Terraform 從星期三起離線，恢復日期沒有公布；公告沒有說被存取的是哪些資料；12 月 7 日那份公告給的預防建議仍有效，包括檢查活動紀錄、用 lock file 固定 Terraform 相依套件、暫停自動升級。
  - Vault 的版本沒有變，仍是 2.2.2。
- 對我們的影響：我們代理的是自行安裝的 Vault，公告仍寫不受影響，客戶不需要因為這次更新做額外的動作。兩件事可以先準備：客戶問到時，說明受影響的是 HashiCorp 代管的 HCP Terraform，不是地端的 Vault；「暫停自動升級」的建議還沒有解除，近期要升級 Vault 的客戶，安裝檔照原本的做法從 IBM Passport Advantage 或 releases.hashicorp.com 取得並核對檢查碼。
- 來源：https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-11-2026/78844 （Updated December 11, 2026）；https://thehackernews.com/2026/12/hashicorp-confirms-hcp-terraform-breach.html （2026-12-12）。公告與報導都讀了；HashiCorp 的事件狀態頁與 Aikido 的分析沒有打開。

### NKP：Nutanix 新發安全公告 #0069（CVE-2026-139281 ConntrackFrag6，NKP 2.18、2.19 受影響、修正版待公布）；#0066（NGINX）修訂到 Version 1.1，NKP 仍沒有修正版

→ [產品頁](../../products/nkp.md)

- 類別：安全公告
- 內容：
  - Nutanix 的安全公告清單今天最上面是 #0066（Critical，Dec 12, 2026），另外有四筆 Dec 11, 2026 的：#0069（Critical，新編號）、#0060（Critical）、#0067（High）、以及昨天已經寫過的 #0061 與 #0063。#0066、#0069、#0060 的 PDF 今天讀了；#0061 的 PDF 和昨天逐行比對，內容相同。
  - #0069「Investigation and BreakFix Guidance for CVE-2026-139281 ConntrackFrag6」：Published December 11, 2026，Version 1.0，下一次更新預定 December 17, 2026。Linux 核心 Netfilter 重組 IPv6 分段時的偏移值被截斷，遠端、不需登入的攻擊者可能繞過有狀態防火牆的規則。向量是 CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N。
  - #0069 的分數寫法前後不一：頁首寫 CVSS 3.1: 9.8 (Critical)，摘要內文寫 CVSS 3.1 9.1 Critical。兩個都照抄，沒有另外查證哪一個對。
  - #0069 的 NKP 那一列：受影響的是 NKP 2.18、NKP 2.19（2.16.x 以下已 EOM）；Workaround 寫「Under investigation, Block IPv6」，註腳說明在外圍防火牆擋掉外部 IPv6 流量可以緩解外部攻擊，但擋不住來自叢集內不受信任的 VM 或容器的橫向攻擊；修正寫「Fix Version and Release Date Pending」。其餘產品（AOS、Prism Central、AHV 等）大多寫 Under Investigation。
  - #0066（NGINX 的 CVE-2026-123007、CVE-2026-123633；CVSS 4.0 是 9.2、CVSS 3.1 是 8.1）：修訂到 Version 1.1，Last Updated December 11, 2026，下一次更新預定 December 17, 2026。修訂紀錄寫的是加上 Foundation Central 與 NAI 的修正版與日期（FC 1.11.1.1 於 December 2 2026 發布、FC 2.3.0.2 於 December 7 2026 發布）。NKP 2.17.x、2.18.x、2.19.x 仍列為受影響，Workaround 由上一版的「Under Investigation」改成「No Workaround Available」。
  - #0060（eMudhra 中繼憑證；CVE-2026-91403、CVE-2026-114820、CVE-2026-114406、CVE-2026-111943）：修訂到 Version 1.5（Dec 11, 2026），修訂紀錄寫的是補上 Nutanix Files、Foundations/Foundation Central、NCC、NC2、Data Lens 的修正資訊，沒有提到 NKP。NKP 2.17.x、2.18.x、2.19.x 仍列在受影響。
  - #0067（High，Dec 11, 2026）：清單寫的對象是 AHV、AOS、Prism Central，沒有列 NKP，PDF 沒有讀。
  - NKP 的版本：Nutanix Community 的產品更新頁最新仍是 2.19（2026-10-20）。
- 對我們的影響：用 NKP 的客戶現在同時有三份公告還沒有 NKP 的修正版：#0069（ConntrackFrag6）、#0066（NGINX）與 #0062（TCP Ghost，昨天寫過）。#0069 可以先做的是在外圍防火牆擋掉外部 IPv6 流量；沒有使用 IPv6 的環境先確認節點上 IPv6 是不是真的關著。#0066 寫沒有 workaround，只能等修正版，這段期間限制能連到 NKP 管理介面與 ingress 的網路來源。Nutanix 預定 December 17, 2026 再更新這兩份公告。
- 來源：https://portal.nutanix.com/page/security/security-advisories/list （清單，2026-12-12）；https://download.nutanix.com/alerts/Security_Advisory_0069.pdf （Version 1.0，December 11, 2026）；https://download.nutanix.com/alerts/Security_Advisory_0066.pdf （Version 1.1）；https://download.nutanix.com/alerts/Security_Advisory_0060.pdf （Version 1.5）。三份 PDF 都讀了。

#### 今日無更新

20 項，名單與各產品目前的版本見 [26 項產品現況](../../products/README.md)。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。沒有嘗試登入。

以下是個別來源或個別項目沒能確認，或有變動但不算產品更新，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- OpenShift：九篇 KCS 文章沒有逐篇打開；OLMConfig 緩解今天沒有實際套用；OpenShift 4 與 5 修正版的 errata 編號與日期頁面沒有寫。
- Vault：「暫時不要自動升級」的建議是否解除，公告仍沒有寫；被存取的資料範圍公告沒有說明。
- NKP：PDF 的表格轉成文字後欄位對應有一部分不能確定：#0066 與 #0060 裡 NKP 那一列的修正欄判讀為「Fix Version and Release Date Pending」，依據是修訂紀錄沒有提到 NKP；#0066 的表格另外出現 NKP 2.16.x，是受影響還是 EOM 註記無法確定；#0067 的 PDF 沒有讀。
- JBCS httpd：Red Hat 的 CVE-2026-137827 頁面仍把 JBCS 的 httpd 與 mod_http2 列為受影響，還沒有對應的 errata；Red Hat Product Errata 的 JBCS 篩選最上面仍是 RHSA-2026:106969，當成無更新，內容寫在今天 [CVE 重大新聞](cve.md) 第一則。
- Concert：Turbonomic 的安全公告修訂後把 IBM Concert Optimize 3.0.0 到 3.0.4 列入受影響，但 Concert 自己的 IBM 安全公告查詢最上面仍是 node/7299963 與 node/7299870，當成無更新，內容寫在上面第二則。
- Coverity：Polaris 更新頁「December 2026」那一筆，頁面的 Last Updated 由 12/07/2026 變成 12/11/2026，看不出是哪一項內容改了；Coverity 最新仍是 2026.9.1，當成無更新。
- WebSphere Application Server：IBM 安全公告查詢回的日期欄位今天有變動，但最上面幾筆公告的頁面內容與頁面上的日期沒有變，不是新公告，當成無更新。
- MQ：IBM 安全公告查詢回的日期欄位是 2026-12-11，但 node/7284889 的頁面寫的是 14 September 2026，日期欄位是整批被改過的，不是新公告，當成無更新。
- CI/CD/GitHub Actions：GitHub 12 月 10 日的資安事件說明不是產品更新（寫在今天 [CVE 重大新聞](cve.md) 第三則）；GitHub changelog 今天只看了最上面幾筆，沒有 Actions 的新項目，較舊的沒有逐筆重看，當成無更新。
- CI/CD/OpenShift GitOps：文件站入口今天仍轉到 1.22 的文件，errata 沒有新的，當成無更新。
- CI/CD/OpenShift Pipelines：文件站入口今天仍轉到 1.23 的文件，errata 沒有新的，當成無更新。
- Rancher / RKE2：文件站的安全公告頁表格仍是空的（連續十天），改用 rancher/rancher 的 GitHub Security Advisories 比對，沒有新公告。v2.16.0 的 release notes 網址今天沒有重新確認，是否已正式 GA 無法確認。
- NeuVector：舊的 SUSE 文件網址仍回 404，讀的是 https://open-docs.neuvector.com/releasenotes/5x ，最新仍是 5.7.0。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：無；無法確認的：無。
