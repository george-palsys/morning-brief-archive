# Instana

[← 26 項產品現況](README.md)

- 原廠：IBM
- 最後檢查：2027-01-01
- 當天狀態：有更新

## 各來源目前看到的最新一筆

| 來源 | 類別 | 工具 | 最新一筆 | 日期 | 檢查結果 |
|---|---|---|---|---|---|
| [Instana What's new](https://www.ibm.com/docs/en/instana-observability/saas?topic=notes-whats-new) | 新版本 | — | 1.0.329 | 2026-11-02 | 讀得到 |
| [Instana Release notes(SaaS)](https://www.ibm.com/docs/en/instana-observability/saas?topic=release-notes) | 新版本 | — | Self-Hosted Standard Edition 1.16.1 / Custom Edition 1.13.1 / Classic Edition 329-1（頁面 Last Updated 2026-12-18） | 2026-12-18 | 讀得到 |
| [Standard Edition release notes(Self-Hosted)](https://www.ibm.com/docs/en/instana-observability/standard/1.0.329?topic=releases-standard-edition-release-notes) | 新版本 | — | 1.16.1 | 2026-12-17 | 讀得到 |
| [Instana Security and compliance](https://www.ibm.com/docs/en/instana-observability/saas?topic=notes-security-compliance) | 安全公告 | — | 頁面 Last Updated 2026-08-27 | 2026-08-27 | 讀得到 |
| [Deprecated and removed features](https://www.ibm.com/docs/en/instana-observability/saas?topic=notes-deprecated-removed-features) | 生命週期 | — | 頁面 Last Updated 2026-11-05 | 2026-11-05 | 讀得到 |
| [IBM Security Bulletins（查詢名稱 Instana）](https://www.ibm.com/support/pages/bulletin/) | 安全公告 | — | node/7303316 | 2026-12-31 | 讀得到 |

## 最近動態

新的在上面，每天往上累加，舊的不刪。

### 2027-01-01

- 安全公告：IBM node/7303316（2026-12-31），IBM Observability with Instana (OnPrem) 帶到的元件共 44 個 CVE，Build 1.0.285 到 1.0.327 受影響，修正是 Build 1.0.329。沒有暫時措施。公告上 9.8 分、今天逐一查證的三個是 CVE-2026-19931（libcurl）、CVE-2026-42581（Netty）、CVE-2026-111497（Brotli，EPSS 0.99999）。 → [當天產品動態](../daily/2027-01-01/products.md)
- 無法確認（個別項目，產品狀態不受影響）：其餘 41 個 CVE 沒有逐一查證；CVE 的數量是用程式從公告文字數的；這些元件在 Instana 裡走不走得到有問題的程式，公告沒有寫；沒有實際升級過。

### 2026-12-26

- 安全公告：IBM node/7302657 與 node/7302546（都是 2026-12-24 初次發布），Instana 自架版（OnPrem）Build 1.0.285 到 1.0.327 受影響，修在 build 1.0.329，沒有暫時措施。第一份列 55 個 CVE，IBM 寫 CVSS 9.8 的六個是 CVE-2026-96760、CVE-2026-104056（Authlib）與 CVE-2026-112393、CVE-2026-112398、CVE-2026-112403、CVE-2026-112900（Pillow）；第二份是 go-openapi/spec 的四個弱點 WS-2026-0043 到 WS-2026-0046。 → [當天產品動態](../daily/2026-12-26/products.md)
- 無法確認（個別項目，產品狀態不受影響）：第一份其餘 49 個 CVE 沒有逐一查證；公告沒有寫這些函式庫用在哪個元件、能不能被利用；沒有實際升級過。

### 2026-12-22

- 安全公告：IBM 在 21 Dec 2026 發布 node/7301829（High），自架 Classic Edition 的 Build 1.0.285 到 1.0.327 受 5 個 CVE 影響（CVE-2026-123633、CVE-2026-123007、CVE-2026-121810、CVE-2026-113425、CVE-2026-123634，CVSS 都是 8.1），修在 Classic Edition 1.0.329，沒有替代做法。CVE-2026-123007 的 EPSS 是 0.90650。SaaS 1.0.329、Standard Edition 1.16.1、Custom Edition 1.13.1 都沒有變。來源：https://www.ibm.com/support/pages/node/7301829 → [當天產品動態](../daily/2026-12-22/products.md)

### 2026-12-19

- 新版本：Self-Hosted Standard Edition 1.16.1（17 December 2026，只能從 1.13.0 以後升級，內容是多個 CVE 的修補，沒有列編號）。發行說明總表（Last Updated 2026-12-18）另列 Custom Edition 1.13.1、Classic Edition（Docker）329-1。Standard Edition 1.16.0（頁面日期 26 November 2026，今天才比對到）：raw spans、synthetics 等資料改放 S3 相容的物件儲存（預設 SeaweedFS，升級時自動搬移）、離線打包可在 Windows 與 macOS 執行並支援續傳、離線套件加入 concert-gateway 映像。來源：https://www.ibm.com/docs/en/instana-observability/standard/1.0.329?topic=releases-standard-edition-release-notes → [當天產品動態](../daily/2026-12-19/products.md)
- 無法確認（個別項目，產品狀態不受影響）：1.16.1 修了哪些 CVE 頁面沒有列；1.16.0 是哪一天出現在頁面上的無法判斷；Custom Edition 1.13.1 與 Classic Edition 329-1 的日期與內容沒有讀。

### 2026-12-09

- 安全公告：「Security Bulletin: Multiple vulnerabilities in IBM Observability with Instana (OnPrem)」（node/7299558，2026-12-08）。libarchive 的 CVE-2026-5121（zisofs 區塊指標配置的 32 位元整數溢位，特製 ISO9660 映像可造成 heap buffer overflow；CWE-190；CVSS 9.8，CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H，來源 CISA ADP）。受影響 Build 1.0.285 到 1.0.327，build 1.0.329 修正，沒有替代的緩解方法。來源：https://www.ibm.com/support/pages/node/7299558 → [當天產品動態](../daily/2026-12-09/products.md)
- 無法確認（個別項目，產品狀態不受影響）：Instana 在什麼情況下會處理外來的 ISO9660 映像檔，公告沒有寫。

### 2026-11-28

- 安全公告：IBM Security Bulletin node/7298440（2026-11-27）「Multiple vulnerabilities in IBM Observability with Instana (OnPrem)」，自架版 Build 1.0.285 到 1.0.327 受影響，摘要寫修在 build 1.0.329；公告列 70 個 CVE，和 node/7297963 列的沒有重複。分數最高的是 8.7（CVSS 4.0，評分來源 security@apache.org），共四個，都在 Apache Thrift 的 NodeJS binding：CVE-2026-83745、CVE-2026-86535、CVE-2026-94646、CVE-2026-96294；另有 Eclipse Jetty 的 CVE-2026-19203（8.3，CVSS 4.0）與 CVE-2026-1605。來源：https://www.ibm.com/support/pages/node/7298440 → [當天產品動態](../daily/2026-11-28/products.md)
- 無法確認（個別項目，產品狀態不受影響）：70 個 CVE 沒有逐一抄錄；公告的修補說明欄位沒有讀到，「修在 build 1.0.329」出自公告摘要。

### 2026-11-25

- 安全公告：IBM Security Bulletin node/7297963（2026-11-24）「Multiple vulnerabilities in IBM Observability with Instana (OnPrem)」，自架版 Build 1.0.285 到 1.0.327 受影響，修在 build 1.0.329；公告列出的 CVE 包括 CVE-2023-4860（CVSS 9.6，NVD）、CVE-2024-7966（CVSS 8.8，CISA ADP）、CVE-2026-9998。來源：https://www.ibm.com/support/pages/node/7297963 → [當天產品動態](../daily/2026-11-25/products.md)
- 無法確認（個別項目，產品狀態不受影響）：公告的完整 CVE 清單沒有逐一抄錄。
