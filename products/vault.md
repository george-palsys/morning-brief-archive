# Vault

[← 26 項產品現況](README.md)

- 原廠：HashiCorp (IBM)
- 最後檢查：2026-12-09
- 當天狀態：有更新

## 各來源目前看到的最新一筆

| 來源 | 類別 | 工具 | 最新一筆 | 日期 | 檢查結果 |
|---|---|---|---|---|---|
| [Vault release notes（不帶版本號，固定指向最新版）](https://developer.hashicorp.com/vault/docs/updates/release-notes) | 新版本 | — | 2.2.2 | 2026-11-11 | 讀得到 |
| [Vault CHANGELOG(GitHub)](https://github.com/hashicorp/vault/blob/main/CHANGELOG.md) | 新版本 | — | 2.2.2 | 頁面沒有日期 | 讀得到 |
| [HashiCorp Security Bulletins（HCSEC，Discuss 論壇 security 分類）](https://discuss.hashicorp.com/c/security/52) | 安全公告 | — | HCSEC-2026-64（HashiCorp CI 系統的安全更新，不限單一產品；Vault 專屬的最新一筆仍是 HCSEC-2026-60） | 2026-12-07 | 讀得到 |
| [Security at HashiCorp](https://www.hashicorp.com/en/trust/security) | 安全公告 | — | 未記錄 | 頁面沒有日期 | 頁面沒有可比對的清單 |
| [IBM Security Bulletins 入口（IBM 也會為 Vault 發 Security Bulletin，例如 2026-11-12 那則）](https://www.ibm.com/support/pages/bulletin/) | 安全公告 | — | node/7296773 | 2026-11-13 | 讀得到 |

## 最近動態

新的在上面，每天往上累加，舊的不刪。

### 2026-12-09

- 安全公告：HashiCorp 發布 HCSEC-2026-64「Security Update Regarding HashiCorp CI Systems」（December 7, 2026），沒有 CVE 編號。12 月 5 日在 CI 系統發現疑似惡意的活動，正在調查建置、簽章與發布用的憑證是否遭未經授權存取；目前沒有證據顯示已發布的 community 或 enterprise 版本被動過手腳；暫時限制新版軟體發布；建議檢查紀錄、Terraform 相依套件用 lock file 固定、只用官方管道、暫時不要自動升級 HashiCorp 軟體。入侵指標：154.192.25[.]245、32.197.127[.]15、84.75.40[.]249、euploading[.]com、app.lhr[.]life。Vault 版本仍是 2.2.2。來源：https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems/78844 → [當天產品動態](../daily/2026-12-09/products.md)
- 無法確認（個別項目，產品狀態不受影響）：調查結果與是否需要重新驗證簽章或更換金鑰，公告還沒有寫；新聞媒體的後續報導沒有採用。

還沒有紀錄。
