# JBCS httpd

[← 26 項產品現況](README.md)

- 全名：Red Hat JBoss Core Services Apache HTTP Server
- 原廠：Red Hat
- 最後檢查：2026-12-23
- 當天狀態：無更新

## 各來源目前看到的最新一筆

| 來源 | 類別 | 工具 | 最新一筆 | 日期 | 檢查結果 |
|---|---|---|---|---|---|
| [Red Hat JBoss Core Services 文件首頁（含各 Service Pack Release Notes）](https://docs.redhat.com/en/documentation/red_hat_jboss_core_services) | 新版本 | — | 2.4.62 Service Pack 9 | 2026-12-16 | 已轉址 |
| [Red Hat Product Errata，以產品 Red Hat JBoss Core Services 篩選](https://access.redhat.com/errata-search/) | 安全公告 | — | RHSA-2026:115150（另有 RHSA-2026:115147） | 2026-12-16 | 讀得到 |

## 最近動態

新的在上面，每天往上累加，舊的不刪。

### 2026-12-17

- 安全公告：Red Hat 在 2026-12-16 發布 RHSA-2026:115150 與 RHSA-2026:115147（JBoss Core Services Apache HTTP Server 2.4.62 SP9，Critical），取代 SP8，修補 CVE-2026-137827（mod_http2 競爭條件，Critical，CVSS 9.8；要同時啟用 HTTP/2 與反向 DNS 查詢才會觸發，緩解方式是停用 HTTP/2）與 CVE-2026-130807（mod_ssl use-after-free，Important，7.5）。來源：https://access.redhat.com/errata/RHSA-2026:115150 → [當天產品動態](../daily/2026-12-17/products.md)
- 無法確認（個別項目，產品狀態不受影響）：兩份公告哪一份是 RPM、哪一份是壓縮檔沒有核對；文件站仍只列到 Service Pack 8，SP9 的 release notes 還沒有上架；SP9 沒有實際安裝。

### 2026-12-04

- 新版本、安全公告：2026-12-03 發布 JBoss Core Services Apache HTTP Server 2.4.62 Service Pack 8，取代 SP7。安全公告 RHSA-2026:106969（text-only，x86_64）與 RHSA-2026:106968（RHEL 8 RPM），都是 Important。修 CVE-2026-104269（mod_security 的 multipart filename 參數解析不一致，可繞過檢查；Red Hat 評 CVSS 3.1 為 8.6）與 CVE-2026-106023（mod_md 的 NULL pointer dereference，阻斷服務；CVSS 3.1 為 7.5）。Release notes 寫沒有新功能；RPM 只提供 RHEL 8。來源：https://docs.redhat.com/en/documentation/red_hat_jboss_core_services/2.4.62/html/red_hat_jboss_core_services_apache_http_server_2.4.62_service_pack_8_release_notes/index → [當天產品動態](../daily/2026-12-04/products.md)
- 無法確認（個別項目，產品狀態不受影響）：兩個 CVE 有沒有被實際利用，讀到的頁面沒有寫。

### 2026-11-20

- 新版本：JBoss Core Services Apache HTTP Server 2.4.62 Service Pack 7 發布，取代 SP6，內含 Critical 等級安全修補（RHSA-2026:100552 / 100550）。來源：https://docs.redhat.com/en/documentation/red_hat_jboss_core_services/2.4.62/html-single/red_hat_jboss_core_services_apache_http_server_2.4.62_service_pack_7_release_notes/index → [當天產品動態](../daily/2026-11-20/products.md)
