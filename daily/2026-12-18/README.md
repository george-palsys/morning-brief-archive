# 晨報 2026-12-18（星期五）｜摘要

**今天最需要注意的一件事**：Rancher 公布三個 Fleet 的漏洞，其中 CVE-2026-144836（Critical）讓一般的 Rancher 使用者拿到 local 叢集的管理權。修正版是 v2.15.5、v2.14.9、v2.13.13、v2.12.17；v2.16 線要等 v2.16.1。 → [產品動態](products.md)

## 產品動態

26 項：有更新 4、無更新 20、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [Rancher / RKE2](../../products/rancher-rke2.md) | Rancher 公布三個 Fleet 漏洞（CVE-2026-144836 是 Critical，一般使用者可拿到 local 叢集管理權），修正版 v2.16.1、v2.15.5、v2.14.9、v2.13.13、v2.12.17；RKE2 文件列出 v1.37.3+rke2r1、v1.35.11+rke2r1 | 要。Rancher 更新到所在版本線的修正版；v2.16 線要等 v2.16.1 |
| [OpenShift](../../products/openshift.md) | 2026-12-17 發布 4.12.106（RHSA-2026:113734，Critical）、4.18.64、4.14.81 的安全更新，都是較舊的版本線；5.0 到 4.19 沒有新的修補版 | 看情況。還在 4.12、4.14、4.18 的客戶要排更新；5.0 到 4.19 的客戶今天不用動 |
| [CI/CD](../../products/cicd.md) | OpenShift Pipelines 1.24.5（RHSA-2026:117886、RHSA-2026:117908，Important），修補 CVE-2026-151698（8.5）與 CVE-2026-133354（9.9）等 8 個 CVE；其他工具沒有新版本 | 看情況。用 OpenShift Pipelines 1.24 線的客戶排更新到 1.24.5 |
| [Palsys One](../../products/palsys-one.md) | HCL AppScan on Cloud「New on December 17, 2026」：DAST 引擎 10.13.1；Vulnerable Component database 1.15（多 53 個 CVE）；新增 Ruby2Shell（CVE-2026-132825）的侵入式測試 | 看情況。用自訂測試政策的客戶要自己打開 Ruby2Shell 測試；侵入式測試對正式環境要先評估 |

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：release notes 要登入才看得到，沒有公開的安全公告頁。

## CVE 重大新聞

4 則，其中 2 則和我們的產品線有關；CISA KEV 今天新增 22 筆。→ [完整內容](cve.md)

- CVE-2026-131524 Cisco ASA 與 FTD：VPN 網頁伺服器不用帳號就能以 root 執行程式（CVSS 10.0），已被利用；修正在 9 月的版本裡
- PHP 一次修補 15 個漏洞，五個 Critical（最高 CVSS 4.0 9.3）；修正版 8.2.37、8.3.38、8.4.29、8.5.14、8.6.1，目前沒有攻擊的通報
- CVE-2026-145930「Dirty Wrap」：Linux kernel 的 kTLS 漏洞，本機使用者可拿到 root、特定條件下可逃出容器，已有公開攻擊程式；Red Hat 與 SUSE 的狀態還沒查到
- CISA KEV 在 2026-12-16 一次新增 22 筆，包含 Argo CD（CVE-2024-37152）、Apache HTTP Server（CVE-2024-38474）、Tomcat（CVE-2023-45648）、F5 BIG-IP（CVE-2026-41225）

## 新知識

3 則。今天是星期五，有本週回顧（30 則）與本週動手題。→ [完整內容](knowledge.md)

- Red Hat：IBM Bob 自己架在 OpenShift 上時，模型可以換成自己用 OpenShift AI 提供的，中間多一層管訂閱、API key 與流量的 MaaS gateway
- Skill rotsquatting：AI agent 的 skill 引用了已經不存在的套件或 repo，別人把名字註冊走，agent 就照著下載；實測 48 小時超過 200,000 次下載
- CNCF 文章：Spring Boot 4 接 OpenTelemetry 有兩個 starter，都能送 OTLP，但接法與設定屬性不同，選一個不要混用

## 台灣 IT 重大事件

3 則。→ [完整內容](taiwan.md)

- 宏碁資訊代管的售票系統個資外洩（駭客利用微軟最新公布的漏洞，含身分證字號）；科科科技-KY 子公司瑞奧的服務後臺 12 月 16 日遭外部攻擊
- TWNIC《2026 年臺灣網路報告》：成年民眾生成式 AI 使用率 52.45%，首度過半；每天使用 23.80%，付費訂閱 13.18%
- 臺北榮總啟用「北榮二號雲」：16 張 Nvidia B300 GPU 專做模型訓練，和一號雲（32 張 A100）分工，共用 4.2 PB 儲存池

## 全世界 AI 新功能及重大事件

3 則，第一則的後量子密碼部分和我們代理的 GCM、QSE 有關。→ [完整內容](ai.md)

- IBM 公布量子業務目標：未來 5 年投入 100 億美元；後量子密碼已整合進 z17、LinuxONE 5、Power11、RHEL 與 OpenShift
- Anthropic 推出「Sign in with Claude」測試版：用 Claude 帳號登入第三方應用程式，採 OIDC，首批 22 款外掛；不會交出對話紀錄
- Google 發布第一款全雙工模型 Gemini Live Duplex 1，可以同時看、聽、說；Gemini Live 1 推向全球，支援 70 多種語言

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 110 個來源今天都打開過；1 個失敗：NeuVector 在 SUSE 文件站的舊網址回 404。
- 昨天打不開的 OpenShift 文件站入口今天恢復了。
- Rancher 文件站的安全公告頁表格先前連續十四天是空的，今天恢復了。
- JBCS httpd 的文件站今天補上 SP9 的 release notes，不算今天的更新。
- 等 George 決定：JFrog 的 Self-Managed 版號每天都讀不到，要不要調整規則（2026-12-14 提出）。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
