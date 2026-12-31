# 晨報 2027-01-01（星期五）｜摘要

**今天最需要注意的一件事**：IBM 12月31日發布 Concert 四份安全公告。最要緊的是內建 Keycloak 的登入繞過（CVE-2026-127227，9.6），到 3.2.0 都受影響：升到 3.2.0 後還要再套 Platform 3.0.5-patch01。 → [產品動態](products.md)

## 產品動態

26 項：有更新 4、無更新 20、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [Instana](../../products/instana.md) | IBM 安全公告 node/7303316（2026-12-31）：自架版帶到的元件有 44 個 CVE，Build 1.0.285 到 1.0.327 受影響；最高 9.8 | 要看。自架版確認 Build，1.0.327 以前的升到 1.0.329（已經出了）；SaaS 不用動；沒有暫時措施 |
| [Concert](../../products/concert.md) | IBM 一天四份安全公告（2026-12-31）：Keycloak 登入繞過 CVE-2026-127227（9.6，到 3.2.0 都受影響），另外三份是帶到的元件，1.0.0 到 3.1.0 受影響 | 要看。先升到 Concert Software 3.2.0，再套 Platform 3.0.5-patch01（Keycloak 那一個 3.2.0 也受影響）；沒有暫時措施 |
| [Bob](../../products/bob.md) | IBM 安全公告 node/7303276（2026-12-31）：Bob 本體帶到的元件有 139 個 CVE 編號，1.0.2 到 2.3.0 受影響；最高 9.8 | 要看。請使用者更新到 Bob 2.4 與 Bob Shell 2.2.0（已經出了）；沒有暫時措施 |
| [Confluent Platform](../../products/confluent-platform.md) | release notes 出現 8.4.2（changelog 寫 2026 年 12 月，沒有寫哪一天）：DEK Registry 只把 Vault 憑證送給信任的 Vault 位址 | 有用 DEK Registry 加 Vault 的客戶，升級前先設 VAULT_ADDR 或 VAULT_TRUSTED_ADDRESSES，否則加解密會失敗；其他客戶照一般 patch 排 |

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：release notes 要登入才看得到，沒有公開的安全公告頁。

## CVE 重大新聞

2 則，都沒有標【與我們的產品線相關】；CISA KEV 新增 1 筆（HaloPSA），寫在第一則。→ [完整內容](cve.md)

- CISA KEV 新增 HaloPSA 的 CVE-2026-160777（共 1883 筆）：不用登入就能拿到管理權限，1月3日到期；攻擊者用 AI 代理重放廠商公開的 API 文件找到入口
- Ubiquiti 修補 UniFi OS 的 10 個漏洞：CVE-2026-162355、CVE-2026-162356（各 9.6）與 CVE-2026-162357（9.0）最高；UniFi OS 6.1.13 修正，還沒有被利用的證據

## 新知識

3 則。今天是星期五，有本週回顧（21 則）與本週動手題。→ [完整內容](knowledge.md)

- NIST 把 P-256 與 Ed25519 的停用期限提前八年：2027 年底後不准用在新的簽章與金鑰建立；NSA、CISA 等點名四類演算法；Chrome 3月15日起不信任 P-256 的 CA
- Android 12 以上的 TLS 在 1 月底前預設改用後量子混合金鑰交換 X25519MLKEM768；Google 提醒伺服器與負載平衡器要能處理跨封包的 ClientHello，憑證鏈不要依賴 P-256 的公開 CA
- GitHub 緊急修補 Actions 控制平面的缺陷（可能讓攻擊者入侵特定工作流程）：使用者不用動作，沒有 CVE，詳細報告之後才發布

## 深入主題

3／9 OpenShift 平台（OpenShift、3scale）：從 Red Hat 的年度回顧看 OpenShift 5：虛擬機搬遷、平台內建的安全、AI 代理的管控，為什麼被放在同一個平台講。→ [完整內容](deep-dive.md)

## 台灣 IT 重大事件

2 則。→ [完整內容](taiwan.md)

- MyData 外洩後續：數發部改為寄紙本通知信給 45.9 萬戶；發現到公布隔 13 天；11 月用 AI 資安模型檢測過仍沒發現漏洞；賠償沒有承諾
- 亞都麗緻 12月30日發重訊：子公司麗緻管理顧問委外的會員管理系統疑似個資外洩，規模與原因還沒有公布

## 全世界 AI 新功能及重大事件

2 則。→ [完整內容](ai.md)

- 日本政府共用 AI 平臺「源內」：AI 代理人每個工作日執行 4.7 萬次，超過一般聊天的 4 萬次；數位廳提出身分權限、供應鏈、人工核准等六個面向的治理方向（草案）
- 路透社引述消息人士：Anthropic 阻止了一起想偷 Claude 模型資料的行動，沒有發現外洩；Google、Mistral 近期也都是測試環境被入侵

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 110 個來源今天都打開過；1 個失敗：NeuVector 在 SUSE 文件站的舊網址回 404。
- 110 個來源的比對紀錄今天改了 4 個（Instana、Concert、Bob 的 IBM 公告查詢，Confluent Platform 的 release notes）。
- 今天寫出編號的 CVE 共 14 個，都查了 Red Hat、NVD、KEV、EPSS。
- 新的待決定：Concert 公告寫的 3.2.0 文件站還沒有，產品現況表的版本先不改；Confluent Platform 8.4.2 的發布日只有月份，先寫 2026-12。
- Liberty 用 WebSphere 的查詢算更新、Coverity 的來源網址、Operator 類的公告要不要加來源、GCM 要不要改名為 QSCM、JFrog 讀不到時 CI/CD 怎麼列、RHBA 算不算公告、同一份公告點名兩個產品怎麼算、AppScan on Cloud 的日期怎麼寫，都還等 George 決定。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
