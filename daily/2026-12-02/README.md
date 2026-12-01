# 晨報 2026-12-02（星期三）｜摘要

**今天最需要注意的一件事**：Red Hat 在 2026-12-01 發布 OpenShift Pipelines 1.23.5，評為 Critical：內含的 OpenJDK 有 CVE-2026-114938，不需登入就能遠端執行程式碼。用 1.23 的客戶優先排更新；1.24 有沒有修還無法確認。 → [產品動態](products.md)

## 產品動態

26 項：有更新 2、無更新 22、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [OpenShift](../../products/openshift.md) | 4.20.48（RHSA-2026:102893）與 4.19.57（RHSA-2026:102913）安全更新，都是 Important；合計 43 個 CVE，沒有 Critical | 4.20、4.19 的客戶照一般修補週期排；離線環境先鏡像新的 release image |
| [CI/CD/OpenShift Pipelines](../../products/cicd.md) | 1.23.5（RHSA-2026:105922、RHSA-2026:105845，Critical）；19 個 CVE，4 個 Critical，最高是 OpenJDK 的 CVE-2026-114938（9.8） | 用 1.23 的客戶優先排更新；1.24 有沒有修無法確認 |
| [CI/CD/OpenShift GitOps](../../products/cicd.md) | 1.22.5（RHSA-2026:105082，Important）；9 個 CVE，沒有 Critical | 1.22 的客戶照一般修補週期排；更正昨天寫的「1.22 沒有要做的事」 |

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：文件入口頁打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。

## CVE 重大新聞

5 則。第一則與我們的產品線相關；CISA KEV 新增 2 筆，寫在第二則。→ [完整內容](cve.md)

- 【與我們的產品線相關】CVE-2026-98232：Linux kernel 掃描 USB 儲存裝置時堆疊越界，插入特製 USB 裝置不必登入就可能以 root 執行指令，研究者稱為 USB2Shell，Red Hat 評 Important
- CVE-2026-61500、CVE-2026-125160：CISA KEV 於 2026-11-30 新增兩個已遭利用的漏洞，Rejetto HTTP File Server 可被偽造管理員 cookie 後執行程式碼，TYPO3 CMS 的表單上傳洩漏儲存路徑
- CVE-2026-120665、CVE-2026-120667、CVE-2026-123780、CVE-2026-120666：OpenSSL 釋出 4.1.1、4.0.4、3.5.10，修補 3 個 Moderate 與 1 個 Low，三個 Moderate 只影響 4.0 與 4.1
- CVE-2026-97631：EDK II 的 PXE 網路開機程式碼有 18 年的緩衝區溢位，機器網路開機時，連得到它的人可在作業系統載入前執行程式碼，Google 在實驗環境繞過 Secure Boot，Red Hat 評 Critical
- 4HTTP2Shell（尚無 CVE 編號）：網路監控工具 Cacti 開放訪客帳號時，未登入者用 4 個 HTTP 請求串連 SQL injection 與 Poller 命令執行，可在伺服器上執行指令

## 新知識

5 則。→ [完整內容](knowledge.md)

- Claude 找到的格密碼量子演算法：加速只在次數 n 變大時出現，ML-KEM 與 ML-DSA 的 n 固定在 256，靠的是增加 rank k
- Red Hat Enterprise Linux for Amazon EKS：worker node 的作業系統改用 image mode，以 OCI 映像檔發布，由 operator 就地更新
- Falco 告警變成 merge request：AI agent 只有唯讀權限，Kyverno CLI 先驗證修補，人決定要不要合併
- OpenShell 的三個擴充點與 Policy Prover：agent 可以申請更多權限，形式驗證保證不會超過管理者訂的上限
- GitHub 私下通報漏洞的數據：2026 年前八個月 85,520 件，是 2025 全年的 8.4 倍，等待處理的有 40,440 件

## 台灣 IT 重大事件

5 則。→ [完整內容](taiwan.md)

- 中華電信發布資安重訊：非關鍵基礎設施的系統遭駭客利用 AI 攻擊，約 4.6 萬筆過往年度抽獎及贈獎資料疑遭未經授權存取
- 台新新光金控發布資安重訊：子公司新光人壽的電子保單下載系統遭未經授權存取，已通報主管機關並通知受影響客戶
- 新紡發布資安重訊：委外電商平臺服務廠商伊比薩發現異常資料存取，部分客戶個資與交易記錄受影響
- 葡萄王發布資安重訊：子公司葡眾的企業流程管理系統（BPM）遭網路攻擊，100 筆以內會員資料遭未經授權存取，一週內第二則
- 資安署公布 2026 年 60 場機關資安稽核結果：四大面向六項常見缺失，物聯網設備未落實安全性設定 100%，營運持續演練與委外廠商管理不足各 63.3%

## 全世界 AI 新功能及重大事件

4 則。→ [完整內容](ai.md)

- Anthropic 公開 Claude 找到的格密碼量子演算法：針對 ML-KEM 與 ML-DSA 依據的數學問題，審查小組與 Cloudflare 都說現行標準不受實際威脅
- AWS re:Invent：開放權重模型 Amazon Ergo 正式上線，AWS Greenlight 用自動推理管 agent，AWS Continuum 擴大到供應鏈、威脅與 agent
- OpenAI 與 Anthropic 同一天發文，主張限制前沿 AI 的進展速度：OpenAI 提兩項原則，Amodei 提五項立法建議
- NVIDIA 發表 Model Risk Bench：與 Microsoft 訂出共同的模型風險分類，集合多家廠商的評測、後訓練與偵測工具

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 今天打開 109 個來源，108 個讀得到，1 個回 404（NeuVector 在 SUSE 文件站的舊網址）。
- Red Hat 的 errata 清單今天被 OpenShift Virtualization 的 errata 蓋過，查詢筆數加到 80 才看到 4.20.48 與 4.19.57；GitOps 1.22.5 昨天沒有讀到，今天補上。
- Liberty 26.0.0.12、WAS 9.0.5.30、WAS 8.5.5.32 的預計日期由 1 December 2026 改成 TBD，還沒有發布。
- QSE 的 What's new 頁要不要加進來源清單，還在等 George 決定。

→ [完整內容](maintenance.md)
