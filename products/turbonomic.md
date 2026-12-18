# Turbonomic

[← 26 項產品現況](README.md)

- 原廠：IBM
- 最後檢查：2026-12-19
- 當天狀態：無更新

## 各來源目前看到的最新一筆

| 來源 | 類別 | 工具 | 最新一筆 | 日期 | 檢查結果 |
|---|---|---|---|---|---|
| [Turbonomic Latest Releases（IBM Community，含 Release Notes 連結）](https://community.ibm.com/community/user/viewdocument/turbonomic-latest-releases-downlo) | 新版本 | — | 8.21.5 | 2026-11-12 | 讀得到 |
| [Turbonomic What's new(IBM Docs)](https://www.ibm.com/docs/en/tarm/8.16.x?topic=notes-whats-new) | 新版本 | — | 8.21.5 | 2026-11-11 | 已轉址 |
| [IBM Security Bulletins 入口，以產品名 Turbonomic 查詢](https://www.ibm.com/support/pages/bulletin/) | 安全公告 | — | node/7300048 | 2026-12-12 | 讀得到 |

## 最近動態

新的在上面，每天往上累加，舊的不刪。

### 2026-12-13

- 安全公告：IBM 安全公告 node/7300048 在 12 December 2026 修訂（Change History：「Clarify IBM Concert Optimize applicability」）。受影響版本現在是 IBM Turbonomic On-Prem 8.0.0 - 8.21.5 與 IBM Concert Optimize 3.0.0 - 3.0.4；Concert Optimize 要先升到 IBM Concert 與 IBM Concert Optimize 3.0.4，再套 Turbonomic patch 8.21.5.1。四個 CVE（CVE-2026-123633、CVE-2026-123634、CVE-2026-123007、CVE-2026-113425）與 CVSS 8.1 沒有變。Turbonomic 版本沒有變，仍是 8.21.5。來源：https://www.ibm.com/support/pages/node/7300048 → [當天產品動態](../daily/2026-12-13/products.md)

### 2026-12-12

- 安全公告：IBM 安全公告 node/7300048（10 December 2026）「IBM Turbonomic is affected by NGINX vulnerabilities that could result in denial of service or arbitrary code execution」。CVE-2026-123633、CVE-2026-123634、CVE-2026-123007、CVE-2026-113425，CVSS 都是 8.1。受影響版本 On-Prem 8.0.0 到 8.21.5；修正是先升到 8.21.5（或 Concert Platform Optimize 3.0.4）再套 8.21.5.1 修補，離線環境用 8.21.5.1 的 ISO。Turbonomic 版本沒有變，仍是 8.21.5。來源：https://www.ibm.com/support/pages/node/7300048 → [當天產品動態](../daily/2026-12-12/products.md)
- 無法確認（個別項目，產品狀態不受影響）：離線更新的 8 個步驟沒有逐步記錄，今天沒有實際執行；公告的緩解段落有一個 CVE 編號少一碼，依公告前面的清單判讀。
