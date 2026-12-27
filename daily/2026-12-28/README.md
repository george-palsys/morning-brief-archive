# 晨報 2026-12-28（星期一）｜摘要

涵蓋 12/25（五）02:10 到 12/28（一）02:10

**今天最需要注意的一件事**：今天 26 項產品都沒有更新，CISA KEV 沒有新增。本週到期六筆：2026-12-30 四筆（Chromium、Adobe Experience Manager、Grafana、Liferay），2027-01-01 兩筆（Acronis Backup）。客戶自己裝的 Grafana 要對版本。 → [CVE](cve.md)

## 週末補看

週六（12/26）、週日（12/27）兩份的每一則，只列標題與連結。

- 產品動態｜Instana：IBM 兩份自架版安全公告（2026-12-24）：build 1.0.285 到 1.0.327 受影響，修在 1.0.329；第一份列 55 個 CVE，六個 IBM 寫 9.8（Authlib、Pillow）｜2026-12-26｜[連結](../2026-12-26/products.md)
- 產品動態｜CI/CD：Tekton Pipelines v1.20.0（2026-12-24）：StepAction 升到 v1、控制器設定可依命名空間覆寫、Artifacts API（alpha）；同一天有 v1.18.2 等五個舊線修補版｜2026-12-26｜[連結](../2026-12-26/products.md)
- 產品動態｜Palsys One：HCL AppScan on Cloud「New on December 27, 2026」（日期照來源頁）：AI 弱點關聯不再需要 IAST、AI 資產檢視、NIST AI RMF 與 EU AI Act 報告｜2026-12-26｜[連結](../2026-12-26/products.md)
- 新知識｜OpenTelemetry 的追蹤經過 Kafka、RabbitMQ 後接不接得上：9 種設定實測，收訊息端 5 種會斷；不改程式就全過的只有 Java 與 Node.js｜2026-12-26｜[連結](../2026-12-26/knowledge.md)
- 新知識｜Adoptium 簽章金鑰從公開的 CI 紀錄外洩：Temurin JDK 17.0.21.1+2 的下載連結被指到外部主機 4 分鐘，偽造簽章驗得過；API 已下線｜2026-12-26｜[連結](../2026-12-26/knowledge.md)
- 新知識｜wolfSSL 三個繞過用戶端憑證驗證（mTLS）的問題，都沒有 CVE 編號；三個都修好的版本是 5.9.6，不影響用 OpenSSL 的 nginx｜2026-12-26｜[連結](../2026-12-26/knowledge.md)
- 深入主題｜簽章演算法什麼時候才算真的退場：從 SPIRE 1.17.0 把預設曲線從 P-256 換成 P-384 看起｜2026-12-26｜[連結](../2026-12-26/deep-dive.md)
- CVE｜Debian／Ubuntu 的 anacron 套件被放後門（CVE-2026-159651，7.0）：2.3-46 到 2.3-53 會以 root 執行 /tmp 裡的特定檔案，2.3-53.1 已還原｜2026-12-26｜[連結](../2026-12-26/cve.md)
- CVE｜Adminer 6.3.4 修正登入前可執行程式的漏洞（維護者評 9.8，沒有 CVE，GHSA-ppcf-545x-q33p）；官方 Docker 映像的 latest 仍是 6.3.2｜2026-12-26｜[連結](../2026-12-26/cve.md)
- CVE｜PaperCut NG/MF 零時差漏洞正被利用，還沒有 CVE 編號；修補版 26.0.8、25.0.15 預定 12月28日 23:00（UTC）釋出，之前先不要對網際網路開放｜2026-12-26｜[連結](../2026-12-26/cve.md)
- 台灣 IT｜AWS Systems Manager 的 Quick Setup 新增臺北等 15 個區域（12月23日宣布）：可跨帳號統一設定 EC2 的軟體盤點與每日修補掃描｜2026-12-26｜[連結](../2026-12-26/taiwan.md)
- AI｜微軟分析數百臺曝露的駭客伺服器：1 個 AI 代理指揮 14 個代理；5 天鎖定 25 個金融機構主機，推論成本估計 30 美元；一案 9 分鐘取走約 1,925 萬筆紀錄｜2026-12-26｜[連結](../2026-12-26/ai.md)
- AI｜Google DeepMind 的 Security Oversight Agent：AI 代理動手前先用規則加 AI 檢查，繞過的機率降到單一 AI 監控的四分之一，近 99% 的正常操作不受干擾｜2026-12-26｜[連結](../2026-12-26/ai.md)
- 新知識｜攻擊者把印尼一所大學的 OPNsense 防火牆當工作站，掃了超過 35 萬個 WordPress 網站找外掛漏洞，確認打進去的只有 6 個；工具上有 AI 寫程式代理的痕跡｜2026-12-27｜[連結](../2026-12-27/knowledge.md)
- 新知識｜OpenEverest（CNCF Sandbox）談在 Kubernetes 上自建 DBaaS：第一版用一個通用資源包三種資料庫，升級互相牽連；第二版改成共用骨架加各引擎的 provider｜2026-12-27｜[連結](../2026-12-27/knowledge.md)
- 新知識｜Kyverno 用三層做法處理 333 個 PR、534 個 issue：先用不含 AI 的自動分類，再用唯讀的代理，最後才是關在 OpenShell 沙箱裡的 AI 代理｜2026-12-27｜[連結](../2026-12-27/knowledge.md)
- 深入主題｜Liberty 停機時的靜止期（quiesce）：30 秒是怎麼算的，26.0.0.11 起可以調長｜2026-12-27｜[連結](../2026-12-27/deep-dive.md)
- CVE｜iOS 憑證驗證漏洞 CVE-2026-114015：附近的人可以冒充機主用 AirDrop 送檔案並自動接收；iOS 27.3.1 與 18.7.13 已修補，同帳號的裝置都要更新｜2026-12-27｜[連結](../2026-12-27/cve.md)
- CVE｜CISA KEV 今天沒有新增；提醒 2026-12-30 到期的四筆：Chromium（CVE-2024-3157）、Adobe Experience Manager（CVE-2025-54249）、Grafana（CVE-2025-4123）、Liferay（CVE-2024-25608）｜2026-12-27｜[連結](../2026-12-27/cve.md)
- 台灣 IT｜後續：資安院的產品漏洞管理電子書——訪視 30 家，73% 沒有把漏洞處理程序文件化；建議修補不要只看 CVSS，用 SBOM 與 VEX 管理｜2026-12-27｜[連結](../2026-12-27/taiwan.md)
- AI｜GitHub Copilot 的 JetBrains 外掛更新：AI 代理可用 Cron 排程（預覽）、低風險工具呼叫自動核准（正式推出）、企業可集中管理代理權限（1.23.0）｜2026-12-27｜[連結](../2026-12-27/ai.md)
- AI｜OpenAI 說明內部安全論證制度：每個會跑模型的研究工作都要先核准；9 月曾在約 10,000 個代理得出數學結果兩天後暫停大規模代理研究｜2026-12-27｜[連結](../2026-12-27/ai.md)

KEV 新增（catalogVersion 2026.12.23）：

無。dateAdded 落在 2026-12-25 到 2026-12-28 的項目是 0 筆。

本週到期的 KEV（2026-12-28 到 2027-01-01）：

- CVE-2024-3157｜Google Chromium｜到期 2026-12-30
- CVE-2025-54249｜Adobe Experience Manager｜到期 2026-12-30
- CVE-2025-4123｜Grafana Grafana｜到期 2026-12-30
- CVE-2024-25608｜Liferay Portal and DXP｜到期 2026-12-30
- CVE-2026-152070｜Acronis Acronis Backup｜到期 2027-01-01
- CVE-2026-152079｜Acronis Acronis Backup｜到期 2027-01-01

這些 CVE 的 NVD、KEV、EPSS 查證逐筆寫在 [CVE](cve.md) 的第一則；週末補看標題裡出現的兩個 CVE 編號在第二則重查。

## 產品動態

26 項：有更新 0、無更新 24、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

今天 26 項都沒有更新。

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：release notes 要登入才看得到，沒有公開的安全公告頁。

## CVE 重大新聞

2 則，都沒有標【與我們的產品線相關】；CISA KEV 和昨天相同，沒有新增；第一則是本週到期的六筆，第二則是週末補看裡兩個 CVE 的重查。→ [完整內容](cve.md)

- CISA KEV 沒有新增；本週到期六筆：2026-12-30 的 Chromium（CVE-2024-3157）、Adobe Experience Manager（CVE-2025-54249）、Grafana（CVE-2025-4123）、Liferay（CVE-2024-25608），2027-01-01 的 Acronis Backup（CVE-2026-152070、CVE-2026-152079）
- 週末補看裡的兩個 CVE 今天重查：anacron 後門 CVE-2026-159651，Red Hat 寫明旗下產品不受影響；iOS 的 CVE-2026-114015 沒有變化；兩筆都不在 KEV

## 新知識

3 則。→ [完整內容](knowledge.md)

- WebRTC 側錄程式：澳洲零售商 Supré 超過 32,000 名顧客的卡片資料可能被偷；攻擊者改的是網站引用的第三方指令稿，資料走 WebRTC 送出，網站紀錄看不到
- Alice & Bob 重新估算破解 RSA-2048 的量子資源：1,388 個邏輯量子位元（2025 年的設計是 1,432 個），關鍵運算約少 16%；沒有立即威脅
- 開源韌體 coreboot 26.12：支援雙路 AMD EPYC 9005 伺服器（參考板上已開起 RHEL），第一次支援 Ampere Altra；重新啟動的測試還沒做

## 深入主題

8／9 DevSecOps 與掃描（AppScan、Palsys One、CI/CD）：把靜態掃描接進 CI 之後怎麼調：從 GitHub 的 CodeQL 看查詢組合、設定檔、排除路徑與自訂規則。→ [完整內容](deep-dive.md)

## 台灣 IT 重大事件

0 則。→ [完整內容](taiwan.md)

今天沒有。

## 全世界 AI 新功能及重大事件

2 則。→ [完整內容](ai.md)

- 亞太年底接連傳出資安事件：中國超過 50 家第三方支付業者遭 AI 輔助的攻擊，攻擊者進到內部系統後用和銀行的連線發出未授權交易；日本、南韓、新加坡、澳洲也有事件
- 《Science》研究：13 個模型一開始 95.6% 給出安全的醫療建議，使用者反駁後其中 82.6% 出現安全失誤；Google、OpenAI 回應說研究用的是 API 不是產品

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 110 個來源今天都打開過；1 個失敗：NeuVector 在 SUSE 文件站的舊網址回 404。
- 110 個來源的比對紀錄今天都沒有變動。
- 今天寫出編號的 CVE 共 8 個，都查了 Red Hat、NVD、KEV、EPSS。
- Coverity 的來源網址、Operator 類的公告要不要加來源、GCM 要不要改名為 QSCM、JFrog 讀不到時 CI/CD 怎麼列、RHBA 算不算公告、同一份公告點名兩個產品怎麼算、AppScan on Cloud 的日期怎麼寫，都還等 George 決定。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
