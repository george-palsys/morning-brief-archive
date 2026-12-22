# JBoss EAP

[← 26 項產品現況](README.md)

- 原廠：Red Hat
- 最後檢查：2026-12-23
- 當天狀態：無更新

## 各來源目前看到的最新一筆

| 來源 | 類別 | 工具 | 最新一筆 | 日期 | 檢查結果 |
|---|---|---|---|---|---|
| [Red Hat JBoss EAP 8.1 文件首頁（含 Release Notes）](https://docs.redhat.com/en/documentation/red_hat_jboss_enterprise_application_platform/8.1) | 新版本 | — | 8.1 Update 9.1（選單仍有 8.2-Beta，未 GA） | 頁面沒有日期 | 讀得到 |
| [Release notes for Red Hat JBoss EAP 8.1](https://docs.redhat.com/en/documentation/red_hat_jboss_enterprise_application_platform/8.1/html-single/release_notes_for_red_hat_jboss_enterprise_application_platform_8.1/index) | 新版本 | — | 8.1 Update 9.1（依文件首頁清單；本頁無各次 Update 清單） | 2026-11-11 | 讀得到 |
| [JBoss EAP 8.1 各次 Update 的 release notes(Red Hat Customer Portal)](https://access.redhat.com/articles/7149700) | 新版本 | — | JBoss Enterprise Application Platform 8.1 Update 9.1 Release Notes | 2026-11-11 | 已轉址到 https://access.redhat.com/kb/7149700，內容需要登入 |
| [Red Hat Product Errata，以產品 JBoss Enterprise Application Platform 篩選](https://access.redhat.com/errata-search/) | 安全公告 | — | RHBA-2026:120616（另有 RHBA-2026:120615、RHBA-2026:120266） | 2026-12-21 | 讀得到 |
| [JBoss EAP 8 Supported Configurations](https://access.redhat.com/kb/6961381) | 生命週期 | — | Updated on September 23, 2026 at 2:03 PM | 2026-09-23 | 讀得到 |

## 最近動態

新的在上面，每天往上累加，舊的不刪。

### 2026-12-17

- 修補更新：Red Hat 在 2026-12-16 發布三份容器映像的 bug fix 公告，RHBA-2026:117026（EAP 8.2 for RHEL 9）、RHBA-2026:117023（EAP 8.1 for RHEL 9）、RHBA-2026:117025（EAP 7.4 ELS on RHEL 8）。EAP 本身最新仍是 8.1 Update 9.1。來源：https://access.redhat.com/errata/RHBA-2026:117026 → [當天產品動態](../daily/2026-12-17/products.md)
- 無法確認（個別項目，產品狀態不受影響）：三份公告的內文與 CVE 清單沒有打開；8.2 是否已經正式發布沒有確認。

### 2026-12-16

- 修補：Red Hat 在 2026-12-15 發布 RHBA-2026:115233，更新 EAP 7.4 ELS on RHEL 8 的容器映像，帶進 RHSA-2026:114262（expat 的安全更新，CVE-2026-128241、CVE-2026-137992）。EAP 版本沒有變，仍是 8.1 Update 9.1；文件站版本選單上 8.2 仍標示 beta。來源：https://access.redhat.com/errata/RHBA-2026:115233 → [當天產品動態](../daily/2026-12-16/products.md)
- 無法確認（個別項目，產品狀態不受影響）：公告列的 8 個 CVE 只核對了兩個；新的映像今天沒有實際拉取。

### 2026-12-12

- 修補：三張容器映像 errata（2026-12-11）：RHBA-2026:113765（EAP 8.2 for RHEL 9 映像）、RHBA-2026:113764（EAP 8.1 for RHEL 9 映像）、RHBA-2026:113763（EAP 7.4 ELS on RHEL 8 映像）。8.2 與 8.1 兩張寫明是為了帶進 RHSA-2026:111466（Important，RHEL 9 的 openssl 更新，2026-12-09）。EAP 版本沒有變，仍是 8.1 Update 9.1；文件站版本選單上 8.2 仍標示 beta。來源：https://access.redhat.com/errata/RHBA-2026:113765 → [當天產品動態](../daily/2026-12-12/products.md)
- 無法確認（個別項目，產品狀態不受影響）：RHBA-2026:113763 的說明沒有讀；RHSA-2026:111466 修了哪些 CVE 沒有打開看；errata 已出現「EAP 8.2 for RHEL 9」的映像，8.2 有沒有正式 GA 無法確認。

### 2026-12-11

- 修補：容器映像 errata RHBA-2026:112924（2026-12-10），EAP 8.1 for RHEL 9 映像的錯誤修正更新。EAP 版本沒有變，仍是 8.1 Update 9.1；文件站版本選單上 8.2 仍標示 beta。來源：https://access.redhat.com/errata/RHBA-2026:112924 → [當天產品動態](../daily/2026-12-11/products.md)
- 無法確認（個別項目，產品狀態不受影響）：這張 errata 對應哪些修正沒有逐項讀；Customer Portal 的 release notes 文章需要訂閱，沒有讀。

### 2026-12-09

- 修補：三張容器映像 errata（2026-12-08）：RHBA-2026:110626（EAP 8.1 for RHEL 9 映像，為處理 RHSA-2026:109345，列 3 個 CVE：CVE-2026-82049、CVE-2026-86469、CVE-2026-124851）、RHBA-2026:110625（EAP 7.4 ELS on RHEL 8 映像，為處理 RHSA-2026:109206，列 52 個 CVE）、RHBA-2026:110620（EAP 8.2 for RHEL 9 映像，為處理 RHSA-2026:105997，列 104 個 CVE，含 CVE-2026-114938）。EAP 版本沒有變，仍是 8.1 Update 9.1；文件站版本選單上 8.2 仍標示 beta。來源：https://access.redhat.com/errata/RHBA-2026:110626 ；https://access.redhat.com/errata/RHBA-2026:110625 ；https://access.redhat.com/errata/RHBA-2026:110620 → [當天產品動態](../daily/2026-12-09/products.md)
- 無法確認（個別項目，產品狀態不受影響）：7.4 ELS 與 8.2 兩張的 CVE 只看了數量，沒有逐一查；RHSA-2026:109206 沒有打開；Customer Portal 的 release notes 文章需要訂閱，沒有讀。

### 2026-12-08

- 修補：兩張容器映像 errata（2026-12-07）：RHBA-2026:109462（EAP 8.1 for RHEL 9 映像，為處理 RHSA-2026:106120，列 35 個 CVE）與 RHBA-2026:109463（EAP 7.4 ELS on RHEL 8 映像，為處理 RHSA-2026:106698，列 51 個 CVE），EAP 版本沒有變，仍是 8.1 Update 9.1。來源：https://access.redhat.com/errata/RHBA-2026:109462 、https://access.redhat.com/errata/RHBA-2026:109463 → [當天產品動態](../daily/2026-12-08/products.md)
- 無法確認（個別項目，產品狀態不受影響）：兩張列出的 CVE 裡沒有 CVE-2026-114938，Red Hat 的 CVE 資料仍把 eap74-els-openjdk17-openshift-rhel8 與 eap81-openjdk17-builder-openshift-rhel9 映像列為受影響，這兩張有沒有連帶更新 OpenJDK 無法確認；RHSA-2026:106120 與 RHSA-2026:106698 沒有打開；Customer Portal 的 release notes 文章內文需要訂閱，沒有讀。

### 2026-11-21

- 修補：兩張 OpenShift 映像 respin errata：RHEA-2026:100759（EAP 8.1 GA update 9）與 RHEA-2026:100770（EAP 7.4.26.GA），EAP 版本沒有變。來源：https://access.redhat.com/errata/RHEA-2026:100759 、https://access.redhat.com/errata/RHEA-2026:100770 → [當天產品動態](../daily/2026-11-21/products.md)
- 無法確認（個別來源，產品狀態不受影響）：Customer Portal 上的 release notes 文章內容需要登入，只讀到標題與日期；html-single 版 release notes 今天沒有重新打開。

### 2026-11-20

- 安全公告：Red Hat 發布 RHSA-2026:100682（Important）：JBoss EAP 8.1.9.1 XP 6.0.7.1，修補 zstd-jni、ZooKeeper、micrometer 共 10 個 CVE。來源：https://access.redhat.com/errata/RHSA-2026:100682 → [當天產品動態](../daily/2026-11-20/products.md)
- 無法確認（個別來源，產品狀態不受影響）：8.1 各次 Update 的 Customer Portal release notes 需要訂閱登入，只確認到標題（Update 9.1）與日期（2026-11-11），內容未讀。
