# Palsys One

[← 26 項產品現況](README.md)

- 原廠：Palsys（底層為 HCL AppScan 雲端掃描）
- 最後檢查：2026-12-26
- 當天狀態：有更新

## 各來源目前看到的最新一筆

| 來源 | 類別 | 工具 | 最新一筆 | 日期 | 檢查結果 |
|---|---|---|---|---|---|
| [HCL AppScan on Cloud What's new](https://help.hcl-software.com/appscan/ASoC/appseccloud_whats_new_cm.html) | 新版本 | — | New on December 27, 2026 | 2026-12-27 | 讀得到 |
| [What's new in HCL AppScan 360°（頁面會提到 AppScan on Cloud 的整合更新）](https://help.hcl-software.com/appscan/360/2.2.0/360_whats_new.html) | 新版本 | — | 2.2.0 | 頁面沒有日期 | 讀得到 |

## 最近動態

新的在上面，每天往上累加，舊的不刪。

### 2026-12-26

- 新功能：HCL AppScan on Cloud「New on December 27, 2026」（2026-12-26 讀到，日期照來源頁）。AI 弱點關聯把 DAST 與 SAST 的問題互相對應，不再依賴 IAST，條件是兩種掃描都啟用 RapidFix；新增 AI 資產檢視（AI 代理、模型、MCP 伺服器、skills、AI 框架）；新增 NIST AI RMF 1.0 與 EU AI Act 的合規報告與政策；功能性使用者可在介面建立；Subscriptions 頁面顯示額度與用量。 → [當天產品動態](../daily/2026-12-26/products.md)
- 無法確認（個別項目，產品狀態不受影響）：來源頁的日期比讀到的日期晚一天，功能是不是已經上線無法從頁面確認；各功能的說明文件沒有打開。

### 2026-12-25

- 新版本：HCL AppScan on Cloud「New on December 24, 2026」。DAST 引擎更新到 10.13.1，包含修正 DAST 使用的 Node.js 套件的重大漏洞 CVE-2026-143945（V8 的 JSON 解析器 use-after-free；Red Hat 評 Important，CVSS 3.1 8.1）。雲端服務由 HCL 更新。 → [當天產品動態](../daily/2026-12-25/products.md)
- 無法確認（個別項目，產品狀態不受影響）：AppScan Presence 要不要跟著更新，What's new 沒有寫；Node.js 官方的公告沒有打開。

### 2026-12-18

- 新功能：HCL AppScan on Cloud「New on December 17, 2026」：Dynamic analysis engine 更新到 10.13.1；Vulnerable Component database 更新到 1.15，多 53 個 CVE 的檢查；新增偵測 Ruby2Shell（CVE-2026-132825）的侵入式 DAST 測試，Complete 與 Invasive 政策預設開啟，自訂政策要自己打開。來源：https://help.hcl-software.com/appscan/ASoC/appseccloud_whats_new_cm.html → [當天產品動態](../daily/2026-12-18/products.md)
- 無法確認（個別項目，產品狀態不受影響）：今天沒有實際跑掃描，Ruby2Shell 測試的效果與對目標系統的影響沒有測；SAST 與 IAST 有沒有對應的規則，頁面這一筆沒有寫。

### 2026-12-16

- 新功能：HCL AppScan on Cloud「New on December 15, 2026」：IAST .NET agent（1.17.7）加入 CVE-2026-142748（NemesIIS）與 CVE-2026-145705（IIS2Bleed）的偵測規則。來源：https://help.hcl-software.com/appscan/ASoC/appseccloud_whats_new_cm.html → [當天產品動態](../daily/2026-12-16/products.md)
- 無法確認（個別項目，產品狀態不受影響）：1.17.7 的 agent 今天沒有實際安裝，偵測效果沒有測；DAST 有沒有對應的規則，頁面這一筆沒有寫。

### 2026-12-15

- 新版本：HCL AppScan on Cloud「New on December 14, 2026」：Static analysis client 更新到 8.0.1768；SAST 掃描的 AI 分析在 AppScan on Cloud 平台上改成預設開啟，`appscan queue_analysis` 的 `-aisast` 旗標不再需要、已經移除；另有規則更新。來源：https://help.hcl-software.com/appscan/ASoC/appseccloud_whats_new_cm.html → [當天產品動態](../daily/2026-12-15/products.md)
- 無法確認（個別項目，產品狀態不受影響）：新版 client 今天沒有實際安裝，腳本帶 `-aisast` 時會出現什麼錯誤沒有測；AI 分析能不能關掉，頁面這一段沒有寫。

### 2026-12-12

- 新版本：HCL AppScan on Cloud「New on December 10, 2026」：IAST PHP agent（1.3.5）在 Ubuntu 上支援 PHP 8.5.x；IAST Node.js agent（1.15.11）可以透過 proxy 連到 AppScan on Cloud（`HTTP_PROXY`、`HTTPS_PROXY`，或 `IAST_PROXY_HOST` 與 `IAST_PROXY_PORT`）；IAST Java agent（1.23.6）與 IAST .NET agent（1.17.6）是安全性更新。來源：https://help.hcl-software.com/appscan/ASoC/appseccloud_whats_new_cm.html → [當天產品動態](../daily/2026-12-12/products.md)
- 無法確認（個別項目，產品狀態不受影響）：Java 與 .NET agent 修了哪些漏洞，頁面沒有寫；各 agent 自己的 release notes 沒有打開。

### 2026-11-29

- 新版本：HCL AppScan on Cloud「New on November 29, 2026」：Compliance 停用 CWE Top 25 2021 與 CWE Top 25 2023 的報告與政策，原本套用的應用程式自動改用 CWE Top 25 2025 政策；SCA 可以直接掃 SPDX 2.3 的 SBOM（JSON 或 tag-value）；RapidFix 支援 DAST（要上傳原始碼的 ZIP 檔）；AI DAST 不再需要輸入自己的 AI provider 的 endpoint 或憑證；SAST 的 RapidFix 重新掃描時預設只分析新發現的 issue、資產群組啟用 AI SAST 時畫面上預設勾選「Include AI SAST testing」；IAST 設定對話框重新設計；Platform 新增自訂欄位排序、掃描執行註解、掃描失敗通知。這一節沒有版本號，也沒有列 CVE。來源：https://help.hcl-software.com/appscan/ASoC/appseccloud_whats_new_cm.html → [當天產品動態](../daily/2026-11-29/products.md)

### 2026-11-25

- 新版本：HCL AppScan on Cloud「New on November 24, 2026」：DAST 引擎升到 10.13.0，加入自動 MCP 掃描、AI 自動登入、TLS 1.3 的後量子密碼就緒檢查；「New on November 23, 2026」：IAST Java agent 1.23.5 加入 Java4Shell 偵測。來源：https://help.hcl-software.com/appscan/ASoC/appseccloud_whats_new_cm.html → [當天產品動態](../daily/2026-11-25/products.md)

### 2026-11-20

- 新版本：HCL AppScan on Cloud 於 11-19 更新：static analysis client 升到 8.0.1761，改善 Maven 多模組專案的 SCA 準確度。來源：https://help.hcl-software.com/appscan/ASoC/appseccloud_whats_new_cm.html → [當天產品動態](../daily/2026-11-20/products.md)
