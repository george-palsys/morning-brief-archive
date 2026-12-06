# 產品動態｜2026-12-07

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

上一份晨報是 2026-12-06，這一份是那之後的變化。26 項：有更新 0、無更新 24、無法確認 1、無公開來源 1。

今天沒有任何一項產品有新版本、新的安全公告或終止支援公告。各來源都重新打開過，最新一筆和上一份晨報（2026-12-06 02:25 蒐集）相同；有變動但不算產品更新的來源寫在下面「今日無法確認」的第二份清單。

#### 今日無更新

24 項，名單與各產品目前的版本見 [26 項產品現況](../../products/README.md)。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。GitHub 上的部署用 Helm chart（codedx/srm-k8s）最新仍是 v1.91.0（2026-11-17），它只是 chart 的版本紀錄，看不到 SRM 本身改了什麼，所以無法判斷有沒有新版。

以下是個別來源或個別項目沒能確認，或有變動但不算產品更新，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- OpenShift：Linux kernel 的 CVE-2026-139281（Red Hat 評 Critical、9.1）今天在 Red Hat 的 CVE 資料裡，OpenShift Container Platform 4 與 5 的 RHCOS 仍列為受影響（Affected），還沒有 OpenShift 自己的修補 errata；errata 清單最上面一筆仍是 RHSA-2026:103508，和昨天相同，所以產品狀態是無更新。RHEL 這邊比昨天多了六張 errata（RHEL 10、RHEL 9.6 與 9.2 的延長支援版本），寫在今天的 [CVE](cve.md) 第一則。
- OpenShift：Red Hat Security Bulletins 清單上，RHSB-2026-016（Use-after-free - Linux kernel IPv4，CVE-2026-98432）的狀態從 Ongoing 變成 Resolved。公告頁寫 Public Date October 30, 2026、Updated December 5, 2026，並寫 Red Hat 已經為所有受影響的產品發布修正；受影響產品裡列有 OpenShift Container Platform 4（RHCOS 的 kernel）。這是既有公告的狀態更新，不是新公告，清單最新一筆仍是 RHSB-2026-021，所以 OpenShift 當成無更新。公告頁沒有逐一列出 OpenShift 各版本對應的 errata 編號，今天也沒有另外去查，哪一個 4.x 的 z-stream 帶到這個修正沒有確認。
- Rancher / RKE2：Rancher 文件站的安全公告頁今天仍然打得開、表格是空的，已經連續四天，沒有任何一筆可以比對；比對紀錄維持上一次讀到的 CVE-2026-88809（2026-10-29）。GitHub 上 rancher/rancher 的 Security Advisories 讀得到，最新一批仍是 2026-10-29 的那一批（最上面是 GHSA-8x6f-2v58-x6p7）。
- Rancher / RKE2：v2.16.0 的 release notes 網址仍回 404，v2.16 是不是已經 GA 無法確認。
- NKP：Nutanix 公告清單仍是 67 筆，最上面仍是 #0068（Dec 05, 2026），清單上這一筆沒有列 NKP；PDF 今天也沒有打開。
- Black Duck SCA：release notes 頁用一般方式讀只有一行字，改用瀏覽器開，最新仍是 2026.7.2。
- Confluent Platform：安全公告頁今天用一般方式讀被擋（回 403），改用瀏覽器開，清單和昨天相同。
- NeuVector：舊的 SUSE 文件網址仍回 404，改讀 open-docs.neuvector.com，最新仍是 5.7.0。
- JBoss EAP：Customer Portal 的 8.1 Update 9.1 release notes 文章內文需要訂閱，沒有讀。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：無；無法確認的：無。
