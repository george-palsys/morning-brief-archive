# 3scale

[← 26 項產品現況](README.md)

- 原廠：Red Hat
- 最後檢查：2026-12-25
- 當天狀態：有更新

## 各來源目前看到的最新一筆

| 來源 | 類別 | 工具 | 最新一筆 | 日期 | 檢查結果 |
|---|---|---|---|---|---|
| [Red Hat 3scale API Management 2.16 文件首頁（含 Release Notes）](https://docs.redhat.com/en/documentation/red_hat_3scale_api_management/2.16) | 新版本 | — | 2.16 | 頁面沒有日期 | 讀得到 |
| [Red Hat 3scale API Management 產品頁（含 Latest security advisories）](https://access.redhat.com/products/red-hat-3scale-api-management) | 安全公告 | — | CVE-2026-128085（清單第一筆） | 頁面沒有日期 | 讀得到 |
| [Red Hat 3scale API Management - Component Details](https://access.redhat.com/kb/2787991) | 生命週期 | — | Updated on November 5, 2025 at 8:59 AM | 2025-11-05 | 讀得到 |

## 最近動態

新的在上面，每天往上累加，舊的不刪。

### 2026-12-25

- 新版本：3scale 2.16.5 修補版（RHEA-2026:122502，2026-12-23）。Release notes 寫這一版處理數個 CVE，點名 CVE-2026-154632（3scale Operator 可被用來讀其他命名空間的 Secret；Red Hat 評 Important，CVSS 3.1 9.9，draft）。叢集範圍安裝、自訂資源參照其他命名空間 Secret 的環境是破壞性變更，升級前要先做「Migrating cross-namespace secret references」。 → [當天產品動態](../daily/2026-12-25/products.md)
- 無法確認（個別項目，產品狀態不受影響）：公告列的約 180 個 CVE 只查證了 release notes 點名的一個；遷移指南沒有打開；沒有實際升級過。

### 2026-11-20

- 安全公告：RHSB-2026-019（nginx，Critical）將 Red Hat 3scale API Management Platform 2 列為直接受影響產品，修補尚未釋出。來源：https://access.redhat.com/security/vulnerabilities/RHSB-2026-019 → [當天產品動態](../daily/2026-11-20/products.md)
- 安全公告（建立基準時看到，不算當天更新）：3scale 產品頁 Latest security advisories 今日建立基準（清單無日期）：CVE-2026-128085（Moderate，OpenTelemetry-Go 服務中斷）、CVE-2026-126063（Moderate，Nokogiri XSS）、CVE-2026-119025（Important，open 套件在 Windows/WSL 的程式碼執行）。來源：https://access.redhat.com/products/red-hat-3scale-api-management
- 安全公告（建立基準時看到，不算當天更新）：3scale errata 今日建立基準：最新為 RHEA-2026:74448（3scale 2.15.6 容器映像，2026-10-01）；2.16 線最新為 RHEA-2026:37394（2.16.4，2026-07-09）。來源：https://access.redhat.com/errata/RHEA-2026:74448
