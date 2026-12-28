# 晨報 2026-12-29（星期二）｜摘要

**今天最需要注意的一件事**：IBM 12月28日發布 GCM 安全公告：隨附的 Python 套件有 36 個 CVE，2.0.0.0 到 2.0.3.0 受影響，沒有暫時措施。修正是升級到已改名的 Quantum Safe Cryptography Manager 2.1.0.0。 → [產品動態](products.md)

## 產品動態

26 項：有更新 2、無更新 22、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [GCM](../../products/gcm.md) | IBM 安全公告 node/7302797（2026-12-28）：隨附的 Python 套件有 36 個 CVE，2.0.0.0 到 2.0.3.0 受影響；兩個寫 9.8、五個寫 9.1（Authlib、PyJWT） | 要看。修正是升級到 IBM Quantum Safe Cryptography Manager 2.1.0.0，沒有暫時措施；2.1.0 的文件還找不到 |
| [CI/CD](../../products/cicd.md) | Sonatype Nexus Repository 3.99.3（2026-12-28）：修補版，修三個問題，兩個是 HA 部署的死結（Maven 構件並行請求、資料庫結構升級） | 不用馬上動。HA 部署的客戶可以排升級；沒有安全性修正 |

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：release notes 要登入才看得到，沒有公開的安全公告頁。

## CVE 重大新聞

3 則，都沒有標【與我們的產品線相關】；CISA KEV 和昨天相同，沒有新增。→ [完整內容](cve.md)

- Apache ActiveMQ Classic 的 CVE-2026-149118：開了 WebSocket 連接器的 broker 可被不需登入的人遠端執行程式碼；修在 5.19.13 與 6.4.1
- Vim 的 CVE-2026-160591（CVSS 8.5）：用終端機版 Vim 打開惡意檔案可能執行指令；上游修在 patch 9.2.1608，9.2.1611 含全部六個修正
- Cacti 1.2.0 到 1.2.31 在特定 nginx 設定下可被不需登入的人建立管理員帳號（公告評 9.8）；還沒有修正版本，PoC 已公開，沒有 CVE 編號

## 新知識

3 則。→ [完整內容](knowledge.md)

- 攻擊者專找 AI 閘道 LiteLLM：一家公司被從網站前端打進 Kubernetes、拿走主金鑰、自簽額度 100 萬美元的金鑰；對外開放的 LiteLLM 有 7,795 臺
- PyPI 的 adalflow 在 2026-12-24 兩小時內被推上九個帶後門的版本（1.1.5 到 1.1.13）：import 就執行、用 PyPI 本身當備援通道、解除安裝後靠 .pth 檔留著
- GitHub 把內部 DNS 從 Unbound、NSD、PowerDNS 三種軟體換成全 PowerDNS：區域資料用物件儲存同步、不在查詢路徑上，上線前用正式流量的副本比對

## 深入主題

9／9 可觀測性與 AI 開發（Instana、Turbonomic、Bob）：多個團隊共用一座叢集跑 AI 模型時，RBAC 管不到的三件事，以及怎麼用准入政策補上。→ [完整內容](deep-dive.md)

## 台灣 IT 重大事件

3 則。→ [完整內容](taiwan.md)

- 好市多 12月24日公告會員資料遭異常存取：870 筆，511 筆含姓名、電話、地址與身分證字號，359 筆只有會員卡號
- 僑委會 12月24日揭露獎學金申請系統遭攻擊：12月9日發現、12月22日確認資料外傳，約 5,400 名僑生受影響
- 12月24日到 28日五家上市櫃公司發布資安重大訊息：瑞興銀行數位開戶平臺疑遭非正常程序開戶，暫停數位開戶、網銀與行動銀行；另有長榮航太、雄獅、晶豪科、華邦電

## 全世界 AI 新功能及重大事件

2 則。→ [完整內容](ai.md)

- Google 說要更新政策與模型，不讓 Gemini 幫忙削弱密碼學；移轉到後量子密碼仍然允許，但承認可能有不必要的拒絕
- 歐盟 AI Act 第 50 條透明義務：舊系統寬限期 12月2日屆滿；AI 內容要標記（建議至少兩層）、AI 代理要表明身分，罰則最高 1,500 萬歐元或全球營業額 3%

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 110 個來源今天都打開過；1 個失敗：NeuVector 在 SUSE 文件站的舊網址回 404。
- 110 個來源的比對紀錄今天改了 2 個（GCM 的 IBM 公告查詢、Nexus Repository 的 release notes）。
- 今天寫出編號的 CVE 共 9 個，都查了 Red Hat、NVD、KEV、EPSS。
- Coverity 的來源網址、Operator 類的公告要不要加來源、GCM 要不要改名為 QSCM、JFrog 讀不到時 CI/CD 怎麼列、RHBA 算不算公告、同一份公告點名兩個產品怎麼算、AppScan on Cloud 的日期怎麼寫，都還等 George 決定。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
