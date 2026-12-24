# Coverity

[← 26 項產品現況](README.md)

- 原廠：Black Duck
- 最後檢查：2026-12-25
- 當天狀態：無更新

## 各來源目前看到的最新一筆

| 來源 | 類別 | 工具 | 最新一筆 | 日期 | 檢查結果 |
|---|---|---|---|---|---|
| [Polaris release notes（會列出支援的 Coverity 版本與變更）](https://docs.blackduck.com/r/polaris/black-duck-polaris-platform/polaris-release-notes.html) | 新版本 | — | December 2026（頁面 Last Updated 12/18/2026） | 2026-12-18 | 讀得到 |
| [Black Duck News Releases](https://news.blackduck.com/) | 新版本 | — | Dec 4, 2026：Black Duck Named a Leader in the 2026 Gartner® Magic Quadrant™ for Application Security Testing for Ninth Consecutive Year | 2026-12-04 | 讀得到 |
| [Coverity Connect CVE-2026-1496 安全公告（作為公告管道的範例）](https://www.blackduck.com/blog/coverity-connect-cve-2026-1496-security-advisory.html) | 安全公告 | — | Coverity Connect CVE-2026-1496 security advisory（March 26, 2026） | 2026-03-26 | 讀得到 |
| [Coverity Release Notes（地端版，docs.blackduck.com）](https://docs.blackduck.com/r/coverity/latest/coverity-documentation/coverity-2026.9.1-release-notes.html) | 新版本 | — | Coverity 2026.12.0（頁面 Last Updated 12/22/2026；在 coverity-current-release-notes.html，清單上的網址仍是 2026.9.1 那一頁） | 2026-12-22 | 讀得到 |

## 最近動態

新的在上面，每天往上累加，舊的不刪。

### 2026-12-24

- 新版本：文件站出現 Coverity 2026.12.0 Release Notes（頁面 Last Updated 12/22/2026，沒有讀到發布日期）。新版介面預設開啟（舊版仍可用）、CWE Top 25 篩選與報表、AI 輔助分類支援 DeepSeek、支援 Java 27、Rust 新增 INFINITE_LOOP／USE_AFTER_FREE／RISKY_CRYPTO 三個檢查器、C/C++ 新增 Clang 23 與 MSVC 14.51 等編譯器。 → [當天產品動態](../daily/2026-12-24/products.md)
- 無法確認（個別項目，產品狀態不受影響）：頁面上沒有讀到 2026.12.0 的發布日期，日期用的是頁面的 Last Updated；只讀了頁面最前面約 3,500 個字元；沒有實際安裝。

### 2026-12-03

- 安全公告：Polaris release notes 的「December 2026」一節（頁面 Last Updated 12/02/2026）寫 Polaris 支援 Coverity 2026.9.1，並寫 2026.9.1 含安全更新（trust store 移除受 eMudhra 憑證外洩事件影響的中繼 CA、相依元件與執行環境更新、Apache Tomcat 升級），原文「Action required: Upgrade to Coverity 2026.9.1 as soon as possible. All prior versions are affected.」；另修正 2026.9.0 讓 SAST 分析時間變長的問題，並移除對 Coverity 2025.9.1 的支援。這一筆出自 Polaris 的頁面，Coverity 自己的 release notes 仍是 2026.9.1（2026-11-24）。來源：https://docs.blackduck.com/r/polaris/black-duck-polaris-platform/polaris-release-notes.html → [當天產品動態](../daily/2026-12-03/products.md)
- 無法確認（個別項目，產品狀態不受影響）：這一節沒有列 CVE 編號；「All prior versions are affected」是否適用地端版的每個元件無法確認。

### 2026-11-20

- 新版本：Coverity 2026.9.1 release notes 上線：用戶端不再安裝內建 ca-certs.pem，改用作業系統信任憑證庫。來源：https://docs.blackduck.com/r/coverity/latest/coverity-documentation/coverity-2026.9.1-release-notes.html → [當天產品動態](../daily/2026-11-20/products.md)
- 無法確認（個別來源，產品狀態不受影響）：Polaris release notes：文件集發布日由 2026-11-18 變為 2026-11-19，但最上方標題仍是 November 2026，無法判定哪一項內容有改。
