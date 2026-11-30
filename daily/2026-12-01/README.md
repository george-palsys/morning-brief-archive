# 晨報 2026-12-01（星期二）｜摘要

**今天最需要注意的一件事**：Red Hat 在 2026-11-30 發布 OpenShift 5.0.3，評為 Critical，修補 Linux kernel 的 CVE-2026-98432：從網路就能觸發、不需要登入。5.0 的客戶優先排更新；4.22.24 與 4.21.44 同一天發布，評為 Important。 → [產品動態](products.md)

## 產品動態

26 項：有更新 3、無更新 21、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [OpenShift](../../products/openshift.md) | 5.0.3（RHSA-2026:102895，Critical）、4.22.24（RHSA-2026:103452，Important）、4.21.44（RHSA-2026:102911，Important）三個安全更新；5.0.3 修補 CVE-2026-98432（9.8） | 5.0 的客戶優先排 5.0.3；4.22、4.21 照一般修補週期 |
| [QSE](../../products/qse.md) | 2.3.3.2 發布；安全公告 node/7298642 列 15 個 CVE，受影響版本 2.2.2 到 2.3.3.1 | 有 POC 或已安裝環境要升到 2.3.3.2，公告沒有緩解做法 |
| [CI/CD/Tekton](../../products/cicd.md) | Tekton Pipelines v1.19.0；同一天另有 v1.15.6、v1.12.4、v1.9.10、v1.6.9 | 自己裝上游 Tekton 的，升級前先看 `config-observability` 的 OTLP endpoint 設定 |
| [CI/CD/OpenShift Pipelines](../../products/cicd.md) | 1.24.4 的 errata（RHEA-2026:104654 等 3 個），沒有列 CVE | 不急，等文件的 release notes 出來再判斷 |
| [CI/CD/OpenShift GitOps](../../products/cicd.md) | v1.21.9（RHSA-2026:105076）與 v1.20.13（RHSA-2026:105074），都是 Important | 還在 1.21 或 1.20 的客戶排更新；1.22 的客戶沒有要做的事 |

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：文件入口頁打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。

## CVE 重大新聞

5 則。第一則與我們的產品線相關；CVE-2026-98432 寫在產品動態；CISA KEV 今天沒有新增。→ [完整內容](cve.md)

- 【與我們的產品線相關】CVE-2026-136125：OpenShift 的 cluster-ingress-operator 有一個 ClusterRole 權限過大，拿到該 service account 的人可以升到等同 cluster-admin，Red Hat 評 Important
- CVE-2026-133636、CVE-2026-133637、CVE-2026-133638、CVE-2026-133639、CVE-2026-133640、CVE-2026-133641、CVE-2026-133642、CVE-2026-133643、CVE-2026-133644、CVE-2026-133649：Apache Struts 一次公告十個漏洞（S2-079 到 S2-088），最高是 important 的路徑解讀不一致，可繞過以 URL 樣式做的存取限制，修在 6.13.0 與 7.5.0
- GHSA-cfvg-5q96-8mhm（尚無 CVE 編號）：RabbitMQ 管理介面的 OAuth2 登入代理不驗證呼叫者，連得到管理埠的人可以讓 broker 替他向身分提供者要 token
- CVE-2026-124286：Erlang/OTP 的 TLS 用戶端在 TLS 1.2 下不必收到伺服器憑證就完成交握，中間人可以冒充任何伺服器
- CVE-2026-105966、CVE-2026-105968、CVE-2026-103873：Apache Camel 三個元件的授權與資訊洩漏漏洞，camel-undertow 的 WebSocket 端點不檢查驗證與角色，修在 4.18.6、4.22.2 與 4.23.0

## 新知識

6 則。→ [完整內容](knowledge.md)

- MITRE 的 PQC 能力發展報告：8 類企業 IT 技術，加密通訊走得快，抗量子簽章只有 2 類到正式整合
- Ghost Feeds：日誌收集器不問寄件者是誰，10 筆偽造事件就讓 3 款 AI SOC 工具漏判可疑登入
- Weight2Shell：同一份模型權重，在 Apple Silicon 與 NVIDIA A100 上算出不同結果，可以拿來藏後門
- 把 2,500 台測試 VM 從 vSphere 搬到 KubeVirt：VM 與磁碟交給 Forklift，帶外管理介面交給 KubeVirtBMC
- Open Liberty 26.0.0.12-beta：`persistenceContainer-4.0` 讓 Hibernate 8 這類 Jakarta Persistence 4.0 provider 由容器代管
- GitLab Duo Agent Platform 的沙箱：條件不符時 flow 照跑但沒有保護，GitLab 19.6 起可以設成直接失敗

## 台灣 IT 重大事件

3 則。→ [完整內容](taiwan.md)

- 王品發布資安重訊：委外訂位服務廠商的系統遭異常存取，11 名顧客的歷史訂位記錄受影響
- TWCERT/CC 公開昌佳企業「財產管理資訊系統」兩個 SQL injection 漏洞，1.4（含）以前版本受影響
- TWCERT/CC 示警：Google 行事曆邀請夾帶釣魚連結，用即時代理拿走已通過多因子驗證的工作階段

## 全世界 AI 新功能及重大事件

2 則。→ [完整內容](ai.md)

- IBM 發布三款開源 Granite 文件模型：Granite Docling V2、Granite Vision 5.0 4B、Granite Embedding 748M Vision R2，全部採 Apache 2.0 授權
- GitHub 重做 Copilot code review：Lite 與 Balanced 兩級改成多個小型審查者並行，另外新增 Max 級

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 今天打開 109 個來源，108 個讀得到，1 個回 404（NeuVector 在 SUSE 文件站的舊網址）。
- Rancher：GitHub 出現 v2.16.0，但 SUSE 文件仍標示 Unreleased，今天不算更新，明天再看。
- QSE 的 What's new 頁要不要加進來源清單，還在等 George 決定；今天的 2.3.3.2 就是從這一頁看到的。

→ [完整內容](maintenance.md)
