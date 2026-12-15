# 晨報 2026-12-16（星期三）｜摘要

**今天最需要注意的一件事**：Red Hat 在 2026-12-15 對 OpenShift 5.0.5、4.22.26、4.21.46、4.19.59 再發布四份 Critical 公告，含 CVE-2026-132825（ruby，9.8）。版本號和昨天一樣，目標不用改，更新順序往前排。 → [產品動態](products.md)

## 產品動態

26 項：有更新 7、無更新 17、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [OpenShift](../../products/openshift.md) | 2026-12-15 對 5.0.5、4.22.26、4.21.46、4.19.59 再發布四份 Critical 公告，含 CVE-2026-132825（ruby，9.8）與 CVE-2026-99362（nfsd，9.4）；版本號不變 | 要。目標版本不用改，把更新的順序往前排；4.20 今天沒有 Critical 的公告 |
| [WebSphere Liberty](../../products/websphere-liberty.md) | IBM 2026-12-15 發布兩份安全公告：CVE-2026-92877（JAXB 的 XXE，CVSS 4.0 8.3）與 CVE-2026-136658（錯誤訊息洩漏敏感資訊，CVSS 3.1 7.7），影響 17.0.0.3 到 26.0.0.11 | 要。先查有沒有開 jaxb、xmlBinding、restConnector 這幾個 feature；有的話裝 interim fix，修正版 27.0.0.1 預計 1Q2027 |
| [QSE](../../products/qse.md) | IBM 2026-12-15 發布安全公告 node/7300655：2.2.2 到 2.3.3.2 受多個第三方元件漏洞影響，修正版是 2.4.0.0 | 看情況。不緊急（IBM 列為 Low）；新的 POC 與離線安裝包改用 2.4.0.0 |
| [CI/CD](../../products/cicd.md) | GitLab 2026-12-15 發布 Critical Patch Release 19.6.4、19.5.11、19.4.13，修補 ExifTool 的 CVE-2026-151084；Argo CD 發布 v3.6.7 與 v3.4.19 | 要。自己架 GitLab 18.7.0 以後版本的客戶盡快升到修補版；Argo CD 照一般節奏排 |
| [Black Duck SCA](../../products/black-duck-sca.md) | release notes 頁在 12/15/2026 換成 2026.11.0：文件容器從部署套件移除，離線環境的說明連結改指向本機的 PDF | 要。離線安裝文件裡的映像檔清單與檢查步驟要對照 2026.11.0 改；功能變動頁還沒讀到，先不要對客戶下結論 |
| [JBoss EAP](../../products/jboss-eap.md) | Red Hat 2026-12-15 發布 RHBA-2026:115233，更新 EAP 7.4 ELS on RHEL 8 的容器映像，帶進 expat 的安全修正；EAP 版本不變 | 看情況。只有用 EAP 7.4 ELS 容器映像的客戶要重新拉取映像 |
| [Palsys One](../../products/palsys-one.md) | HCL AppScan on Cloud「New on December 15, 2026」：IAST .NET agent 1.17.7 加入 NemesIIS（CVE-2026-142748）與 IIS2Bleed（CVE-2026-145705）的偵測規則 | 看情況。有用 IAST 掃 .NET 應用程式的客戶更新 agent；這是偵測不是修補 |

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：release notes 要登入才看得到，沒有公開的安全公告頁。

## CVE 重大新聞

4 則，都和我們的產品線沒有直接關係；CISA KEV 今天新增兩筆。→ [完整內容](cve.md)

- CVE-2026-141110 Citrix NetScaler：未經驗證繞過身分驗證（CVSS 9.4），已被利用；修補版已出，管理介面不要讓外部連得到
- CVE-2026-142748 NemesIIS（後續）：出現會自己擴散的蠕蟲；攻擊者同時用 12 月 10 日緊急修補的 CVE-2026-105519，有人進去後找 Vault 憑證
- CISA KEV 新增兩筆：CVE-2026-142119（ONLYOFFICE Workspace）與 CVE-2026-123903（VMware vCenter Server），到期日都是 2026-12-18
- DEUTZ 的診斷軟體 SerDia 更新管道被入侵：1 小時 43 分內換 7 個版本的竊密程式，偷 SSH 金鑰、雲端憑證與 Kubernetes 設定

## 新知識

5 則。今天是星期三，沒有本週回顧與動手題。→ [完整內容](knowledge.md)

- Bex 供應鏈攻擊：把正式環境機密編碼後印到公開的 GitHub Actions 建置記錄，機密遮蔽擋不住；建置記錄要當成外流管道來管
- CNCF：AI agent 的平台每一層管制點都要留證據（誰、依哪條規則、什麼決定）；NetworkPolicy 預設不記錄被擋下的連線
- CNCF：從 NGINX 的 Ingress 換到 Gateway API，三個名字很像的專案要分清楚；已退役的只有社群的 Ingress-NGINX（2026 年 3 月）
- FIDO 聯盟因應 P-256 疑慮加速 Passkey 的後量子密碼學布局；報導寫 Chrome 與 Edge 自 2027 年 3 月起不再信任用 ECDSA P-256 金鑰的 CA 憑證
- GitHub pull request artifacts（公開預覽）：PR 多一個 Artifacts 分頁，把分析與截圖比較等證據掛在指定的 commit 上

## 台灣 IT 重大事件

4 則。→ [完整內容](taiwan.md)

- 國科會揭露「臺灣智慧國家行動方案」：10 年內至少 2GW 算力、帶動 1,000 億美元投資，政府出資約一成，算力中心採 BOO 模式
- 勞動部發布雇主運用 AI 的勞動權益保障指引：錄取、考核、陞遷、解僱最終宜由人判斷，不新增法定義務
- 衛福部發布 3 大醫療資安指引（CIRP、BCP、DRP）：院長統籌，分基礎級與進階級，要求防竄改備份與隔離環境重建
- 三家上市櫃公司 12 月 14 日發布資安重訊：寶齡富錦、惠民實業、宏碁資訊；宏碁資訊代維運的售票系統被微軟最新漏洞打進去，已修補並重建

## 全世界 AI 新功能及重大事件

4 則，都和我們的產品線沒有直接關係。→ [完整內容](ai.md)

- Anthropic、OpenAI、Meta 停掉替俄羅斯招募外國人上前線的詐騙招募行動：至少 12 個帳號、團隊至少 52 人，Claude 被拿來寫內部系統與話術
- OpenAI 企業報告：前 10% 企業與一般企業的用量差距從 4.9 倍拉大到 8.1 倍；agent 類產品占企業輸出 token 的 76%，金融與保險業最低（62%）
- OpenAI 推出 Skydive：桌面版 ChatGPT 用語音指揮電腦操作，最快每分鐘 300 次點擊；先給 Pro 方案
- Claude 可以在 iOS 與 Android 上依描述做主畫面小工具；Pro、Max、Ultra 方案可用

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 110 個來源今天都打開過；1 個回 404（NeuVector 在 SUSE 文件站的舊網址）。
- Rancher 文件站的安全公告頁表格仍是空的（連續十三天）。
- Black Duck SCA 2026.11.0 的功能變動頁今天沒有讀到，明天再讀。
- 等 George 決定：JFrog 的 Self-Managed 版號每天都讀不到，要不要調整規則（2026-12-14 提出）。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
