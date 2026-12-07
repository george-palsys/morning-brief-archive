# 晨報 2026-12-08（星期二）｜摘要

**今天最需要注意的一件事**：Exchange Server 的 OWA 零時差漏洞 CVE-2026-145693（CVSS 9.3）已被利用、還沒有修補，先重新啟用 5 月的暫時防護。另外 CVE-2026-139281 共十五張 errata，OpenShift 的 RHCOS 仍未修補。 → [CVE](cve.md)

## 產品動態

26 項：有更新 2、無更新 22、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [OpenShift](../../products/openshift.md) | 十張 2026-12-07 的映像 errata，沒有新的 z-stream；兩張 Critical（RHSA-2026:109372、RHSA-2026:109527）是 AMQ Broker operator 的映像，都列有 CVE-2026-114938 | 叢集本身今天不用動；在 OpenShift 上用 AMQ Broker operator 的客戶更新到 7.14.2.OPR.1.GA 或 7.13.7.OPR.1.GA |
| [JBoss EAP](../../products/jboss-eap.md) | 兩張容器映像 errata（RHBA-2026:109462、RHBA-2026:109463），EAP 8.1 for RHEL 9 與 EAP 7.4 ELS on RHEL 8 的映像重新建置，EAP 版本沒有變 | 只和用 Red Hat 提供的 EAP 映像部署的客戶有關，沿用舊基底映像的要自己觸發重新建置；用 zip 或 RPM 安裝的不用動 |

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：文件入口頁打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。

## CVE 重大新聞

5 則。第一則與我們的產品線相關（OpenShift 的節點作業系統）；CISA KEV 今天沒有新增。→ [完整內容](cve.md)

- 【與我們的產品線相關】CVE-2026-139281 後續：再多四張 RHEL 延長支援版本的 errata，共十五張；OpenShift 的 RHCOS 仍列為受影響、還沒有修補
- CVE-2026-145693：Microsoft Exchange Server 的 Outlook Web Access 零時差漏洞，已被利用、還沒有修補，重新啟用 5 月的暫時防護
- CVE-2026-125690：TeamViewer 的漏洞串可讓攻擊者經由網路在裝置上執行程式碼，CVSS 10.0，更新已釋出
- CVE-2026-129817：Apache Submarine 的 API 驗證可被繞過，CVSS 9.8，專案已退役、不會有修補
- CVE-2026-108144：Veeam Backup & Replication 修補 24 個漏洞，最嚴重的讓未經驗證的遠端攻擊者取得 Backup Administrator 權限，CVSS 9.5

## 新知識

5 則，其中 2 則與我們的產品線相關。今天是星期二，沒有本週回顧與動手題。→ [完整內容](knowledge.md)

- 【與我們的產品線相關】Red Hat：single-node OpenShift 不適合當管理整個叢集群的 hub，正式環境建議用精簡的 3 節點叢集
- ArtexPot：專門反制 AI 攻擊框架 ARTEX 的蜜罐，不靠提示注入，在攻擊方 AI 代理的容器裡執行程式碼
- 【與我們的產品線相關】MCP 參考伺服器 2.7.0 修補 32 項漏洞：AI 代理對被動過手腳的 Git 儲存庫做一般操作，就可能執行別人指定的程式
- RFC 10076：IPv6 位址選擇規則更新，站內已知的 ULA 位址優先於 IPv4 與全球位址
- CNCF：挑「不綁廠商」的 AI coding harness 不能只看是不是開源，TAG Developer Experience 列出評估的問題

## 台灣 IT 重大事件

3 則，都是上市櫃公司發布的資安重大訊息。→ [完整內容](taiwan.md)

- 台灣人壽行動投保建議書系統 12-04 遭未經授權查詢，初估約 54 萬筆客戶資料，含姓名、身分證字號、地址、電話
- 永笙-KY 子公司台灣永生：電子發票委外廠商 PayNow 系統遭外部異常存取，部分消費者資料受影響
- 數字科技旗下一個網站 11-29 到 12-02 出現異常流量，已封鎖異常入口，是否有資料被讀取還在清查

## 全世界 AI 新功能及重大事件

4 則。→ [完整內容](ai.md)

- GitHub Copilot Fusion 正式推出：每一輪自動決定用哪些模型、怎麼搭配、想多深，GitHub 稱在第三方的 coding agent 指數排第一、每個任務的成本約三分之一
- 美國司法部發布指引：檢察官辦 AI 相關不法案件時，會看企業對 AI 代理的資料存取限制、防劫持機制與事後留存的證據
- Cohere 發布開放語音辨識模型 Transcribe 2，另推出 4.5 億參數、可在消費級裝置上跑的 Nano 版
- 美國加州《真人客服權法案》（AB 1609）2027-01-01 上路：年營收超過 5 億美元的企業要讓加州消費者找得到真人客服，AI 客服不得冒充真人

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 今天打開 109 個來源，108 個讀得到，1 個回 404（NeuVector 在 SUSE 文件站的舊網址）。
- 109 個來源裡有 4 個的比對紀錄有改：OpenShift 與 JBoss EAP 的 errata（算產品更新）、Nutanix 安全公告清單的日期與 Rancher 文件站安全公告頁的備註日期（不算產品更新）；其餘 105 個相同。
- Rancher 文件站的安全公告頁表格連續五天是空的；Rancher 的安全公告改看清單裡原本就有的 GitHub Security Advisories，不需要改來源清單。
- BleepingComputer 今天回 403，沒有讀到。

→ [完整內容](maintenance.md)
