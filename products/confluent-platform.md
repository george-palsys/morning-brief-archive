# Confluent Platform

[← 26 項產品現況](README.md)

- 原廠：Confluent
- 最後檢查：2027-01-01
- 當天狀態：有更新

## 各來源目前看到的最新一筆

| 來源 | 類別 | 工具 | 最新一筆 | 日期 | 檢查結果 |
|---|---|---|---|---|---|
| [Confluent Platform Release Notes](https://docs.confluent.io/platform/current/release-notes/index.html) | 新版本 | — | Confluent Platform 8.4（最新 patch 8.4.2；changelog 寫 Released December 2026） | 2026-12 | 讀得到 |
| [Security Advisories and Security Release Notes(Confluent Support Portal)](https://support.confluent.io/hc/en-us/sections/360008413952-Security-Advisories-and-Security-Release-Notes) | 安全公告 | — | CVE-2026-123633 and CVE-2026-123007 NGINX Vulnerabilities Notification（無 CONFSA 編號）；有編號的最新是 CONFSA-2026-37 | 2026-11-19 | 讀得到 |

## 最近動態

新的在上面，每天往上累加，舊的不刪。

### 2027-01-01

- 新版本：Confluent Platform 8.4.2（changelog 寫 Released December 2026，沒有寫哪一天；2027-01-01 第一次讀到）。DEK Registry 以後只把 VAULT_TOKEN 或 VAULT_APPROLE_ROLE_ID、VAULT_APPROLE_SECRET_ID 送到和 VAULT_ADDR 相符、或列在新環境變數 VAULT_TRUSTED_ADDRESSES 的 Vault 位址；靠伺服器自己的 Vault 憑證使用共用 hcvault KEK 的環境，升級前要先設其中一個，否則加解密會失敗。共用 KEK 的 KMS 機密屬性不再出現在 DEK Registry 的回應裡。 → [當天產品動態](../daily/2027-01-01/products.md)
- 無法確認（個別項目，產品狀態不受影響）：8.4.2 的發布日只有月份；changelog 的完整內容沒有逐條讀；這項變更是不是安全性修正，Confluent 沒有寫；沒有實際升級過。

### 2026-11-25

- 安全公告：CONFSA-2026-38（2026-11-19 發布，今天補列）：Confluent Manager for Apache Flink 2.4.0 到 2.4.4 與 2.5.0 的驗證與授權繞過（使用遠端 MDS 且 CMF 與 MDS 之間用 mTLS 時），CVSS 3.1 為 8.8，修正版 2.4.5 與 2.5.1，沒有 CVE 編號。來源：https://support.confluent.io/hc/en-us/articles/54012122578068-CONFSA-2026-38-Confluent-Platform-Vulnerability-Authentication-and-Authorization-Bypass-in-Con → [當天產品動態](../daily/2026-11-25/products.md)

### 2026-11-20

- 安全公告：CONFSA-2026-37：OpenJDK「Java4Shell」（CVE-2026-114938）影響 Confluent Platform，CP 映像檔尚無修補版，先加 JVM 參數緩解。來源：https://support.confluent.io/hc/en-us/articles/55810725278740-CONFSA-2026-37-CVE-2026-114938-Confluent-Cloud-and-Confluent-Platform-OpenJDK-vulnerability-Java4Shell → [當天產品動態](../daily/2026-11-20/products.md)
- 安全公告：Confluent 公告：NGINX 兩個未經驗證 RCE 漏洞不影響自管的 Confluent Platform。來源：https://support.confluent.io/hc/en-us/articles/55810997025556-CVE-2026-123633-and-CVE-2026-12300-NGINX-Vulnerabilities-Notification → [當天產品動態](../daily/2026-11-20/products.md)
- 無法確認（個別來源，產品狀態不受影響）：NGINX 通知的第二個 CVE 編號，標題寫 CVE-2026-12300、內文寫 CVE-2026-123007，哪一個正確未確認；兩則公告都沒有寫 CVSS 分數。
