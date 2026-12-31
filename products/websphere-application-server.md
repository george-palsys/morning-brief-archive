# WebSphere Application Server

[← 26 項產品現況](README.md)

- 原廠：IBM
- 最後檢查：2027-01-01
- 當天狀態：無更新

## 各來源目前看到的最新一筆

| 來源 | 類別 | 工具 | 最新一筆 | 日期 | 檢查結果 |
|---|---|---|---|---|---|
| [Fix list for IBM WebSphere Application Server traditional V9](https://www.ibm.com/support/pages/node/715559) | 新版本 | — | 9.0.5.29 | 2026-09-08 | 讀得到 |
| [Fix list for WebSphere Application Server V8.5(8.5.5.x)](https://www.ibm.com/support/pages/node/611243) | 新版本 | — | 8.5.5.31 | 2026-09-08 | 讀得到 |
| [Recommended updates for WebSphere Application Server](https://www.ibm.com/support/pages/node/715553) | 新版本 | — | 頁面 Modified 2026-12-14（Liberty 26.0.0.12、9.0.5.30、8.5.5.32 的預計日期都是 TBD） | 2026-12-14 | 讀得到 |
| [fix list 中標示 Security APAR 的項目；另查 IBM Security Bulletins 入口](https://www.ibm.com/support/pages/node/715559) | 安全公告 | — | 9.0.5.29 | 2026-09-08 | 讀得到 |
| [IBM Security Bulletins 入口，以產品名 WebSphere Application Server 查詢（不帶 IBM）](https://www.ibm.com/support/pages/bulletin/) | 安全公告 | — | node/7302928 | 2026-12-29 | 讀得到 |

## 最近動態

新的在上面，每天往上累加，舊的不刪。

### 2026-12-31

- 安全公告：IBM node/7302928（2026-12-29），隨附的 IBM Java SDK 共 13 個 CVE（2026 年 11 月例行修補加上延後處理的），WebSphere Application Server 8.5 與 9.0 受影響。修正：9.0 把 SDK 更新到 Version 8 SR8 FP76；8.5.0.0 到 8.5.5.31 套 DT510571 的 interim fix（8.5.5.11 以後、使用 SDK 8），或等 8.5.5.32（公告寫 targeted availability 1Q 2027）。沒有暫時措施。公告上分數最高的五個是 CVE-2026-122089（8.8）、CVE-2026-127175、CVE-2026-123825、CVE-2026-120510、CVE-2026-125919（各 8.1）。 → [當天產品動態](../daily/2026-12-31/products.md)
- 無法確認（個別項目，產品狀態不受影響）：其餘 8 個 CVE 沒有逐一查證；公告指向的「IBM Java SDK Security Bulletin」（完整清單）沒有打開；公告寫這些 CVE「might affect some configurations」，哪些設定受影響沒有寫；沒有實際更新過 SDK。

### 2026-12-17

- 安全公告：IBM 在 2026-12-15 發布 node/7300780（CVE-2026-137661，缺少驗證導致可刪除任意檔案，CVSS 3.1 9.1，影響 9.0 與 8.5，修正是 APAR DT508542 的 interim fix 加手動步驟，或 9.0.5.30、8.5.5.32，預計 1Q2027）與 node/7300800（CVE-2026-148670，SSRF，CVSS 3.1 8.7，traditional 的修正是 APAR DT508966 的 interim fix）。來源：https://www.ibm.com/support/pages/node/7300780 → [當天產品動態](../daily/2026-12-17/products.md)
- 無法確認（個別項目，產品狀態不受影響）：APAR DT508542 的手動步驟沒有打開看；CVE-2026-148670 在 traditional 要什麼設定才受影響，公告沒有寫；interim fix 沒有實際下載。

### 2026-12-03

- 安全公告：IBM Java SDK 2026 年 10 月 CPU（node/7298902，2026-12-01），40 個 CVE，最高是 CVE-2026-114820 與 CVE-2026-91403（都是 9.1，CVSS 3.1，公告標示來源是 Oracle）。受影響 WAS 9.0 與 8.5。WAS 9.0 更新到 IBM SDK, Java Technology Edition Version 8 SR8 FP75；WAS 8.5.0.0 到 8.5.5.32 套 DT507831 的 interim fix，或等 8.5.5.33（目標 2027 年第一季）。Workarounds：None。來源：https://www.ibm.com/support/pages/node/7298902 → [當天產品動態](../daily/2026-12-03/products.md)
- 無法確認（個別項目，產品狀態不受影響）：公告寫只有部分設定受影響，哪些設定會中沒有逐一對照；recommended updates 頁（Modified 30 November 2026）上 9.0.5.30 與 8.5.5.32 的預計日期仍是 TBD。

還沒有紀錄。
