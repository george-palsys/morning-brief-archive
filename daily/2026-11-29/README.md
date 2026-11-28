# 晨報 2026-11-29（星期日）｜摘要

**今天最需要注意的一件事**：Palsys One 底層的 HCL AppScan on Cloud 停用 CWE Top 25 2021 與 2023 的報告與政策，原本套用的應用程式自動改用 CWE Top 25 2025 政策，合規報告結果可能和上次不同。 → [產品動態](products.md)

## 產品動態

26 項：有更新 1、無更新 23、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [Palsys One](../../products/palsys-one.md) | HCL AppScan on Cloud「New on November 29, 2026」：停用 CWE Top 25 2021 與 2023 的報告與政策；SCA 可掃 SPDX 2.3 的 SBOM；RapidFix 支援 DAST；SAST 兩個預設值改變 | 用 CWE Top 25 2021 或 2023 政策的客戶，先告知報告依據會改成 CWE Top 25 2025；其他項目不急 |

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：文件入口頁打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。

## CVE 重大新聞

4 則。沒有與我們的產品線直接相關的；CISA KEV 今天沒有新增。→ [完整內容](cve.md)

- CVE-2026-137964：ToolJet 的 GitHub Actions 發行流程把 PR 標題直接塞進 shell，合併後就會執行標題裡的指令
- CVE-2026-138005、CVE-2026-138004、CVE-2026-138003：TRENDnet TEW-751DR 路由器的 UPnP 相關介面有三個可遠端利用的漏洞，攻擊手法已公開
- CVE-2026-137974：RHEL 的 tuned 在 spindown-disk profile 下可讓本機使用者以 root 執行指令，RHEL 7 與 RHEL 8 受影響
- CVE-2026-137898：Linux-PAM 的 pam_econf 會到目前目錄下名為 (null) 的資料夾找設定，可被用來提權；Red Hat 寫 RHEL 與 OpenShift 不受影響

## 新知識

6 則。→ [完整內容](knowledge.md)

- Device code 釣魚對上 AI coding agent：使用者在真的 GitHub 頁面輸入一組碼，攻擊者就拿到 agent 的工作階段
- 「使用者有要求這件事嗎？」：在 agent 每次呼叫工具之前，用政策引擎擋下被注入的指令
- 用 Gemini 加上 constraint solver 找 Go 的越界錯誤：fuzzing 漏掉的，從 panic 的條件倒推回輸入
- ABFS：Google 開源 Android 用的檔案系統，超大 Git 專案的 checkout 從約 36 分鐘降到 8 秒內
- Agent 是工作階段，不是請求：為 AI agent 規劃 Kubernetes 節點時，八成時間在等
- Amazon CloudWatch 把 AWS 服務的指標轉成 OpenTelemetry 格式，可以用 PromQL 查，基本層級不另外收費

## 台灣 IT 重大事件

2 則。→ [完整內容](taiwan.md)

- 萬家福通知會員：委外廠商發現網購系統遭攻擊，部分會員與訂單資料可能被擷取，官網暫停使用
- 安心食品（摩斯漢堡）聲明：系統遭惡意網路攻擊，會員資料被未經授權存取

## 全世界 AI 新功能及重大事件

3 則。→ [完整內容](ai.md)

- AWS 推出 Amazon Neptune Graph Sessions：給 AI agent 用的圖形資料庫運算模式，閒置 15 分鐘縮到零
- Shadowserver：網際網路上曝露的 AI 攻擊框架約 4,200 個 IP，ARTEX 占約七成，台灣 10 個（只讀媒體報導）
- Character.AI 破產拍賣要連使用者私人對話一起賣，美國 42 州檢察長向法院提出異議（只讀媒體報導）

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 今天打開 109 個來源，108 個讀得到，1 個回 404（NeuVector 在 SUSE 文件站的舊網址）。
- QSE 的 What's new 頁要不要加進來源清單，還在等 George 決定。
- Instana 的 IBM 公告查詢今天沒有回傳 node/7298440，直接打開該頁讀得到；OpenShift 的 Errata Search 最上面換成 NVIDIA driver 映像的 errata。兩者都不是產品更新。

→ [完整內容](maintenance.md)
