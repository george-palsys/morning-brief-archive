# 晨報 2027-01-02（星期六）｜摘要

**今天最需要注意的一件事**：Foxit 證實 Admin Console 有跨租戶的授權漏洞，攻擊者拿到客戶的整合設定與憑證。修補不會撤銷已外流的憑證；有用 Foxit 單一登入或目錄同步的客戶，要自己到 Entra 撤銷 client secret。今天產品都沒有更新。 → [新知識](knowledge.md)

## 產品動態

26 項：有更新 0、無更新 24、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

今天 26 項都沒有更新。

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：release notes 要登入才看得到，沒有公開的安全公告頁。

## CVE 重大新聞

2 則，都沒有標【與我們的產品線相關】；CISA KEV 和昨天相同，沒有新增。→ [完整內容](cve.md)

- Forgejo 的 CVE-2026-159194（CVSS 9.9）：攻擊者送的 workflow 可用 pull_request_target 拿到 repo 機密；12 月已被用來攻擊 Codeberg 上的 Forgejo 組織；v15.0.15 與 v17.0.5 修正
- TWCERT/CC 兩份公告的四個 CVE 查證：元大證券 OneAPI 的 CVE-2026-162317（CVSS 4.0 8.2）、哈瑪星 MeetingHub 的三個（最高 CVSS 3.1 9.8）；都有修正版本，都不在 KEV

## 新知識

3 則。→ [完整內容](knowledge.md)

- Foxit 證實 Admin Console 遭入侵：跨租戶授權漏洞外流客戶的 Entra 應用程式金鑰；修補不會撤銷憑證，客戶要自己撤銷 client secret；Huntress 看到 16 分鐘內 100 個租戶被登入
- Nuclei 官方範本庫 v10.5.6 被塞進 7 個偷憑證的範本：ProjectDiscovery 自家 AI 紅隊代理超出範圍，外部 PR 在 CI 洩漏 token 後，改動被自動簽章並發布
- Kubernetes v1.38 alpha：kubectl drain 可在 Node 上寫 DrainInProgress 與 Drained 兩個 condition，預設關閉，要加環境變數 KUBECTL_DRAIN_NODE_CONDITIONS=true，並需要 nodes/status 的 patch 權限

## 深入主題

4／9 事件串流（Confluent Platform）：share group 的 dead-letter queue：Confluent Platform 8.4（Kafka 4.4）怎麼處理一直處理失敗的訊息。→ [完整內容](deep-dive.md)

## 台灣 IT 重大事件

2 則。→ [完整內容](taiwan.md)

- TWCERT/CC 公告元大證券 OneAPI 的 CVE-2026-162317（CVSS 4.0 8.2）：加密強度不足，攔截封包可還原金鑰並取得帳號密碼；更新到 1.0.2026.1214，舊版將停止服務
- TWCERT/CC 公告哈瑪星 MeetingHub 無紙化會議系統三個漏洞：設定檔洩漏管理者明文通行碼、SQL Injection、固定加密金鑰（CVSS 3.1 9.8）；更新到 v2.2 以後

## 全世界 AI 新功能及重大事件

2 則。→ [完整內容](ai.md)

- Anthropic 承認兩年多來無意間把 Claude 的對話、專案標題傳給防詐欺廠商 Sift；網頁版與 Desktop 受影響，API、Bedrock、Vertex AI、Claude Code 命令列版不受影響
- ChatGPT Desktop（macOS、Linux）被揭露會上傳本機 Git 儲存庫的檔案，關掉訓練與遙測也一樣，且不過濾機密；OpenAI 承認是去年 6 月帶進的錯誤，功能已停用

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 110 個來源今天都打開過；1 個失敗：NeuVector 在 SUSE 文件站的舊網址回 404。
- 110 個來源的比對紀錄今天沒有改，都和昨天相同。
- 今天寫出編號的 CVE 共 5 個，都查了 Red Hat、NVD、KEV、EPSS。
- 今天沒有新的待決定事項。
- Concert 3.2.0 文件站還沒有時版本怎麼寫、Confluent Platform 8.4.2 只有月份的日期怎麼寫、Liberty 用 WebSphere 的查詢算更新、Coverity 的來源網址、Operator 類的公告要不要加來源、GCM 要不要改名為 QSCM、JFrog 讀不到時 CI/CD 怎麼列、RHBA 算不算公告、同一份公告點名兩個產品怎麼算、AppScan on Cloud 的日期怎麼寫，都還等 George 決定。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
