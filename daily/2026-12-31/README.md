# 晨報 2026-12-31（星期四）｜摘要

**今天最需要注意的一件事**：IBM 12月29日發布安全公告：WebSphere Application Server 8.5、9.0 與 Liberty 隨附的 Java SDK 有 13 個 CVE，最高 8.8。修正是 SDK 8 SR8 FP76；8.5 先套 interim fix。 → [產品動態](products.md)

## 產品動態

26 項：有更新 3、無更新 21、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [WebSphere Application Server](../../products/websphere-application-server.md) | IBM 安全公告 node/7302928（2026-12-29）：隨附的 IBM Java SDK 有 13 個 CVE，8.5 與 9.0 受影響；最高 8.8，另有四個 8.1 | 要看。9.0 把 SDK 更新到 8 SR8 FP76；8.5 套 DT510571 的 interim fix 或等 8.5.5.32（公告寫 2027 年第一季）；沒有暫時措施 |
| [WebSphere Liberty](../../products/websphere-liberty.md) | IBM 安全公告 node/7302928（2026-12-29）：和 WebSphere Application Server 同一份，Liberty 的各版持續交付都列為受影響 | 要看。把 Liberty 用的 Java 換成 IBM SDK 8 SR8 FP76；用 Semeru 的要另外看 Semeru 的公告（今天沒有查） |
| [Bob](../../products/bob.md) | IBM 安全公告 node/7303142（2026-12-30）：Bob Premium Package for DevSecOps 帶到的三個 npm 套件（node-tar、minimatch、glob）共 30 個 CVE，1.0.0 到 1.0.2 受影響；最高 8.7 | 有裝這個套件的要看。修正是升到 1.0.3，沒有暫時措施 |

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：release notes 要登入才看得到，沒有公開的安全公告頁。

## CVE 重大新聞

3 則，都沒有標【與我們的產品線相關】；CISA KEV 新增 12 筆，寫在第一則。→ [完整內容](cve.md)

- CISA KEV 兩天新增 12 筆（共 1882 筆）：Trellix HX Console 三筆、VMware vCenter 一筆、PaperCut 四筆、GLPI 兩筆、Nu.Validator、CAREL；都不是我們代理的產品
- Citrix NetScaler 的 CVE-2026-19490（8 月已修補）在 12月24日被大規模掃描：9,337 個端點裡 98 個有漏洞、94 個交出 session；台灣在最多的地區之列
- Apache 軟體基金會 12月8日發現被入侵，入口是公開的 Apache Syncope 示範站（CVE-2026-149407）；ASF 說專案的原始碼與發行版本沒有受影響

## 新知識

3 則。→ [完整內容](knowledge.md)

- Kubernetes v1.38 把 Pod 寫入上限從每秒 1,800 拉到 4,800 個請求：瓶頸在 API server 的 Go 記憶體回收，不在 etcd；v1.38 還沒進到我們代理的平台
- AI 代理找到可追溯到 1999 年的 glibc 本機提權漏洞：兩小時、幾美分做出攻擊程式；12月8日已修補，沒有裝語言套件的主機與 Alpine 不受這個手法影響
- SOCRadar：兩個月內 52 國的銀行與信合社有 232 起資安事件，115 起和第三方廠商有關，其中五家廠商就牽涉 74 起

## 深入主題

2／9 軟體供應鏈與應用安全：一份公告 30 個 CVE、三個 npm 套件：相依套件的漏洞公告怎麼讀。→ [完整內容](deep-dive.md)

## 台灣 IT 重大事件

2 則。→ [完整內容](taiwan.md)

- 數發部 12月30日起開放 MyData 個資外洩查詢（check.moda.gov.tw）：458,986 戶戶籍資料受影響，不會用簡訊或電子郵件通知
- 普鴻資訊 12月29日法說會：今年 1 月起出貨的設備都帶 PQC 加密卡，十多家金融客戶用在金管會 API 申報系統，功能待授權開通

## 全世界 AI 新功能及重大事件

2 則。→ [完整內容](ai.md)

- 美國眾議院能源與商業委員會 2月9日辦 AI 聽證會，邀 OpenAI、Anthropic、Google、Meta、SpaceX 五家執行長；民主黨主張有約束力的監管
- Anthropic 補充：Claude Desktop 的裝置掃描測試在 12月15日到 27日、不到 10% 的個人方案帳號；手機版也測過；全部停止、資料刪除中；企業方案不在範圍

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 110 個來源今天都打開過；1 個失敗：NeuVector 在 SUSE 文件站的舊網址回 404。
- 110 個來源的比對紀錄今天改了 3 個（WebSphere Application Server、WebSphere Liberty、Bob 的 IBM 公告查詢）。
- 今天寫出編號的 CVE 共 20 個，都查了 Red Hat、NVD、KEV、EPSS。
- 新的待決定：WebSphere 的公告點名 Liberty，但 Liberty 的查詢名稱查不到，今天兩項都算有更新。
- Coverity 的來源網址、Operator 類的公告要不要加來源、GCM 要不要改名為 QSCM、JFrog 讀不到時 CI/CD 怎麼列、RHBA 算不算公告、同一份公告點名兩個產品怎麼算、AppScan on Cloud 的日期怎麼寫，都還等 George 決定。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
