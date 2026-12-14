# 晨報 2026-12-15（星期二）｜摘要

**今天最需要注意的一件事**：Red Hat 在 2026-12-14 發布 OpenShift 5.0.5、4.22.26、4.20.50、4.19.59 修補版。4.22、4.20、4.19 的清單含 RHSB-2026-022 的 CVE-2026-133354，可排更新；更新後 OLMConfig 緩解仍要套。 → [產品動態](products.md)

## 產品動態

26 項：有更新 3、無更新 21、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [OpenShift](../../products/openshift.md) | 2026-12-14 發布 5.0.5、4.22.26、4.20.50、4.19.59 修補版（Important）與 4.21.46 的 extras；4.22.26、4.20.50、4.19.59 的清單裡有 RHSB-2026-022 的 CVE-2026-133354 | 要。4.22、4.20、4.19 的客戶排更新，更新後 OLMConfig 緩解仍要套；5.0 的清單沒有這個 CVE，維持先套緩解 |
| [CI/CD](../../products/cicd.md) | Tekton 在 2026-12-14 發布 LTS 修補版 v1.18.1、v1.15.7、v1.12.5、v1.9.11、v1.6.10；v1.15.7 與 v1.12.5 修了 libcurl 的四個 CVE | 看情況。自己裝上游 Tekton v1.15 或 v1.12 的客戶排更新；用 OpenShift Pipelines 的等 Red Hat 的 errata |
| [Palsys One](../../products/palsys-one.md) | HCL AppScan on Cloud「New on December 14, 2026」：Static analysis client 8.0.1768；SAST 的 AI 分析改成預設開啟，`-aisast` 旗標已移除 | 要。先檢查 CI/CD 腳本有沒有用 `-aisast`；對 AI 處理有規定的客戶先告知 |

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：release notes 要登入才看得到，沒有公開的安全公告頁。

## CVE 重大新聞

5 則，都和我們的產品線沒有直接關係；CISA KEV 今天沒有新增。→ [完整內容](cve.md)

- CVE-2026-142748 NemesIIS（後續）：約 80 個美國政府網站 13 小時內被植入 webshell；CISA 標成已用於勒索軟體攻擊
- Microsoft 365 寄件驗證被繞過（SoftSeal）：冒用 100 多個品牌的信通過 SPF、DMARC、ARC；Microsoft 已在 12 月 6 日修正
- zotero-mcp-server 官方發行被劫持：0.18.1 版夾帶惡意下載器，啟動 MCP server 時才觸發；安全版本是 0.18.0
- Mailbird Next 官方 Windows 安裝檔與更新被植入惡意程式：4.38.2 部分套件受影響，更新到 4.39.1 會偵測並移除
- Akira 勒索軟體集團的基礎設施被跨國執法行動查扣：300 多台伺服器與網域、300 萬歐元，一人在羅馬尼亞被捕

## 新知識

5 則。今天是星期二，沒有本週回顧與動手題。→ [完整內容](knowledge.md)

- Red Hat 的 LLM 自動化紅隊演練第二篇：先掃出弱點、再疊執行期護欄；只加一個分類器，hate speech 的攻擊成功率由 90% 降到 70%
- CNCF：六個小模型都會被提示注入騙到，但寄到公司外的信是 0；擋住的是 NetworkPolicy、工具 schema 與簽章這些平台邊界，不是模型
- Cloudflare Programmable Flow Protection 正式推出：客戶寫 C 程式逐封包判斷 UDP 流量，上傳前用開源驗證器證明程式安全
- GitHub Copilot 的 decision models（公開預覽）：專門回答是非、選擇與評分題，一次最多 32 題，回傳每個答案的機率
- 資安院公開用 Claude Code 找 API 弱點的四個步驟與實測：14 次指令、AI 實際處理 14 分 16 秒、提出兩個修補 PR

## 台灣 IT 重大事件

3 則。→ [完整內容](taiwan.md)

- 資安院對資安長的三項建議：用 AI 主動找漏洞、用「尖叫測試」清掉沒人管的系統（先停用不刪除、30 天除役）、優先補零信任與 MFA、WAF 與 WAAP、RBI
- 健策精密（3653）重訊證實部分資訊系統遭攻擊，有駭客組織宣稱取得資料；Hudson Rock 指可能與 The Gentlemen 有關，公司沒有證實
- 另外三家上市櫃公司發布資安重訊：盈正遭網路攻擊、誠研的立可得服務異常、Gogolook 的程式碼管理平臺遭未經授權存取

## 全世界 AI 新功能及重大事件

2 則，都和我們的產品線沒有直接關係。→ [完整內容](ai.md)

- Google 推出 Gemini Agent：串接 Gmail、Calendar、Drive，可以代打電話給店家與下單；先在美國、加拿大、澳洲、南韓推出
- Anthropic 公布 490,074 名 Claude 使用者的調查：最多人要的是更安全地發展 AI（32%），其次是更容易取得（27%）

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 110 個來源今天都打開過；1 個回 404（NeuVector 在 SUSE 文件站的舊網址）。
- Rancher 文件站的安全公告頁表格仍是空的（連續十二天）。
- CI/CD 今天因為 Tekton 有更新列為有更新；JFrog Artifactory 的 Self-Managed 版號仍然讀不到（要登入）。
- 等 George 決定：JFrog 的 Self-Managed 版號每天都讀不到，要不要調整規則（2026-12-14 提出）。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
