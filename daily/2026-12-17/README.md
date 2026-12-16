# 晨報 2026-12-17（星期四）｜摘要

**今天最需要注意的一件事**：Red Hat 在 2026-12-16 發布 JBCS httpd 2.4.62 SP9（Critical），修補 mod_http2 的 CVE-2026-137827（9.8）。先查有沒有同時開 HTTP/2 與反向 DNS 查詢，有的先停用 HTTP/2，再更新到 SP9。 → [產品動態](products.md)

## 產品動態

26 項：有更新 6、無更新 18、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [JBCS httpd](../../products/jbcs-httpd.md) | 2026-12-16 發布 2.4.62 SP9（RHSA-2026:115150、RHSA-2026:115147，Critical），修補 CVE-2026-137827（mod_http2，9.8）與 CVE-2026-130807（mod_ssl，7.5） | 要。先查有沒有同時開 HTTP/2 與反向 DNS 查詢；有的先停用 HTTP/2，再更新到 SP9 |
| [OpenShift](../../products/openshift.md) | 2026-12-16 發布 5.0.6、4.22.27、4.21.47、4.20.51、4.19.60 五份 Important 安全公告，都帶核心的 CVE-2026-139120（9.8，要能控制 NVMe/TCP target 或在路徑上） | 要。目標版本各加一版；有用 NVMe over TCP 的節點優先 |
| [WebSphere Application Server](../../products/websphere-application-server.md) | 2026-12-15 兩份安全公告影響 traditional 9.0 與 8.5：CVE-2026-137661（不用驗證刪除任意檔案，9.1，Critical）與 CVE-2026-148670（SSRF，8.7）；fix pack 要到 1Q2027 | 要。評估 APAR DT508542 與 DT508966 的 interim fix；DT508542 另有手動步驟，要先讀 APAR |
| [WebSphere Liberty](../../products/websphere-liberty.md) | 2026-12-15 再兩份安全公告：Apache James Mime4J 的 CVE-2026-85111（CVSS 4.0 8.7）、CVE-2026-85108（7.5），要開 restfulWS；SSRF 的 CVE-2026-148670（8.7），要開 sipServlet-1.1 | 要。先查 server.xml 有沒有開 restfulWS-3.0、3.1、4.0 或 sipServlet-1.1，有開的評估 interim fix |
| [CI/CD](../../products/cicd.md) | Argo CD 補發四份安全公告（兩份 Critical 9.9，可在 repo-server 執行指令），修正版 v3.6.7、v3.5.13、v3.4.19；OpenShift GitOps 1.22.7、1.21.11（Critical）與 1.23.0；OpenShift Pipelines 1.25.0；runner v2.339.1 | 要。Argo CD 更新的順序往前排；OpenShift GitOps 有沒有帶進修正還沒確認 |
| [JBoss EAP](../../products/jboss-eap.md) | 2026-12-16 三份容器映像的 bug fix 公告：RHBA-2026:117026（8.2）、RHBA-2026:117023（8.1）、RHBA-2026:117025（7.4 ELS）；EAP 本身沒有新版本 | 看情況。用 Red Hat EAP 容器映像的客戶下次重建時更新；內容今天沒有讀到 |

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：release notes 要登入才看得到，沒有公開的安全公告頁。

## CVE 重大新聞

4 則，都和我們的產品線沒有直接關係；CISA KEV 今天沒有新增。→ [完整內容](cve.md)

- CVE-2026-120017 SAP NetWeaver AS ABAP：SAML 2.0 沒驗簽章，不用帳號就能冒充任何使用者（CVSS 10.0），11 月已修補，12 月第二週起被利用
- CVE-2026-127507 Oracle Database「Oracle24Shell」：不用帳號就能在主機執行指令（9.8），12 月 15 日修補；修補前先限制 TCP 1521
- CVE-2026-142383 Fortinet FortiWeb：不用帳號就能做管理動作（CVSS 9.8），已被利用；更新後還要查有沒有被放進去的管理員帳號
- CVE-2026-142748 NemesIIS（後續）：趨勢科技一台 IIS 伺服器被打進去，經銷夥伴入口網站的帳號密碼外流；受害統計升到至少 3,722 台

## 新知識

4 則。今天是星期四，沒有本週回顧與動手題。→ [完整內容](knowledge.md)

- Redis 兩位工程師的 GitHub 帳號被盜用，15 分鐘推 27 個 commit 傾印機密；放簽章金鑰的 environment 沒有限制分支、也不用核准
- AI-Hulud：惡意程式改寫 Agents.md、Claude.md 這類設定檔，AI coding agent 一讀就中招並繼續擴散；目前 385 個 repo
- Cloudflare Workers 的 federated credential bindings（open beta）：程式只呼叫 fetch()，OIDC token 與短期憑證都不經過程式
- Kubernetes v1.38 發布：69 項 enhancement（12 項 Stable），Pod 層級資源設定與不重建 Pod 調整資源進入 Stable；kubectl 串流固定走 WebSocket

## 台灣 IT 重大事件

3 則。→ [完整內容](taiwan.md)

- 期交所修訂期貨商資安檢查機制三項：輸入檢查要在伺服器端做、異地備援清單定期檢視、直接連接交易網路的設備禁用危害國家資通安全產品
- 數發部公布 2026 至 2030 年智慧政府計畫：與 16 個部會合作，AI 從智慧客服延伸到智慧櫃檯與智慧秘書；涉及民眾權益仍須人為覆核
- 玉山金控談 AI 與 IT 整合：Project DARE 三年 14 個大項、約 130 個子項，下一步是企業級 AI 代理框架與把 AI 導入整個開發生命週期

## 全世界 AI 新功能及重大事件

4 則，都和我們的產品線沒有直接關係。→ [完整內容](ai.md)

- Google 發表資安專用模型 Gemini Titanium：只給通過審核的夥伴用；在 Chromium 上找到 140 個先前不知道的漏洞（Google 自己的數字）
- Anthropic 與 Arm、HHMI Janelia 擴大 Model Hardware Standard（research preview）：AI agent 用同一個介面操作感測器到機器人
- Google 推出決策模型 Gemini Decision 2：一次請求最多問 1,000 道問題，直接回傳判斷與機率；每百萬輸入詞元 0.1 美元
- Nvidia 推出開放權重的決策模型 Nemotron 3.5 Decision：80 億參數，可以用自己的資料再訓練，可從 Hugging Face 取得

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 110 個來源今天都打開過；2 個失敗：NeuVector 在 SUSE 文件站的舊網址回 404，OpenShift 文件站入口一直轉址打不開（今天新的）。
- Rancher 文件站的安全公告頁表格仍是空的（連續十四天）。
- Black Duck SCA 2026.11.0 的功能變動頁今天補讀了前面一部分，寫在產品動態的個別項目裡。
- 更正昨天：Argo CD v3.6.7 與 v3.4.19 其實是安全修正版，見產品動態第五則。
- 等 George 決定：JFrog 的 Self-Managed 版號每天都讀不到，要不要調整規則（2026-12-14 提出）。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
