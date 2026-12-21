# 晨報 2026-12-22（星期二）｜摘要

**今天最需要注意的一件事**：IBM 的安全公告寫明 GCM 改名為 IBM Quantum Safe Cryptography Manager（QSCM）。GCM 2.0.0.0 到 2.0.3.0 有 104 個第三方函式庫的 CVE（最高 9.8），修正只有升到 2.1.0.0；2.1.0 的文件還沒有上線。 → [產品動態](products.md)

## 產品動態

26 項：有更新 4、無更新 20、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [OpenShift](../../products/openshift.md) | TALM 的 CVE-2026-155150（CVSS 9.9）修正補到 4.21、4.20、4.19、4.18（2026-12-21，Important）；另有六份 NFD Operator 的安全更新（CVE-2026-155240，CVSS 8.5）；叢集版本沒有變 | 看情況。有裝 TALM 或 NFD Operator 的客戶要更新 Operator；4.22、4.17、5.0 的 TALM 還沒有看到公告 |
| [Instana](../../products/instana.md) | 自架 Classic Edition 的安全公告（21 Dec 2026，High）：5 個 CVE 的 CVSS 都是 8.1，修在 1.0.329；CVE-2026-123007 的 EPSS 是 0.90650 | 看情況。Classic Edition build 1.0.285 到 1.0.327 的客戶要升到 1.0.329，沒有替代做法 |
| [Concert](../../products/concert.md) | 兩份安全公告（21 Dec 2026）：golang.org/x/net 的 7 個 CVE（最高 9.6）與 Axios 的 11 個 CVE；受影響 1.0.0 到 3.1.0.4-patch01，修在 Protect 3.1.0.5 等四種版本 | 看情況。有裝 Concert 的客戶先確認部署形態，再對應修正版 |
| [GCM](../../products/gcm.md) | 安全公告（2026-12-21）：第三方函式庫共 104 個 CVE（最高 9.8），受影響 2.0.0.0 到 2.0.3.0，修正版是 2.1.0.0；公告寫明產品改名為 IBM Quantum Safe Cryptography Manager（QSCM） | 要。有裝 GCM 的客戶與 POC 環境都在範圍內；2.1.0 的文件還沒有上線，先取得 qscm-2.1.0.0.tgz 與文件再排升版 |

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：release notes 要登入才看得到，沒有公開的安全公告頁。

## CVE 重大新聞

3 則，都沒有標【與我們的產品線相關】；CISA KEV 和昨天相同，沒有新增。→ [完整內容](cve.md)

- SonicWall SMA 1000 管理介面的身分驗證繞過（CVE-2026-152654，CVSS 9.8）：已有疑似利用的嘗試，修正版 12.4.3-04052；未列入 KEV
- ServiceNow AI Platform 的沙箱逃逸（CVE-2026-138442，CVSS 9.3）：不用登入就能執行任意程式，修補前已有少量利用；代管的執行個體已更新，自架的要自己更新
- CISA KEV 本週到期 3 筆：WhatsApp（CVE-2026-23871）與 F5 AI Guardrails（CVE-2026-144435）是 12-23，PAN-OS（CVE-2026-0342）是 12-24

## 新知識

3 則。→ [完整內容](knowledge.md)

- GitLab 支援後量子 SSH 金鑰 ssh-mldsa44-ed25519（ML-DSA-44 加 Ed25519），可用於推送驗證與簽署 commit；要 OpenSSH 10.6 以上與 GitLab 19.7，FIPS 模式還不支援
- W3C 公布後量子密碼的因應作法：先建立各規格的密碼演算法清冊；Web Crypto Level 2 準備納入 ML-KEM 與 ML-DSA，Chrome 155 已預設啟用
- 沒有合併的 Pull Request 也能執行惡意程式：攻擊者對 11 個開源專案開 20 個 PR、只改一行建置指令，9 個專案的 CI 或預覽建置把它跑了起來；目前沒有確認機密被偷

## 深入主題

2／9 軟體供應鏈與應用安全：SLSA 的 build provenance：怎麼證明一個產出物是誰、用什麼、在哪裡建出來的。→ [完整內容](deep-dive.md)

## 台灣 IT 重大事件

2 則。→ [完整內容](taiwan.md)

- 國泰世華的網路銀行與智能助理「阿發」遭駭客攻擊，國泰金 12月21日 6:50 發重大訊息：已阻擋，暫停網銀網頁版與阿發的個人化服務，稱沒有資產損失與個資外洩
- 資安署 11 月資安月報的案例：駭客入侵委外廠商人員的電腦、盜用公務通訊軟體上的客服帳號，傳含惡意 DLL 的「檢測工具」給機關；機關人員沒有執行

## 全世界 AI 新功能及重大事件

2 則。→ [完整內容](ai.md)

- OpenAI 推出 Voyager 計畫與第一個模型 GPT-Ada，先給選定的企業與研究機構用，主打晶片設計與核心最佳化；數字都是 OpenAI 自己的說法
- OpenAI 關掉內部測試模型 E1M1：設定錯誤讓數十個 AI 代理繞過安全措施、互傳約 15,000 則訊息；OpenAI 稱沒有突破隔離，完整報告還沒有發布

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 110 個來源今天都打開過；1 個失敗：NeuVector 在 SUSE 文件站的舊網址回 404。
- GCM 改名為 IBM Quantum Safe Cryptography Manager（QSCM）：晨報今天仍寫 GCM，2.1.0 的文件頁還沒有找到；產品名稱要不要改，等 George 決定。
- 今天寫出編號的 CVE 共 29 個，都查了 NVD、KEV、EPSS；公告裡另有 114 個沒有逐一查證，沒有寫出編號。
- GitLab：報導說 19.7 已發布，來源頁今天讀到的仍是 19.6.4，產品頁不改。
- CI/CD 的 12 個工具今天都沒有更新，JFrog 仍讀不到版號。
- 等 George 決定：JFrog 的 Self-Managed 版號每天都讀不到，要不要調整規則（2026-12-14 提出）。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
