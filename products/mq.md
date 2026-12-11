# MQ

[← 26 項產品現況](README.md)

- 原廠：IBM
- 最後檢查：2026-12-12
- 當天狀態：無更新

## 各來源目前看到的最新一筆

| 來源 | 類別 | 工具 | 最新一筆 | 日期 | 檢查結果 |
|---|---|---|---|---|---|
| [What's new and changed in IBM MQ 10.0.0](https://www.ibm.com/docs/en/ibm-mq/10.0.x?topic=mq-whats-new-changed-in-1000) | 新版本 | — | 頁面 Last Updated 2026-10-22 | 2026-10-22 | 讀得到 |
| [What's new and changed in IBM MQ 10.0.x Continuous Delivery](https://www.ibm.com/docs/en/ibm-mq/10.0.x?topic=am-whats-new-changed-in-mq-100x-continuous-delivery) | 新版本 | — | MQ 10.0.1 | 2026-10-22 | 讀得到 |
| [What's new and changed in IBM MQ 9.4.x Continuous Delivery](https://www.ibm.com/docs/en/ibm-mq/9.4.x?topic=am-whats-new-changed-in-mq-94x-continuous-delivery) | 新版本 | — | MQ 9.4.5 | 2026-05-07 | 讀得到 |
| [What's new and changed in IBM MQ 9.4.0(LTS)](https://www.ibm.com/docs/en/ibm-mq/9.4.x?topic=mq-whats-new-changed-in-940) | 新版本 | — | 頁面 Last Updated 2026-05-07 | 2026-05-07 | 讀得到 |
| [IBM Security Bulletins 入口，以產品名 IBM MQ 查詢](https://www.ibm.com/support/pages/bulletin/) | 安全公告 | — | node/7284889（與 node/7284887、node/7284538 同為 2026-12-08） | 2026-12-08 | 讀得到 |

## 最近動態

新的在上面，每天往上累加，舊的不刪。

### 2026-12-09

- 安全公告：IBM MQ 內含的 WebSphere Application Server Liberty 有 3 個 CVE（node/7284889，2026-12-08；CVE-2026-50645、CVE-2026-9322、CVE-2026-9171，都是 7.5，阻斷服務；元件 REST API and Console）。來源：https://www.ibm.com/support/pages/node/7284889 → [當天產品動態](../daily/2026-12-09/products.md)
- 安全公告：IBM MQ 內含的 WebSphere Application Server Liberty 有 2 個 CVE（node/7284887，2026-12-08；CVE-2026-9320 是 5.9、CVE-2026-8646 是 7.4，阻斷服務與 HTTP request smuggling；元件 REST API and Console）。來源：https://www.ibm.com/support/pages/node/7284887 → [當天產品動態](../daily/2026-12-09/products.md)
- 安全公告：IBM i 上 Advanced Message Security 用的 OpenSSL 有 15 個 CVE（node/7284538，2026-12-08；CVE-2026-34180 是 7.5、CVE-2026-34181 是 7.4、CVE-2026-34182 是 9.1、CVE-2026-34183 是 7.5、CVE-2026-42764 是 7.5、CVE-2026-42766 是 5.9、CVE-2026-42767 是 5.9、CVE-2026-42768 是 3.7、CVE-2026-42769 是 5.3、CVE-2026-42770 是 3.7、CVE-2026-45445 是 7.5、CVE-2026-45446 是 4.8、CVE-2026-45447 是 8.8、CVE-2026-7383 是 8.1、CVE-2026-9076 是 7.5）。三則公告列的受影響版本相同：9.1.0.0 到 9.1.0.37 LTS、9.2.0.0 到 9.2.0.43 LTS、9.3.0.0 到 9.3.0.41 LTS、9.3.0.0 到 9.3.5.1 CD、9.4.0.0 到 9.4.0.25 LTS、9.4.0.0 到 9.4.5.1 CD、10.0.0.0。來源：https://www.ibm.com/support/pages/node/7284538 → [當天產品動態](../daily/2026-12-09/products.md)
- 無法確認（個別項目，產品狀態不受影響）：三則公告的網頁都轉到 IBM 登入頁，沒有登入，修正版本沒有讀到；內容讀自 IBM 安全公告查詢的紀錄。

### 2026-12-03

- 安全公告：IBM MQ 內含的 WebSphere Application Server Liberty 有 3 個 CVE（node/7293312，2026-12-02；CVE-2026-57819、CVE-2026-54225、CVE-2026-64958，都是 7.5；元件 REST API and Console；DT498516）。修正版：9.2 LTS 的 CSU 9.2.0.46、9.3 LTS 的 CSU 9.3.0.43、9.4 LTS 的 fix pack 9.4.0.30、10.0 LTS 的 10.0.0.6、9.4 CD 與 10.0 CD 的 10.0.1.0。來源：https://www.ibm.com/support/pages/node/7293312 → [當天產品動態](../daily/2026-12-03/products.md)
- 安全公告：IBM MQ 內含的 IBM Semeru Runtime 有 5 個 CVE（node/7293313，2026-12-02；CVE-2026-70906 是 7.5、CVE-2026-61308 是 6.8、CVE-2026-70907 是 5.3、CVE-2026-60589 是 3.7、CVE-2026-16440 是 5.7；DT498936）。公告列的修正版：9.2.0.46、9.3.0.43、10.0.0.6、10.0.1.0。來源：https://www.ibm.com/support/pages/node/7293313 → [當天產品動態](../daily/2026-12-03/products.md)
- 無法確認（個別項目，產品狀態不受影響）：兩份公告的 CVE 只記了分數，類型與攻擊條件沒有逐一讀。

### 2026-11-20

- 安全公告：IBM MQ 伺服器處理異常 MQINQ 請求時整數溢位，可造成阻斷服務（CVE-2026-18142，CVSS 7.1）。來源：https://www.ibm.com/support/pages/node/7294663 → [當天產品動態](../daily/2026-11-20/products.md)
