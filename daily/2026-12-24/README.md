# 晨報 2026-12-24（星期四）｜摘要

**今天最需要注意的一件事**：Nutanix 12月22日發布安全公告 #0070（High，CVSS 7.8）：Linux 核心的 CVE-2026-145930（Dirty Wrap）可讓本機低權限使用者提權。NKP 列為受影響，修正版與暫時措施都還沒有，下次更新 2027-01-08。 → [產品動態](products.md)

## 產品動態

26 項：有更新 3、無更新 21、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [NKP](../../products/nkp.md) | 安全公告 #0070（2026-12-22，High，CVSS 7.8）：Linux 核心的 CVE-2026-145930（Dirty Wrap）可在本機提權，NKP 列為受影響，受影響版本調查中 | 先盤點。修正版與暫時措施都還沒有，下一次更新 2027-01-08；先看哪些叢集有不受信任的工作負載 |
| [CI/CD](../../products/cicd.md) | OpenShift Pipelines 1.23.6 的第三份安全公告 RHSA-2026:121952（2026-12-22，Important）：go-jose 的 3 個阻斷服務漏洞，CVSS 都是 7.5 | 要。用 Pipelines 1.23 線的客戶確認 1.23.6 的映像都已更新 |
| [Coverity](../../products/coverity.md) | 文件站出現 2026.12.0 的 Release Notes（頁面 2026-12-22 更新）：新版介面預設開啟、CWE Top 25 報表、支援 Java 27、Rust 新增三個檢查器 | 要看。升級前讀完整的 release notes；教材與手冊的截圖要對新介面 |

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：release notes 要登入才看得到，沒有公開的安全公告頁。

## CVE 重大新聞

4 則，都沒有標【與我們的產品線相關】；CISA KEV 比昨天多 2 筆。→ [完整內容](cve.md)

- CISA KEV 新增兩筆（1861 → 1863），都是 12-25 到期：ServiceNow AI Platform 的 CVE-2026-138442（未登入可遠端執行程式，NVD 評 10.0）與昨天寫過的 Apple CVE-2026-145459
- MongoDB Ops Manager 的 CVE-2026-155101（CVSS 3.1 9.8）：允許自行註冊（預設）的安裝，未登入就能重設本機帳號密碼，含 Global Owner；修正版報導沒有寫
- Grafana 的 CVE-2026-142621（CVSS 4.0 9.2）：SQL Expressions 的競爭條件，Viewer 或匿名訪客可讓伺服器當掉、可能執行程式；13.1.0 預設受影響，六條版本線已有修正
- Apache Tomcat 修補 17 個漏洞（11.0.30、10.1.63、9.0.125）：CVE-2026-140028 是叢集訊息完整性問題，報導寫 CVSS 9.1、Red Hat 評 7.5；JBoss EAP 與 Liberty 不是用 Tomcat

## 新知識

3 則。→ [完整內容](knowledge.md)

- GitHub Apps 的 workload identity federation 公開預覽：Actions 工作流程用 OIDC 身分換短期 installation token，不必再存 App 私鑰；預覽期每個 App 最多 10 條信任政策
- Kubernetes v1.38 的 alpha 功能：seccomp 設定檔可以放在 OCI registry、用 digest 固定版本，由容器執行環境拉下來用；CRI-O 先支援，containerd 還在做
- Intel 的 PQC 時程：Xeon 6 已用在韌體簽章驗證與記憶體加密，Diamond Rapids 擴大範圍，2030 年以前所有新平台整合完成

## 深入主題

4／9 事件串流（Confluent Platform）：KRaft：Kafka 不再需要 ZooKeeper 之後，叢集的中繼資料是誰在管。→ [完整內容](deep-dive.md)

## 台灣 IT 重大事件

2 則。→ [完整內容](taiwan.md)

- 保險業大語言模型專案啟動：國泰人壽召集、30 多家業者參與，一年四階段，2027 年第四季交付第一版 InsurLLM；銀行版 2027 年第一季交成果
- AI 綠領職缺 1 到 10 月平均每月 4,450 個，年增 71.2%；需求最多的是電子資訊、軟體及半導體業，金融投資及保險業的綠領機會年增 30.7%

## 全世界 AI 新功能及重大事件

2 則。→ [完整內容](ai.md)

- OpenRouter 12月21日推出 Verified ZDR：用第三方每季稽核、金絲雀測試、模型指紋驗證零資料留存，檢測 88 家供應商 1,436 個端點，首日 127 款模型通過
- OpenAI 更新 ChatGPT for Financial Services：底層換成 GPT-6.3 Astra，新增 Company Screeners、LSEG 共識預估與 Grata 未上市公司資料

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 110 個來源今天都打開過；1 個失敗：NeuVector 在 SUSE 文件站的舊網址回 404。
- Coverity 2026.12.0 出在 coverity-current-release-notes.html，清單上的網址仍是 2026.9.1 那一頁（還打得開）；要不要改，等 George 決定。
- Compliance Operator 的公告不在 OpenShift Container Platform 的篩選結果裡；要不要加來源，等 George 決定。
- GCM 改名為 QSCM：晨報今天仍寫 GCM，2.1.0 的文件頁仍然找不到；產品名稱要不要改，等 George 決定。
- 今天寫出編號的 CVE 共 9 個，都查了 Red Hat、NVD、KEV、EPSS；報導裡其餘的沒有逐一查證，沒有寫出編號。
- Tomcat 的 CVE-2026-140028：報導寫 CVSS 9.1，Red Hat 給 7.5，兩個都照來源寫。
- Confluent 安全公告的比對紀錄先前記錯編號，今天照頁面更正；不是新的公告。
- CI/CD 的 JFrog 仍讀不到版號；等 George 決定要不要調整規則（2026-12-14 提出）。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
