# 晨報 2026-12-27（星期日）｜摘要

**今天最需要注意的一件事**：研究人員示範 iOS 的憑證驗證漏洞（CVE-2026-114015）可讓附近的人冒充機主、用 AirDrop 送檔案進來並自動接收。Apple 已在 iOS 27.3.1 與 18.7.13 修補；同一個帳號底下的裝置都要更新。今天 26 項產品都沒有更新。 → [CVE](cve.md)

## 產品動態

26 項：有更新 0、無更新 24、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

今天 26 項都沒有更新。

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：release notes 要登入才看得到，沒有公開的安全公告頁。

## CVE 重大新聞

2 則，都沒有標【與我們的產品線相關】；CISA KEV 和昨天相同，沒有新增，第二則是本週到期的提醒。→ [完整內容](cve.md)

- iOS 憑證驗證漏洞 CVE-2026-114015：附近的人可以冒充機主用 AirDrop 送檔案並自動接收；iOS 27.3.1 與 18.7.13 已修補，同帳號的裝置都要更新
- CISA KEV 今天沒有新增；提醒 2026-12-30 到期的四筆：Chromium（CVE-2024-3157）、Adobe Experience Manager（CVE-2025-54249）、Grafana（CVE-2025-4123）、Liferay（CVE-2024-25608）

## 新知識

3 則。→ [完整內容](knowledge.md)

- 攻擊者把印尼一所大學的 OPNsense 防火牆當工作站，掃了超過 35 萬個 WordPress 網站找外掛漏洞，確認打進去的只有 6 個；工具上有 AI 寫程式代理的痕跡
- OpenEverest（CNCF Sandbox）談在 Kubernetes 上自建 DBaaS：第一版用一個通用資源包三種資料庫，升級互相牽連；第二版改成共用骨架加各引擎的 provider
- Kyverno 用三層做法處理 333 個 PR、534 個 issue：先用不含 AI 的自動分類，再用唯讀的代理，最後才是關在 OpenShell 沙箱裡的 AI 代理

## 深入主題

7／9 Java 中介軟體（JBoss EAP、JBCS httpd、WebSphere Application Server、WebSphere Liberty、MQ）：Liberty 停機時的靜止期（quiesce）：30 秒是怎麼算的，26.0.0.11 起可以調長。→ [完整內容](deep-dive.md)

## 台灣 IT 重大事件

1 則。→ [完整內容](taiwan.md)

- 後續：資安院的產品漏洞管理電子書——訪視 30 家，73% 沒有把漏洞處理程序文件化；建議修補不要只看 CVSS，用 SBOM 與 VEX 管理

## 全世界 AI 新功能及重大事件

2 則。→ [完整內容](ai.md)

- GitHub Copilot 的 JetBrains 外掛更新：AI 代理可用 Cron 排程（預覽）、低風險工具呼叫自動核准（正式推出）、企業可集中管理代理權限（1.23.0）
- OpenAI 說明內部安全論證制度：每個會跑模型的研究工作都要先核准；9 月曾在約 10,000 個代理得出數學結果兩天後暫停大規模代理研究

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 110 個來源今天都打開過；1 個失敗：NeuVector 在 SUSE 文件站的舊網址回 404。
- 110 個來源的比對紀錄今天都沒有變動。
- 今天寫出編號的 CVE 共 5 個，都查了 Red Hat、NVD、KEV、EPSS。
- Coverity 的來源網址、Operator 類的公告要不要加來源、GCM 要不要改名為 QSCM、JFrog 讀不到時 CI/CD 怎麼列、RHBA 算不算公告、同一份公告點名兩個產品怎麼算、AppScan on Cloud 的日期怎麼寫，都還等 George 決定。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
