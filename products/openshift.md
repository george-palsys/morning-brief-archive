# OpenShift

[← 26 項產品現況](README.md)

- 原廠：Red Hat
- 最後檢查：2026-12-23
- 當天狀態：有更新

## 各來源目前看到的最新一筆

| 來源 | 類別 | 工具 | 最新一筆 | 日期 | 檢查結果 |
|---|---|---|---|---|---|
| [OpenShift Container Platform 文件（各版 Release notes）](https://docs.redhat.com/en/documentation/openshift_container_platform/) | 新版本 | — | 5.0（errata 已發 5.0.6，RHSA-2026:115074；文件站的 release notes 今天沒有重新讀） | 2026-12-16 | 已轉址 |
| [Red Hat Product Errata，以產品 OpenShift Container Platform 篩選](https://access.redhat.com/errata-search/) | 安全公告 | — | RHSA-2026:120864（5.0 的 TALM，Important，2026-12-21）與 RHSA-2026:120684（4.22 的 TALM，Important，2026-12-21）；之後另有 RHBA-2026:121301、RHBA-2026:121300、RHBA-2026:121295（dpdk-base extras，2026-12-22）與 RHBA-2026:120672（MicroShift 4.19，2026-12-21），都是 RHBA；5.0 到 4.19 各線最新仍是 2026-12-16 的 5.0.6、4.22.27、4.21.47、4.20.51、4.19.60 | 2026-12-21 | 讀得到 |
| [Red Hat Security Bulletins(RHSB)](https://access.redhat.com/security/vulnerabilities/) | 安全公告 | — | RHSB-2026-024（DirtyWrap，Important，December 16, 2026） | 2026-12-16 | 讀得到 |

## 最近動態

新的在上面，每天往上累加，舊的不刪。

### 2026-12-23

- 安全公告：RHSA-2026:119814（OpenShift Compliance Operator，Important，2026-12-20）修 CVE-2026-152697（CVSS 3.1 9.9）：能建立或修改某些 Compliance Operator 自訂資源的使用者，可以讓 Operator 用自己的高權限做叢集層級的動作。2026-12-21 另有 TALM 的 RHSA-2026:120684（4.22）與 RHSA-2026:120864（5.0），修 CVE-2026-155150（9.9）。叢集版本沒有變。 → [當天產品動態](../daily/2026-12-23/products.md)
- 無法確認（個別項目，產品狀態不受影響）：Compliance Operator 修正後的版本號沒有記下來；4.17 的 TALM 公告沒有看到；4 份 RHBA 只看了標題；更新沒有實際安裝。

### 2026-12-22

- 安全公告：2026-12-21 發布 TALM 的四份 RHSA-2026:120608（4.21）、RHSA-2026:120180（4.20）、RHSA-2026:120553（4.19）、RHSA-2026:120175（4.18），等級 Important，修 CVE-2026-155150（CVSS 3.1 9.9）；4.20 與 4.18 的兩份另外列 CVE-2026-133354（9.9）。同一天有六份 NFD Operator 的 RHSA（RHSA-2026:120655、RHSA-2026:120654、RHSA-2026:120653、RHSA-2026:120652、RHSA-2026:120650、RHSA-2026:120647，Important），修 CVE-2026-155240（CVSS 3.1 8.5，Red Hat 標為 draft）：有單一 namespace 權限的使用者可以改節點的 label、annotation 與 extended resources。另有 MicroShift 的 RHSA-2026:114144（4.19.59）、RHSA-2026:116865（4.18.64）與 RHSA-2026:116564（4.17.62 packages）。5.0 到 4.19 各線的叢集版本沒有變。來源：https://access.redhat.com/errata-search/ → [當天產品動態](../daily/2026-12-22/products.md)
- 無法確認（個別項目，產品狀態不受影響）：4.22、4.17、5.0 的 TALM 公告沒有看到；NFD 的六份只打開了兩份，各對應哪一條版本線沒有整理；知識庫文章 7151460 沒有打開；RHSA-2026:116564 的 6 個 CVE 只查證了 4 個；11 份 RHBA 只看了標題。

### 2026-12-21

- 安全公告：2026-12-20 發布 RHSA-2026:119742（4.16）、RHSA-2026:119604（4.14）、RHSA-2026:119603（4.12），都是 Topology Aware Lifecycle Manager（TALM）的 CNF vRAN extras 更新，等級 Important，各修一個 CVE-2026-155150（CVSS 3.1 9.9，CWE-269，Red Hat 標為 draft）。只影響在 ACM hub 上裝了 TALM Operator 的環境。緩解方法見 RHSB-2026-022（今天沒有重讀）。同一天另有四份 RHBA（latency tests 與 dpdk-base 的 extras，只看了標題）。5.0 到 4.19 沒有新的修補版。來源：https://access.redhat.com/errata/RHSA-2026:119742 → [當天產品動態](../daily/2026-12-21/products.md)
- 無法確認（個別項目，產品狀態不受影響）：4.18 到 5.0 各線的 TALM 受不受 CVE-2026-155150 影響、修了沒有，沒有查到；RHSB-2026-022 與知識庫文章 7151260 今天沒有打開；四份 RHBA 只看了標題。

### 2026-12-20

- 安全公告：2026-12-18 發布 RHSA-2026:115812（4.18.64，Critical，19 個 CVE）、RHSA-2026:116565（4.17.62，Critical，60 個 CVE）、RHSA-2026:115935（4.16.79，Critical，30 個 CVE），都修 kernel 的 CVE-2026-139120（9.8）、CVE-2026-99362（9.4）、CVE-2026-139281（9.1）。Red Hat Security Bulletins 新增 RHSB-2026-024（Dirty Wrap，CVE-2026-145930，Important，Ongoing），直接受影響的產品列了 OpenShift Container Platform 5 與 4。2026-12-19 另有五份 RHBA（dpdk-base 與 openperouter-operator 的 extras，只看了標題）。5.0 到 4.19 沒有新的修補版。來源：https://access.redhat.com/errata/RHSA-2026:116565 → [當天產品動態](../daily/2026-12-20/products.md)
- 無法確認（個別項目，產品狀態不受影響）：同一版本號的 Critical 與 Important 兩份公告涵蓋的映像沒有逐一比對；Dirty Wrap 修在哪一版 OpenShift 沒有讀到；各個 CVE 的 Red Hat 頁面沒有逐一打開；五份 RHBA 只看了標題。

### 2026-12-19

- 安全公告：2026-12-18 發布 RHSA-2026:116567（4.17.62，Important）、RHSA-2026:116568（4.17.62 security and extras）、RHSA-2026:115936（4.16.79，Important）、RHSA-2026:115937（4.16.79 security and extras）；2026-12-17 較晚出現 RHSA-2026:113726（4.14.81，Critical）、RHSA-2026:113727（4.14.81，Important）、RHSA-2026:115817（4.18.64，Important）。四條線都修 CVE-2026-140094（openshift-apiserver 的 TemplateInstance，有建立 template 權限的使用者可以取得叢集管理員權限，CVSS 9.9）。另有 4.19 與 4.18 的生命週期通知 RHBA-2026:118214、RHBA-2026:118213（只看了標題）。5.0 到 4.19 沒有新的修補版。來源：https://access.redhat.com/errata/RHSA-2026:116567 → [當天產品動態](../daily/2026-12-19/products.md)
- 無法確認（個別項目，產品狀態不受影響）：CVE-2026-140094 在 5.0 到 4.19 各條線的修補狀態沒有查；緩解方法的知識庫文章、兩份生命週期通知、RHSB-2026-023 與各份 RHBA 沒有打開；其餘 CVE 的頁面沒有逐一查。

### 2026-12-18

- 安全公告：2026-12-17 發布 RHSA-2026:113734（4.12.106，Critical；含 kernel 的 CVE-2026-139281，9.1，與 CVE-2026-99362，9.4）、RHSA-2026:113735（4.12.106，Important；含 OLM 的 CVE-2026-133354，9.9）、RHSA-2026:113736（4.12.106 security and extras）、RHSA-2026:115818（4.18.64 security and extras）、RHSA-2026:113728（4.14.81 security and extras）。5.0 到 4.19 沒有新的修補版。來源：https://access.redhat.com/errata/RHSA-2026:113734 → [當天產品動態](../daily/2026-12-18/products.md)
- 無法確認（個別項目，產品狀態不受影響）：4.12、4.14、4.18 目前的支援階段沒有查；RHSA-2026:113727 與各份 RHBA 沒有打開；各份公告涵蓋哪些映像檔沒有逐一比對；文件站入口今天恢復了，release notes 沒有重新讀。

### 2026-12-17

- 安全公告：Red Hat 在 2026-12-16 發布 RHSA-2026:115074（5.0.6，Important，15 個 CVE）、RHSA-2026:115013（4.22.27，Important，15 個 CVE）、RHSA-2026:115044（4.21.47，Important，4 個 CVE）、RHSA-2026:115054（4.20.51，Important，4 個 CVE）、RHSA-2026:115060（4.19.60，Important，4 個 CVE）。五份都帶核心的 CVE-2026-139120（blk-mq 競爭條件，CVSS 9.8，要能控制 NVMe/TCP target 或在路徑上；緩解方式是不載入 nvme-tcp 模組）。來源：https://access.redhat.com/errata/RHSA-2026:115074 → [當天產品動態](../daily/2026-12-17/products.md)
- 無法確認（個別項目，產品狀態不受影響）：各份公告涵蓋哪些映像檔沒有逐一比對；同一天的五份 RHBA 沒有逐份打開；文件站入口今天打不開（連續轉址）。

### 2026-12-16

- 安全公告：Red Hat 在 2026-12-15 發布 RHSA-2026:113675（5.0.5，Critical，39 個 CVE）、RHSA-2026:113670（4.22.26，Critical，51 個 CVE）、RHSA-2026:113695（4.21.46，Critical，7 個 CVE）、RHSA-2026:113700（4.19.59，Critical，7 個 CVE），另有 Important 的 RHSA-2026:113694、RHSA-2026:113669、RHSA-2026:113688、RHSA-2026:113702；4.21.46 本體的 RHSA-2026:113696（Important，2026-12-14）今天也看到了。Critical 的兩個 CVE 是 CVE-2026-132825（ruby，CVSS 3.1 9.8）與 CVE-2026-99362（核心 nfsd，9.4）。版本號不變。來源：https://access.redhat.com/errata/RHSA-2026:113695 → [當天產品動態](../daily/2026-12-16/products.md)
- 無法確認（個別項目，產品狀態不受影響）：同一個版本號的多份公告各自涵蓋哪些映像檔沒有逐一比對；兩個 Critical 的 CVE 在 OpenShift 叢集裡能不能被利用，公告沒有寫；4.20.50 今天沒有看到 Critical 的公告。

### 2026-12-15

- 新版本與安全公告：Red Hat 在 2026-12-14 發布 RHSA-2026:113676（5.0.5，Important）、RHSA-2026:113677（5.0.5 extras，Moderate）、RHSA-2026:113671（4.22.26，Important）、RHSA-2026:113672（4.22.26 extras，Important）、RHSA-2026:113697（4.21.46 extras，Important）、RHSA-2026:113687（4.20.50，Important）、RHSA-2026:113701（4.19.59，Important）。RHSB-2026-022 的 CVE-2026-133354 出現在 4.22.26、4.20.50、4.19.59 的 CVE 清單裡，5.0.5 的清單裡沒有；RHSB-2026-022 的公告頁仍然沒有列 errata 編號，OLMConfig 的緩解設定仍然要套。來源：https://access.redhat.com/errata/RHSA-2026:113676 → [當天產品動態](../daily/2026-12-15/products.md)
- 無法確認（個別項目，產品狀態不受影響）：4.21.46 本體的公告今天在清單裡沒有看到；文件站的 release notes 今天沒有重新讀；RHSB-2026-022 公告頁的修訂時間今天沒有讀到。

### 2026-12-13

- 安全公告：RHSB-2026-022 修訂（Updated December 11, 2026, 19:04）。直接受影響的是 Red Hat OpenShift Container Platform 5 與 4；代管服務（OpenShift Dedicated、ROSA、ARO）今天的頁面寫不受影響，和 2026-12-11 讀到的不同。新增九個 Operator 的對照表（RHACS 是 CVE-2026-127925、OpenShift Virtualization SSP 是 CVE-2026-123146、Migration Toolkit for Virtualization 是 CVE-2026-124957，另有 Cluster Observability Operator、Self Node Remediation、Fence Agents Remediation、Machine Deletion Remediation、Storage-Based Remediation、Kiali）。緩解是套用 OLMConfig，把 `spec.features.roleAggregation.disable` 設成 `true`；只做更新不會修好既有叢集。頁面沒有 errata 編號，OpenShift 4 的修正日期沒有寫。來源：https://access.redhat.com/security/vulnerabilities/RHSB-2026-022 → [當天產品動態](../daily/2026-12-13/products.md)
- 無法確認（個別項目，產品狀態不受影響）：九篇 KCS 文章沒有逐篇打開；OLMConfig 緩解今天沒有實際套用；OpenShift 4 與 5 修正版的 errata 編號與日期頁面沒有寫。

### 2026-12-11

- 安全公告：Red Hat 安全通報 RHSB-2026-022「OLMv0 role aggregation privilege escalation - Operator Lifecycle Manager Classic (CVE-2026-133354)」（Updated December 10, 2026；漏洞公開日 2026-12-08）。Important，CVSS 9.9（CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:H）。受影響：OpenShift Container Platform 5 與 4、ROSA、ARO（HCP 與 Classic），只有 OLMv0。已確認有提權路徑的 operator：Red Hat Advanced Cluster Security (RHACS)、cert-manager Operator for Red Hat OpenShift、OpenShift Virtualization、Cluster Observability Operator、External Secrets Operator、Migration Toolkit for Virtualization、Self Node Remediation Operator。5.0 已在 RHSA-2026:108005（5.0.4）修正；OpenShift 4 標示 Affected，修補還沒出。既有叢集要套用 `OLMConfig`（apiVersion `operators.coreos.com/v1`、名稱 `cluster`、`spec.features.roleAggregation.disable: true`），套用前先檢查 RoleBinding。來源：https://access.redhat.com/security/vulnerabilities/RHSB-2026-022 → [當天產品動態](../daily/2026-12-11/products.md)
- 安全公告：2026-12-10 發布 4.15.72 與 4.13.74 的安全更新。4.15.72：RHSA-2026:106666（Critical，37 個 CVE；Critical 的原因是 CVE-2026-114406，ca-certificates 不再信任 eMudhra 的一張中繼 CA，CVSS 6.8；另有 CVE-2026-45445 9.1、CVE-2026-99999 8.8、CVE-2026-4892 8.8、CVE-2026-13321 8.6、CVE-2026-94300 8.1、CVE-2026-45447 8.1、CVE-2026-99284 7.8）、RHSA-2026:106665（Important；CVE-2026-39821 8.2、CVE-2026-33814 7.5、CVE-2026-35469 6.5）、RHSA-2026:106668（Important）、RHBA-2026:106670。4.13.74：RHSA-2026:106684（Important，20 個 CVE；CVE-2026-4892 8.8、CVE-2026-13321 8.6、CVE-2026-94300 8.1、CVE-2026-99284 7.8、CVE-2026-97417 7.5、CVE-2026-97313 7.5、CVE-2026-96888 7.5）、RHSA-2026:106685、RHBA-2026:106687。來源：https://access.redhat.com/errata/RHSA-2026:106666 ；https://access.redhat.com/errata/RHSA-2026:106684 → [當天產品動態](../daily/2026-12-11/products.md)
- 無法確認（個別項目，產品狀態不受影響）：RHSA-2026:106668 與 RHSA-2026:106685 的機器可讀版本回 404，內容沒有讀到；OpenShift 4 的 CVE-2026-133354 修補何時發布，RHSB-2026-022 沒有寫日期。

### 2026-12-10

- 安全公告：2026-12-08 發布九張安全更新 errata，Red Hat 嚴重度都是 Important：RHSA-2026:108005（5.0.4）、RHSA-2026:108659（4.22.25）、RHSA-2026:108660（4.21.45）、RHSA-2026:108661（4.20.49）、RHSA-2026:108662（4.19.58）、RHSA-2026:110671（4.18.62）、RHSA-2026:110673（4.16.77）、RHSA-2026:110672（4.14.80）、RHSA-2026:110674（4.12.105）。九張都有 CVE-2026-126533（CVSS 9.9，CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:H；k8s.io/client-go 的 metadata client 沒有檢查路徑片段，惡意的 owner reference 可讓 kube-controller-manager 的垃圾回收器把高權限 service account token 送到攻擊者的端點；緩解：限制 kube-controller-manager 對外連線只到 API server）、CVE-2026-141373（CVSS 9.9，同一根因，在 OLM 的 catalog-operator；緩解：限制 openshift-operator-lifecycle-manager namespace 對外連線只到 API server）、CVE-2026-124275（CVSS 7.6，kube-apiserver 的 JSONPath 競爭條件，需要能建立或修改 CRD，除了更新沒有緩解方法）。5.0.4 另列 CVE-2026-133354（CVSS 9.9，OLMv0 角色聚合讓 namespace edit 或 admin 的租戶取得 operator 自訂資源的聚合權限，某些情境可提升到 cluster-admin；既有叢集要照 remediation guidance 設定 OLMConfig）。CVE-2026-139281 仍沒有 OpenShift 的修補 errata，RHEL 的 errata 仍是 17 張。來源：https://access.redhat.com/errata/RHSA-2026:108005 ；https://access.redhat.com/security/cve/CVE-2026-126533 ；https://access.redhat.com/security/cve/CVE-2026-141373 ；https://access.redhat.com/security/cve/CVE-2026-124275 ；https://access.redhat.com/security/cve/CVE-2026-133354 → [當天產品動態](../daily/2026-12-10/products.md)
- 無法確認（個別項目，產品狀態不受影響）：九張 errata 讀的是機器可讀版本（CSAF），errata 網頁與 remediation guidance 沒有打開；CVE-2026-133354 在 4.x 是否受影響無法確認；同期另有 21 張工具映像與周邊元件的 errata 沒有逐一打開。

### 2026-12-09

- 修補：RHBA-2026:109838「OpenShift Container Platform 4.19 NUMA resources must-gather extras update」（2026-12-07），numaresources-must-gather 映像，沒有列 CVE。沒有新的 z-stream，最新仍是 5.0.3、4.22.24、4.21.44、4.20.48、4.19.57、4.18.61、4.16.76、4.14.79、4.12.104。CVE-2026-139281 仍沒有 OpenShift 的修補 errata，RHCOS 仍列為受影響；RHEL 多了 RHSA-2026:109343 與 RHSA-2026:109533，共 17 張。來源：https://access.redhat.com/errata/RHBA-2026:109838 ；https://access.redhat.com/security/cve/CVE-2026-139281 → [當天產品動態](../daily/2026-12-09/products.md)
- 無法確認（個別項目，產品狀態不受影響）：RHSA-2026:109343 與 RHSA-2026:109533 只讀了 CVE 頁面上的清單，內文沒有打開。

### 2026-12-08

- 安全公告：2026-12-07 有十張映像 errata，沒有新的 z-stream。兩張 Critical 是 AMQ Broker operator 的映像：RHSA-2026:109372（AMQ Broker 7.14.2.OPR.1.GA，32 個 CVE）與 RHSA-2026:109527（AMQ Broker 7.13.7.OPR.1.GA，76 個 CVE），都列有 CVE-2026-114938。RHBA-2026:109526（RHEL-8 based Middleware Containers 映像，59 個 CVE，含 CVE-2026-114938）。七張 extras 的 RHBA：RHBA-2026:109237（4.12 dpdk-base）、RHBA-2026:109238（4.20 dpdk-base）、RHBA-2026:109341（4.14 latency tests）、RHBA-2026:109342（5.0 latency tests）、RHBA-2026:109513（4.19 NUMA resources operator）、RHBA-2026:109514（4.19 Node Resource Topology aware Scheduler）、RHBA-2026:109524（4.21 NUMA resources operator）。來源：https://access.redhat.com/errata/RHSA-2026:109372 ；https://access.redhat.com/errata/RHSA-2026:109527 ；https://access.redhat.com/errata/RHBA-2026:109526 → [當天產品動態](../daily/2026-12-08/products.md)
- 無法確認（個別項目，產品狀態不受影響）：十張 errata 只讀了標題、嚴重度、發布時間與 CVE 清單，內文沒有逐張打開；兩張 RHSA 的其他 CVE 沒有逐一查分數。CVE-2026-139281 仍沒有 OpenShift 的修補 errata。同一天的 OpenShift Virtualization、Red Hat Trusted Artifact Signer、multicluster engine 映像 errata 沒有算成 OpenShift 的更新。

### 2026-12-04

- 安全公告：2026-12-03 發布四條舊版本線的安全更新：4.18.61（RHSA-2026:103509，Important，7 個 CVE）、4.16.76（RHSA-2026:103812，8 個 CVE）、4.14.79（RHSA-2026:104058，8 個 CVE）、4.12.104（RHSA-2026:103514，9 個 CVE）。四張映像公告合計 15 個不重複的 CVE；查了分數的 3 個（Red Hat，CVSS 3.1）：CVE-2026-39821 為 8.2、CVE-2026-33814 為 7.5、CVE-2026-35469 為 6.5。另有 RHSA-2026:104055（MicroShift 4.21.44）。5.0.3、4.22.24、4.21.44、4.20.48、4.19.57 沒有變。release notes 蒐集時還沒有出來。來源：https://access.redhat.com/errata/RHSA-2026:103509 → [當天產品動態](../daily/2026-12-04/products.md)
- 無法確認（個別項目，產品狀態不受影響）：4.16.76、4.14.79、4.12.104 三張映像公告的嚴重度等級沒有記下來；15 個 CVE 只查了 3 個的分數；RPM 套件與 extras 的公告只打開了 RHSA-2026:103507。

### 2026-12-02

- 安全公告：2026-12-01 發布 OpenShift Container Platform 4.20.48（RHSA-2026:102893，Important，33 個 CVE；RHSA-2026:102896，4 個 CVE）與 4.19.57（RHSA-2026:102913，Important，38 個 CVE；RHSA-2026:102914，5 個 CVE）。四個 errata 合計 43 個不重複的 CVE，Red Hat 評 Critical 的 0 個、Important 33 個、Moderate 10 個；分數最高的是 CVE-2026-89972（kernel 的 nvme，8.8）。都沒有列 CVE-2026-98432 與 CVE-2026-98232。release notes 蒐集時還沒有出來。來源：https://access.redhat.com/errata/RHSA-2026:102893 ；https://access.redhat.com/errata/RHSA-2026:102896 ；https://access.redhat.com/errata/RHSA-2026:102913 ；https://access.redhat.com/errata/RHSA-2026:102914 → [當天產品動態](../daily/2026-12-02/products.md)
- 無法確認（個別項目，產品狀態不受影響）：RPM 套件公告 RHBA-2026:102892 與 RHSA-2026:102912 沒有打開；同一天大量的 OpenShift Virtualization 映像 errata 只打開了 RHSA-2026:106195 與 RHSA-2026:106191（Important，CVE-2026-33818），沒有算成 OpenShift 的更新。

### 2026-12-01

- 安全公告：2026-11-30 發布三個安全更新 errata：RHSA-2026:102895（OpenShift Container Platform 5.0.3，Critical，34 個 CVE）、RHSA-2026:103452（4.22.24，Important，12 個 CVE）、RHSA-2026:102911（4.21.44，Important，33 個 CVE）。5.0.3 評為 Critical 的原因是 CVE-2026-98432（Linux kernel 的 ipv4 TCP use-after-free，Red Hat 評 Critical、9.8（CVSS 3.1），從網路攻擊、不需要登入），三個 errata 裡只有 5.0.3 列了它。CVE-2026-99362（NFS 伺服器）不在這三個 errata 裡。文件站的 5.0 release notes 仍列到 5.0.1。來源：https://access.redhat.com/errata/RHSA-2026:102895 ；https://access.redhat.com/errata/RHSA-2026:103452 ；https://access.redhat.com/errata/RHSA-2026:102911 → [當天產品動態](../daily/2026-12-01/products.md)
- 無法確認（個別項目，產品狀態不受影響）：5.0.3 的 34 個 CVE 只查了 6 個的嚴重度；RHSB-2026-016 沒有打開；RHSA-2026:105075（multicluster engine 5.0.1）沒有打開內文。

### 2026-11-27

- 安全公告：RHSA-2026:103542「DevWorkspace Operator 1.1.1 release.」（Important，Issued 2026-11-25）。修 CVE-2026-78669（Go net/http 與 golang.org/x/net/http2 的 HTTP/2 SETTINGS frame 阻斷服務，CVSS 3.1 為 7.5）；公告寫從 OperatorHub 安裝在 OpenShift Container Platform 4.16 或更新的版本上。叢集本身沒有新版，最新 z-stream 仍是 5.0.1。來源：https://access.redhat.com/errata/RHSA-2026:103542 → [當天產品動態](../daily/2026-11-27/products.md)
- 無法確認（個別項目，產品狀態不受影響）：Red Hat 的 CVE-2026-78669 頁面另把 cert-manager Operator、Compliance Operator、ExternalDNS Operator、File Integrity Operator、Multicluster Engine 等列為 Affected，這些元件的修正版沒有逐一查。

### 2026-11-25

- 修補：五張 RHBA（2026-11-24）：RHBA-2026:103409、RHBA-2026:103404、RHBA-2026:103403、RHBA-2026:103390（5.0 的 openperouter-operator extras）、RHBA-2026:100495（OCP 4.19 的 Helm 3.20.2.4 CVE 修補版）。沒有新的 RHSA，最新 z-stream 仍是 5.0.1。來源：https://access.redhat.com/errata-search/ → [當天產品動態](../daily/2026-11-25/products.md)
- 無法確認（個別來源，產品狀態不受影響）：五張 RHBA 的內文沒有逐張打開。

### 2026-11-24

- 修補：六張 RHBA（2026-11-23），4.12、4.21、4.22、5.0 的 dpdk-base 與 openperouter-operator extras 映像更新：RHBA-2026:102338、RHBA-2026:102289、RHBA-2026:102206、RHBA-2026:102203、RHBA-2026:102202、RHBA-2026:102201。沒有新的 RHSA，最新 z-stream 仍是 5.0.1。來源：https://access.redhat.com/errata-search/ → [當天產品動態](../daily/2026-11-24/products.md)
- 無法確認（個別來源，產品狀態不受影響）：六張 RHBA 的內文沒有逐張打開。

### 2026-11-23

- 修補：四張 RHBA（2026-11-22），4.22、5.0、5.1 的 dpdk-base extras 映像更新：RHBA-2026:101363、RHBA-2026:101338、RHBA-2026:101335、RHBA-2026:101333。沒有新的 RHSA，最新 z-stream 仍是 5.0.1。來源：https://access.redhat.com/errata-search/ → [當天產品動態](../daily/2026-11-23/products.md)
- 無法確認（個別來源，產品狀態不受影響）：四張 RHBA 的內文沒有逐張打開；RHBA-2026:101333 的標題寫 5.1，但文件站還沒有 5.1。

### 2026-11-22

- 修補：七張 RHBA（2026-11-21），各版本的 dpdk-base extras 映像更新：RHBA-2026:100984、RHBA-2026:100983、RHBA-2026:100982、RHBA-2026:100981、RHBA-2026:100980、RHBA-2026:100975、RHBA-2026:100908。沒有新的 RHSA，最新 z-stream 仍是 5.0.1。來源：https://access.redhat.com/errata-search/ → [當天產品動態](../daily/2026-11-22/products.md)
- 無法確認（個別來源，產品狀態不受影響）：七張 RHBA 的內文沒有逐張打開；RHBA-2026:100975 的標題寫 5.1，但文件站還沒有 5.1。

### 2026-11-21

- 安全公告：Red Hat 發布 RHSB-2026-021（Ruby2Shell，CVE-2026-132825），評為 Critical、CVSS 3.1 為 9.8，OpenShift Container Platform 5 與 4 列為直接受影響。來源：https://access.redhat.com/security/vulnerabilities/RHSB-2026-021 → [當天產品動態](../daily/2026-11-21/products.md)
- 修補：RHBA-2026:100764，RHEL 8 為基礎的 Middleware Containers 映像更新（處理 RHSA-2026:100556）。來源：https://access.redhat.com/errata/RHBA-2026:100764 → [當天產品動態](../daily/2026-11-21/products.md)
- 無法確認（個別來源，產品狀態不受影響）：RHSB-2026-021 的 errata 清單沒有讀到；RHSB-2026-018、RHSB-2026-019、RHSB-2026-020 今天沒有重新打開。

### 2026-11-20

- 安全公告：Red Hat 發布 RHSB-2026-019：nginx HTTP/2、HTTP/3 堆積溢位等 5 個漏洞（NGINX2Root），評為 Critical，已有公開 PoC，修補尚未釋出。來源：https://access.redhat.com/security/vulnerabilities/RHSB-2026-019 → [當天產品動態](../daily/2026-11-20/products.md)
- 安全公告：RHSB-2026-018（CVE-2026-114938，OpenJDK）於 2026-11-19 更新，Red Hat 已開始釋出 OpenJDK 修正版 errata。來源：https://access.redhat.com/security/vulnerabilities/RHSB-2026-018 → [當天產品動態](../daily/2026-11-20/products.md)
- 安全公告：Red Hat 發布 RHSB-2026-020：PHP 7 個漏洞，其中 6 個評為 Critical，修補尚未釋出。來源：https://access.redhat.com/security/vulnerabilities/RHSB-2026-020 → [當天產品動態](../daily/2026-11-20/products.md)
- 生命週期：OpenShift Container Platform 4.12 的 Extended Update Support Term 3 將於 2027-01-17 結束（RHBA-2026:100683 終止前通知）。來源：https://access.redhat.com/errata/RHBA-2026:100683 → [當天產品動態](../daily/2026-11-20/products.md)
- 新版本：OpenShift 相關 errata 新增 5 筆容器映像更新（皆為 RHBA，2026-11-19，無嚴重度評級）。來源：https://access.redhat.com/errata/RHBA-2026:100719 → [當天產品動態](../daily/2026-11-20/products.md)
