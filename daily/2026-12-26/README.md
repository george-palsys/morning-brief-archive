# 晨報 2026-12-26（星期六）｜摘要

**今天最需要注意的一件事**：IBM 12月24日發布兩份 Instana 自架版安全公告：build 1.0.285 到 1.0.327 受影響，修在 1.0.329，沒有暫時措施。第一份列 55 個 CVE，六個寫 CVSS 9.8（Authlib、Pillow）。 → [產品動態](products.md)

## 產品動態

26 項：有更新 3、無更新 21、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [Instana](../../products/instana.md) | IBM 兩份自架版安全公告（2026-12-24）：build 1.0.285 到 1.0.327 受影響，修在 1.0.329；第一份列 55 個 CVE，六個 IBM 寫 9.8（Authlib、Pillow） | 要看。自架版確認 build；1.0.327 以前的排升級到 1.0.329，沒有暫時措施 |
| [CI/CD](../../products/cicd.md) | Tekton Pipelines v1.20.0（2026-12-24）：StepAction 升到 v1、控制器設定可依命名空間覆寫、Artifacts API（alpha）；同一天有 v1.18.2 等五個舊線修補版 | 不用馬上動。OpenShift Pipelines 仍是 1.25；直接用上游 Tekton 的客戶可以排修補版 |
| [Palsys One](../../products/palsys-one.md) | HCL AppScan on Cloud「New on December 27, 2026」（日期照來源頁）：AI 弱點關聯不再需要 IAST、AI 資產檢視、NIST AI RMF 與 EU AI Act 報告 | 不用動手（雲端服務）。弱點關聯要 SAST 與 DAST 都開 RapidFix |

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：release notes 要登入才看得到，沒有公開的安全公告頁。

## CVE 重大新聞

3 則，都沒有標【與我們的產品線相關】；CISA KEV 和昨天相同，沒有新增。→ [完整內容](cve.md)

- Debian／Ubuntu 的 anacron 套件被放後門（CVE-2026-159651，7.0）：2.3-46 到 2.3-53 會以 root 執行 /tmp 裡的特定檔案，2.3-53.1 已還原
- Adminer 6.3.4 修正登入前可執行程式的漏洞（維護者評 9.8，沒有 CVE，GHSA-ppcf-545x-q33p）；官方 Docker 映像的 latest 仍是 6.3.2
- PaperCut NG/MF 零時差漏洞正被利用，還沒有 CVE 編號；修補版 26.0.8、25.0.15 預定 12月28日 23:00（UTC）釋出，之前先不要對網際網路開放

## 新知識

3 則。→ [完整內容](knowledge.md)

- OpenTelemetry 的追蹤經過 Kafka、RabbitMQ 後接不接得上：9 種設定實測，收訊息端 5 種會斷；不改程式就全過的只有 Java 與 Node.js
- Adoptium 簽章金鑰從公開的 CI 紀錄外洩：Temurin JDK 17.0.21.1+2 的下載連結被指到外部主機 4 分鐘，偽造簽章驗得過；API 已下線
- wolfSSL 三個繞過用戶端憑證驗證（mTLS）的問題，都沒有 CVE 編號；三個都修好的版本是 5.9.6，不影響用 OpenSSL 的 nginx

## 深入主題

6／9 憑證與機密生命週期（Vault、Concert、CMC）：簽章演算法什麼時候才算真的退場：從 SPIRE 1.17.0 把預設曲線從 P-256 換成 P-384 看起。→ [完整內容](deep-dive.md)

## 台灣 IT 重大事件

1 則。→ [完整內容](taiwan.md)

- AWS Systems Manager 的 Quick Setup 新增臺北等 15 個區域（12月23日宣布）：可跨帳號統一設定 EC2 的軟體盤點與每日修補掃描

## 全世界 AI 新功能及重大事件

2 則。→ [完整內容](ai.md)

- 微軟分析數百臺曝露的駭客伺服器：1 個 AI 代理指揮 14 個代理；5 天鎖定 25 個金融機構主機，推論成本估計 30 美元；一案 9 分鐘取走約 1,925 萬筆紀錄
- Google DeepMind 的 Security Oversight Agent：AI 代理動手前先用規則加 AI 檢查，繞過的機率降到單一 AI 監控的四分之一，近 99% 的正常操作不受干擾

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 110 個來源今天都打開過；1 個失敗：NeuVector 在 SUSE 文件站的舊網址回 404。
- HCL AppScan on Cloud 的最新一筆標 December 27, 2026，比今天晚一天；照來源頁面寫，要不要這樣處理等 George 決定。
- Instana 公告的 55 個 CVE 只逐一查證 IBM 寫 9.8 的六個，其餘 49 個沒有寫出編號。
- 今天寫出編號的 CVE 共 7 個，都查了 Red Hat、NVD、KEV、EPSS。
- Coverity 的來源網址、Operator 類的公告要不要加來源、GCM 要不要改名為 QSCM、JFrog 讀不到時 CI/CD 怎麼列、RHBA 算不算公告、同一份公告點名兩個產品怎麼算，都還等 George 決定。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
