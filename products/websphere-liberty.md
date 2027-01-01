# WebSphere Liberty

[← 26 項產品現況](README.md)

- 原廠：IBM
- 最後檢查：2027-01-02
- 當天狀態：無更新

## 各來源目前看到的最新一筆

| 來源 | 類別 | 工具 | 最新一筆 | 日期 | 檢查結果 |
|---|---|---|---|---|---|
| [Fix list for IBM WebSphere Application Server Liberty](https://www.ibm.com/support/pages/node/715557) | 新版本 | — | 26.0.0.11 | 2026-11-03 | 讀得到 |
| [Recommended updates for WebSphere Application Server](https://www.ibm.com/support/pages/node/715553) | 新版本 | — | 頁面 Modified 2026-12-14（26.0.0.11 已發布 2026-11-03；26.0.0.12 的預計日期是 TBD） | 2026-12-14 | 讀得到 |
| [fix list 中標示 Security APAR 的項目；另查 IBM Security Bulletins 入口](https://www.ibm.com/support/pages/node/715557) | 安全公告 | — | 26.0.0.11 | 2026-11-03 | 讀得到 |
| [IBM Security Bulletins 入口，以產品名 WebSphere Application Server Liberty 查詢（不帶 IBM）](https://www.ibm.com/support/pages/bulletin/) | 安全公告 | — | node/7302928（Liberty 的查詢名稱查不到，從 WebSphere Application Server 的查詢讀到） | 2026-12-29 | 讀得到 |

## 最近動態

新的在上面，每天往上累加，舊的不刪。

### 2026-12-31

- 安全公告：IBM node/7302928（2026-12-29），和 WebSphere Application Server 同一份。隨附的 IBM Java SDK 共 13 個 CVE，WebSphere Application Server - Liberty（Continuous Delivery）受影響；修正是把 Java 換成 IBM SDK, Java Technology Edition Version 8 SR8 FP76，沒有暫時措施。公告上分數最高的五個是 CVE-2026-122089（8.8）、CVE-2026-127175、CVE-2026-123825、CVE-2026-120510、CVE-2026-125919（各 8.1）。 → [當天產品動態](../daily/2026-12-31/products.md)
- 無法確認（個別項目，產品狀態不受影響）：Liberty 的查詢名稱今天查不到這一筆，是從 WebSphere Application Server 的查詢讀到的；用 IBM Semeru Runtimes 的 Liberty 要更新到哪一版，公告沒有寫，Semeru 的公告今天沒有查；其餘 8 個 CVE 沒有逐一查證。

### 2026-12-17

- 安全公告：IBM 在 2026-12-15 發布 node/7300776（Apache James Mime4J 的 CVE-2026-85111，CVSS 4.0 8.7，與 CVE-2026-85108，CVSS 3.1 7.5；Liberty 17.0.0.3 到 26.0.0.11 啟用 restfulWS-3.0、3.1 或 4.0 時受影響；APAR DT507377）與 node/7300800（CVE-2026-148670，SSRF，CVSS 3.1 8.7；使用 sipServlet-1.1 時受影響；APAR DT508963）。修正版 27.0.0.1 預計 1Q2027。來源：https://www.ibm.com/support/pages/node/7300776 → [當天產品動態](../daily/2026-12-17/products.md)
- 無法確認（個別項目，產品狀態不受影響）：四個 interim fix（含昨天的兩個）能不能一起裝，公告沒有寫；interim fix 沒有實際下載。

### 2026-12-16

- 安全公告：IBM 在 2026-12-15 發布 node/7300748（CVE-2026-92877，JAXB 的 XXE，CVSS 4.0 8.3，要啟用 jaxb-2.2、xmlBinding-3.0 或 xmlBinding-4.0；interim fix 是 APAR DT507490）與 node/7300691（CVE-2026-136658，錯誤訊息洩漏敏感資訊，CVSS 3.1 7.7，要啟用 restConnector-1.0 或 restConnector-2.0；interim fix 是 APAR DT508623）。兩份都影響 Liberty 17.0.0.3 到 26.0.0.11，修正版是 27.0.0.1（預計 1Q2027），Workarounds 寫沒有。來源：https://www.ibm.com/support/pages/node/7300748 與 https://www.ibm.com/support/pages/node/7300691 → [當天產品動態](../daily/2026-12-16/products.md)
- 無法確認（個別項目，產品狀態不受影響）：interim fix 今天沒有實際下載或安裝；27.0.0.1 的確切日期公告只寫 1Q2027。

### 2026-12-03

- 安全公告：IBM Java SDK 2026 年 10 月 CPU（node/7298902，2026-12-01），40 個 CVE，最高是 CVE-2026-114820 與 CVE-2026-91403（都是 9.1，CVSS 3.1，公告標示來源是 Oracle）。Liberty 所有版本列為受影響，修正是把 IBM SDK, Java Technology Edition 更新到 Version 8 SR8 FP75。Workarounds：None。來源：https://www.ibm.com/support/pages/node/7298902 → [當天產品動態](../daily/2026-12-03/products.md)
- 無法確認（個別項目，產品狀態不受影響）：Liberty 跑在 IBM Semeru Runtime 或其他 JDK 時要更新到哪一版，公告沒有寫；26.0.0.12 的預計日期仍是 TBD。

### 2026-11-24

- 安全公告：CVE-2026-16192（restConnector 阻斷服務，IBM 評 CVSS 3.1 為 7.1）的公告 node/7281648 在公告清單上的日期變成 2026-11-23。公告初次發布是 2026-07-28，受影響 17.0.0.3 到 26.0.0.8，修正在 APAR DT496294 的 interim fix 或 26.0.0.9 之後的版本。來源：https://www.ibm.com/support/pages/node/7281648 → [當天產品動態](../daily/2026-11-24/products.md)
- 無法確認（個別項目，產品狀態不受影響）：公告在 2026-11-23 改了哪些內容沒有查到，Change History 沒有 11 月的紀錄。
