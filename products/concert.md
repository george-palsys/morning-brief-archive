# Concert

[← 26 項產品現況](README.md)

- 原廠：IBM
- 最後檢查：2027-01-01
- 當天狀態：有更新

## 各來源目前看到的最新一筆

| 來源 | 類別 | 工具 | 最新一筆 | 日期 | 檢查結果 |
|---|---|---|---|---|---|
| [IBM Concert Release notes](https://www.ibm.com/docs/en/concert/3.0.x?topic=release-notes) | 新版本 | — | 3.0.1.1 | 2026-08-25 | 讀得到 |
| [IBM Concert What's new(3.1.x)](https://www.ibm.com/docs/en/concert/3.1.x?topic=notes-whats-new) | 新版本 | — | 3.1.0.4 | 2026-11-30 | 讀得到 |
| [IBM Concert What's new](https://www.ibm.com/docs/en/concert/3.0.x?topic=notes-whats-new) | 新版本 | — | 3.0.1.1 | 2026-08-25 | 讀得到 |
| [IBM Concert roadmap](https://www.ibm.com/new/roadmaps/concert) | 新版本 | — | 未記錄 | 頁面沒有日期 | 頁面沒有可比對的清單 |
| [IBM Security Bulletins 入口，以產品名 IBM Concert Software 查詢（2026-11-20 確認近期公告掛在這個名稱下；IBM Concert 只有舊公告）](https://www.ibm.com/support/pages/bulletin/) | 安全公告 | — | node/7166857(IBM Concert);node/7303313、node/7303320、node/7303319、node/7303318(IBM Concert Software) | 2026-12-31 | 讀得到 |

## 最近動態

新的在上面，每天往上累加，舊的不刪。

### 2027-01-01

- 安全公告：IBM 2026-12-31 在 IBM Concert Software 名下發布四份。node/7303313（Critical）：內建 Keycloak 的登入繞過 CVE-2026-127227（CVSS 9.6），1.0.0 到 3.2.0 受影響，修正是 Concert Platform 3.0.5-patch01 或 3.0.4.1-patch01。node/7303320（Critical）、node/7303319（High）、node/7303318（Medium）：帶到的元件，1.0.0 到 3.1.0 受影響，修正是升到 Concert Software 3.2.0（含 Concert Protect 3.2.0 與 Concert Platform 3.0.5）。今天另外查證的是 CVE-2026-15633（Concert 自己的漏洞，公告寫 9.8）、CVE-2026-50195、CVE-2026-104846、CVE-2026-42284。四份都沒有暫時措施。 → [當天產品動態](../daily/2027-01-01/products.md)
- 無法確認（個別項目，產品狀態不受影響）：四份公告的其餘 CVE 沒有逐一查證；CVE-2026-15633 在 NVD 查無紀錄，只有 IBM 公告上的說明；3.2.0 的文件頁今天沒有去找，文件站的 What’s new 最上面仍是 3.1.0.4；沒有實際升級或套過 patch。

### 2026-12-25

- 安全公告：IBM node/7302398（2026-12-23，用產品名 Turbonomic 查到）。CVE-2026-158198（IBM 給 CVSS 9.8）：Concert platform 3.0.0 到 3.0.4 的 Optimize 功能與 Data access layer（TurboLite）受影響；公告寫 Data access layer 要停用 TurboLite 的遠端探針。 → [當天產品動態](../daily/2026-12-25/products.md)
- 無法確認（個別項目，產品狀態不受影響）：公告的表沒有列 Concert 3.1.x；用 Concert 的兩個查詢名稱查不到這一份公告，所以來源表的最新一筆沒有變。

### 2026-12-23

- 新版本：What's new 頁新增 3.1.0.4（Release date 2026-11-30；頁面 Last Updated 2026-12-22）。自架的修補版：Concert Workflows 的外部 S3 相容物件儲存新增選用金鑰 CW_ENDPOINT_STYLE（端點定址方式）與 CW_CA_CERT（自訂 CA 的 PEM）。IBM 只建議有用 Workflows 搭配外部 S3 儲存的客戶安裝。 → [當天產品動態](../daily/2026-12-23/products.md)
- 無法確認（個別項目，產品狀態不受影響）：安全公告寫的 Protect 3.1.0.5 文件站還沒有說明；沒有實際安裝。

### 2026-12-22

- 安全公告：IBM 在 21 Dec 2026 發布 node/7301953（Medium，golang.org/x/net 的 7 個 CVE，最高是 CVE-2026-39821 的 9.6）與 node/7301954（Low，Axios 的 11 個 CVE）。受影響 1.0.0 到 3.1.0.4-patch01；修正版：Platform（free-standing）3.0.4.1、Platform（bundled with Protect）3.0.4.1、Protect 3.1.0.5、Concert 2.4.0 for Sov Core 2.4.0-prerelease06。文件站的 What's new 最上面仍是 3.1.0.3。來源：https://www.ibm.com/support/pages/node/7301953 、https://www.ibm.com/support/pages/node/7301954 → [當天產品動態](../daily/2026-12-22/products.md)
- 無法確認（個別項目，產品狀態不受影響）：兩份公告共 18 個 CVE 只查證了 4 個；Axios 的 11 個 CVE 只讀到 10 個的分數；Protect 3.1.0.5 在文件站沒有看到說明。

### 2026-12-20

- 安全公告：IBM 在 18 Dec 2026 發布 node/7301647（NGINX HTTP/2 模組，CVE-2026-123633、CVE-2026-123007，CVSS 8.1）與 node/7301650（Java4Shell，CVE-2026-114938，CVSS 8.1）。受影響：IBM Concert Software 1.0.0 - 3.1.0.4-patch01。修正版（照公告的表格）：Platform(free-standing) 3.0.4.1；Platform (bundled with Protect) 3.0.4.1；Protect 3.1.0.5；Concert 2.4.0 for Sov Core 2.4.0-prerelease06。Workarounds and Mitigations：None。來源：https://www.ibm.com/support/pages/node/7301647 → [當天產品動態](../daily/2026-12-20/products.md)
- 無法確認（個別項目，產品狀態不受影響）：公告的修正版編號（Platform、Protect）和文件站的版本（最新 3.1.0.3）怎麼對應沒有查到；沒有確認新版映像已經在 ICR 上；沒有實際升級。

### 2026-12-11

- 安全公告：IBM 在 10 December 2026 發布兩張 IBM Concert Software 的安全公告。「Multiple Vulnerabilities in IBM Concert Software」（node/7299870）：Concert Workflows，85 個不重複的 CVE，受影響版本 1.0 到 3.0.0，修正版本 3.0.1.1；CVSS 較高的有 CVE-2025-68121（10）、CVE-2026-33937（9.8）、CVE-2026-22732（9.1）、CVE-2026-32635（9）、CVE-2026-23949（8.6）、CVE-2026-24842（8.2）。「IBM Concert Software is affected by a security vulnerability (CVE-2025-56005)」（node/7299963）：PLY 3.11 的不安全功能可造成遠端執行程式，CVSS 9.8，受影響版本 1.0 到 3.1.0.3，修正是 3.1.0.4-patch01，從 IBM Entitled Registry 取得。文件站 What's new 仍只列到 3.1.0.3。來源：https://www.ibm.com/support/pages/node/7299870 ；https://www.ibm.com/support/pages/node/7299963 → [當天產品動態](../daily/2026-12-11/products.md)
- 無法確認（個別項目，產品狀態不受影響）：第一張公告的 85 個 CVE 沒有逐一查；3.1.0.4 的 release notes 還沒出現在文件站。

### 2026-11-22

- 安全公告：Security Bulletin「Multiple Vulnerabilities in IBM Concert Software」(node/7297667，2026-11-21)，56 個 CVE，最高 CVSS 9.8（CVE-2026-96760，CISA ADP）；受影響版本 1.0 到 3.0.1.1，修補版本 3.1.0。來源：https://www.ibm.com/support/pages/node/7297667 → [當天產品動態](../daily/2026-11-22/products.md)
- 無法確認（個別來源，產品狀態不受影響）：56 個 CVE 只抄錄分數最高的 7 個；roadmap 頁今天沒有用瀏覽器重新打開。

### 2026-11-20

- 安全公告（建立基準時看到，不算當天更新）：以「IBM Concert Software」查到的最新公告：Multiple Vulnerabilities in IBM Concert Software(node/7296252)；建立基準，不在最近 7 天內，未逐則打開。來源：https://www.ibm.com/support/pages/node/7296252
