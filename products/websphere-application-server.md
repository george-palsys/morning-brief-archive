# WebSphere Application Server

[← 26 項產品現況](README.md)

- 原廠：IBM
- 最後檢查：2026-12-24
- 當天狀態：無更新

## 各來源目前看到的最新一筆

| 來源 | 類別 | 工具 | 最新一筆 | 日期 | 檢查結果 |
|---|---|---|---|---|---|
| [Fix list for IBM WebSphere Application Server traditional V9](https://www.ibm.com/support/pages/node/715559) | 新版本 | — | 9.0.5.29 | 2026-09-08 | 讀得到 |
| [Fix list for WebSphere Application Server V8.5(8.5.5.x)](https://www.ibm.com/support/pages/node/611243) | 新版本 | — | 8.5.5.31 | 2026-09-08 | 讀得到 |
| [Recommended updates for WebSphere Application Server](https://www.ibm.com/support/pages/node/715553) | 新版本 | — | 頁面 Modified 2026-12-14（Liberty 26.0.0.12、9.0.5.30、8.5.5.32 的預計日期都是 TBD） | 2026-12-14 | 讀得到 |
| [fix list 中標示 Security APAR 的項目；另查 IBM Security Bulletins 入口](https://www.ibm.com/support/pages/node/715559) | 安全公告 | — | 9.0.5.29 | 2026-09-08 | 讀得到 |
| [IBM Security Bulletins 入口，以產品名 WebSphere Application Server 查詢（不帶 IBM）](https://www.ibm.com/support/pages/bulletin/) | 安全公告 | — | node/7300800（另有 node/7300780，只影響 traditional；node/7300776，只影響 Liberty） | 2026-12-15 | 讀得到 |

## 最近動態

新的在上面，每天往上累加，舊的不刪。

### 2026-12-17

- 安全公告：IBM 在 2026-12-15 發布 node/7300780（CVE-2026-137661，缺少驗證導致可刪除任意檔案，CVSS 3.1 9.1，影響 9.0 與 8.5，修正是 APAR DT508542 的 interim fix 加手動步驟，或 9.0.5.30、8.5.5.32，預計 1Q2027）與 node/7300800（CVE-2026-148670，SSRF，CVSS 3.1 8.7，traditional 的修正是 APAR DT508966 的 interim fix）。來源：https://www.ibm.com/support/pages/node/7300780 → [當天產品動態](../daily/2026-12-17/products.md)
- 無法確認（個別項目，產品狀態不受影響）：APAR DT508542 的手動步驟沒有打開看；CVE-2026-148670 在 traditional 要什麼設定才受影響，公告沒有寫；interim fix 沒有實際下載。

### 2026-12-03

- 安全公告：IBM Java SDK 2026 年 10 月 CPU（node/7298902，2026-12-01），40 個 CVE，最高是 CVE-2026-114820 與 CVE-2026-91403（都是 9.1，CVSS 3.1，公告標示來源是 Oracle）。受影響 WAS 9.0 與 8.5。WAS 9.0 更新到 IBM SDK, Java Technology Edition Version 8 SR8 FP75；WAS 8.5.0.0 到 8.5.5.32 套 DT507831 的 interim fix，或等 8.5.5.33（目標 2027 年第一季）。Workarounds：None。來源：https://www.ibm.com/support/pages/node/7298902 → [當天產品動態](../daily/2026-12-03/products.md)
- 無法確認（個別項目，產品狀態不受影響）：公告寫只有部分設定受影響，哪些設定會中沒有逐一對照；recommended updates 頁（Modified 30 November 2026）上 9.0.5.30 與 8.5.5.32 的預計日期仍是 TBD。

還沒有紀錄。
