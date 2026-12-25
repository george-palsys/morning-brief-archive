# Vault

[← 26 項產品現況](README.md)

- 原廠：HashiCorp (IBM)
- 最後檢查：2026-12-26
- 當天狀態：無更新

## 各來源目前看到的最新一筆

| 來源 | 類別 | 工具 | 最新一筆 | 日期 | 檢查結果 |
|---|---|---|---|---|---|
| [Vault release notes（不帶版本號，固定指向最新版）](https://developer.hashicorp.com/vault/docs/updates/release-notes) | 新版本 | — | 2.2.3 | 2026-12-21 | 讀得到 |
| [Vault CHANGELOG(GitHub)](https://github.com/hashicorp/vault/blob/main/CHANGELOG.md) | 新版本 | — | 2.2.2 | 頁面沒有日期 | 讀得到 |
| [HashiCorp Security Bulletins（HCSEC，Discuss 論壇 security 分類）](https://discuss.hashicorp.com/c/security/52) | 安全公告 | — | HCSEC-2026-64（Updated: December 17, 2026；HashiCorp CI 系統的安全更新，不限單一產品；Vault 專屬的最新一筆仍是 HCSEC-2026-60） | 2026-12-17 | 讀得到 |
| [Security at HashiCorp](https://www.hashicorp.com/en/trust/security) | 安全公告 | — | 未記錄 | 頁面沒有日期 | 頁面沒有可比對的清單 |
| [IBM Security Bulletins 入口（IBM 也會為 Vault 發 Security Bulletin，例如 2026-11-12 那則）](https://www.ibm.com/support/pages/bulletin/) | 安全公告 | — | node/7296773 | 2026-11-13 | 讀得到 |

## 最近動態

新的在上面，每天往上累加，舊的不刪。

### 2026-12-23

- 新版本：2.2.3（Patch release，2026-12-21），含多項安全修正。會改變行為的兩項：allowed_parameters 有設非空值時，空值不再算符合；憑證登入不再信任 ocsp_ca_certificates 裡的憑證。Agent 與 Proxy 另有 require_request_header、快取、紀錄外洩的修正。release notes 沒有寫 CVE 或 HCSEC 編號。 → [當天產品動態](../daily/2026-12-23/products.md)
- 無法確認（個別項目，產品狀態不受影響）：2.2.3 的安全修正對應哪些 HCSEC 公告，頁面沒有寫；GitHub 的 CHANGELOG.md 還沒有 2.2.3 的段落；沒有實際升級。

### 2026-12-13

- 安全公告：HCSEC-2026-64 更新（Updated: December 11, 2026；Dec 11, 2026 18:25 UTC 的更新）。HCP Terraform 的環境遭未經授權存取，公告寫少數客戶受影響、已直接通知；HCP Terraform 維持暫停，調查進行中。自行安裝的 Vault、Terraform、Packer、Boundary、Consul、Nomad 仍寫不受影響，發行檔經查驗是真的。Vault 版本沒有變，仍是 2.2.2。來源：https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-11-2026/78844 → [當天產品動態](../daily/2026-12-13/products.md)
- 無法確認（個別項目，產品狀態不受影響）：「暫時不要自動升級」的建議是否解除，公告仍沒有寫；被存取的資料範圍公告沒有說明。

### 2026-12-10

- 安全公告：HCSEC-2026-64 後續（Updated Date December 9, 2026）。December 8, 2026（21:49 UTC）更新：惡意活動在 December 5, 2026 發現；Signore1 簽章金鑰調查完成，沒有證據顯示金鑰被入侵或帶走；12 月 4 日到 8 日沒有未經授權而成功的發布簽章；原始碼庫完整性檢查沒有發現被動過；Vault Enterprise 與 Community 版發布檔完整性已驗證；12 月 7 日的預防建議仍然有效。December 9, 2026（16:13 UTC）更新：HCP Terraform 環境發現未經授權的存取，已暫停 HCP Terraform 服務；自建與地端的 Vault、Terraform、Packer、Boundary、Consul、Nomad 不受影響、不在範圍內；releases.hashicorp.com 與 IBM Passport Advantage 上的發布檔已驗證為真；HashiCorp 維護的 Terraform provider 與 Vault plugin 已驗證發布完整性。沒有 CVE 編號，Vault 版本仍是 2.2.2。來源：https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems/78844 → [當天產品動態](../daily/2026-12-10/products.md)
- 無法確認（個別項目，產品狀態不受影響）：「暫時不要自動升級」的建議何時解除，12 月 9 日的更新沒有寫；Vault 的 credential engine 仍在調查範圍內；新聞媒體的後續報導沒有採用。

### 2026-12-09

- 安全公告：HashiCorp 發布 HCSEC-2026-64「Security Update Regarding HashiCorp CI Systems」（December 7, 2026），沒有 CVE 編號。12 月 5 日在 CI 系統發現疑似惡意的活動，正在調查建置、簽章與發布用的憑證是否遭未經授權存取；目前沒有證據顯示已發布的 community 或 enterprise 版本被動過手腳；暫時限制新版軟體發布；建議檢查紀錄、Terraform 相依套件用 lock file 固定、只用官方管道、暫時不要自動升級 HashiCorp 軟體。入侵指標：154.192.25[.]245、32.197.127[.]15、84.75.40[.]249、euploading[.]com、app.lhr[.]life。Vault 版本仍是 2.2.2。來源：https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems/78844 → [當天產品動態](../daily/2026-12-09/products.md)
- 無法確認（個別項目，產品狀態不受影響）：調查結果與是否需要重新驗證簽章或更換金鑰，公告還沒有寫；新聞媒體的後續報導沒有採用。

還沒有紀錄。
