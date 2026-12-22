# QSE

[← 26 項產品現況](README.md)

- 全名：IBM Quantum Safe Explorer
- 原廠：IBM
- 最後檢查：2026-12-23
- 當天狀態：無更新

## 各來源目前看到的最新一筆

| 來源 | 類別 | 工具 | 最新一筆 | 日期 | 檢查結果 |
|---|---|---|---|---|---|
| [Quantum Safe Explorer release notes](https://www.ibm.com/docs/en/quantum-safe/quantum-safe-explorer/2.x?topic=release-notes) | 新版本 | — | 2.4.0.0（讀自 What's new 頁） | 2026-12-18 | 讀得到 |
| [Security Bulletin - IBM Quantum Safe Explorer is affected by multiple vulnerabilities（作為公告管道的範例）](https://www.ibm.com/support/pages/security-bulletin-ibm-quantum-safe-explorer-affected-multiple-vulnerabilities-1) | 安全公告 | — | node/7298642 | 2026-11-30 | 讀得到 |
| [IBM Security Bulletins 入口，以產品名 Quantum Safe Explorer 查詢](https://www.ibm.com/support/pages/bulletin/) | 安全公告 | — | node/7300655 | 2026-12-15 | 讀得到 |

## 最近動態

新的在上面，每天往上累加，舊的不刪。

### 2026-12-19

- 新版本：IBM Quantum Safe Explorer 2.4.0.0（Release date: 18 December 2026）。新增 Interface discovery 掃描（介面、通訊協定、傳輸層安全設定與密碼學資訊；可從 VS Code、Bob IDE 或命令列執行；結果有 Table 與 Map 檢視；CBOM 對齊 CycloneDX CBOM 2.0，檔名 interfaces_discovery_cbom.json）、Go 語言的密碼學分析、預設與自訂的掃描排除項目。來源：https://www.ibm.com/docs/en/quantum-safe/quantum-safe-explorer/2.x?topic=release-notes → [當天產品動態](../daily/2026-12-19/products.md)
- 無法確認（個別項目，產品狀態不受影響）：Release notes 頁沒有跟著更新（Last Updated 2026-10-26）；支援的 Go 版本、離線安裝包與升級步驟沒有讀；沒有實際安裝。

### 2026-12-16

- 安全公告：IBM 在 2026-12-15 發布 node/7300655「IBM Quantum Safe Explorer is affected by multiple vulnerabilities」，查詢清單列為 Low。受影響的是 2.2.2 到 2.3.3.2，修正版是 2.4.0.0（Passport Advantage）。頁面上不重複的 CVE 編號數到 216 個，核對過的有 CVE-2026-82596（3.3）、CVE-2026-56851（7.5）、CVE-2026-59171（5.9）。來源：https://www.ibm.com/support/pages/node/7300655 → [當天產品動態](../daily/2026-12-16/products.md)
- 無法確認（個別項目，產品狀態不受影響）：文件站的 What's new 頁還沒有 2.4.0.0 的說明，功能變動無法確認；216 個 CVE 只核對了三個；2.4.0.0 沒有實際下載。

### 2026-12-01

- 新版本：What's new 頁最上面多了 IBM Quantum Safe Explorer 2.3.3.2（Release date 30 November 2026），內容是「Security and stability improvements」，fix pack 在 Passport Advantage 的 2.3.3.2 e-Assembly。來源：https://www.ibm.com/docs/en/quantum-safe/quantum-safe-explorer/2.x?topic=notes-whats-new → [當天產品動態](../daily/2026-12-01/products.md)
- 安全公告：node/7298642（2026-11-30）「IBM Quantum Safe Explorer is affected by multiple vulnerabilities」，受影響版本 2.2.2 到 2.3.3.1，修正版本 2.3.3.2，沒有緩解做法。列 15 個 CVE：CVE-2025-24813（9.8）、CVE-2026-101356（9.1）、CVE-2026-103119（9.1）、CVE-2026-101296（8.1）、CVE-2026-88041（7.5）、CVE-2026-93446（7.5）、CVE-2023-44487（7.5）、CVE-2026-74048（6.5）、CVE-2026-110257（5.5）、CVE-2026-110258（5.5）、CVE-2026-110259（5.5）、CVE-2026-110260（5.5）、CVE-2026-110261（5.5）、CVE-2026-110263（5.5）、CVE-2026-110591（5.5）。來源：https://www.ibm.com/support/pages/node/7298642 → [當天產品動態](../daily/2026-12-01/products.md)
- 無法確認（個別項目，產品狀態不受影響）：15 個 CVE 各自在哪一個元件沒有逐一查。

### 2026-11-27

- 修補：IBM Quantum Safe Explorer 2.3.3.1（Release date: 23 October 2026；What's new 頁 Last Updated 2026-10-26）。內容只有「Security and stability improvements」，fix pack 映像在 IBM Passport Advantage 的 2.3.3.1 e-Assembly；頁面沒有列 CVE 編號。發布日早於先前每一份晨報，先前漏列，2026-11-27 補上。來源：https://www.ibm.com/docs/en/quantum-safe/quantum-safe-explorer/2.x?topic=notes-whats-new → [當天產品動態](../daily/2026-11-27/products.md)
- 無法確認（個別項目，產品狀態不受影響）：2.3.3.1 修了哪些 CVE 頁面沒有寫；它和安全公告 node/7293815（2026-10-23）是不是同一件事沒有寫明；先前為什麼漏掉沒有查到。
