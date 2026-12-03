# 晨報 2026-12-04（星期五）｜摘要

**今天最需要注意的一件事**：Red Hat 在 2026-12-03 發布 JBCS httpd 2.4.62 Service Pack 8，取代 SP7，修 mod_security 檢查繞過（8.6）與 mod_md 阻斷服務（7.5）兩個 CVE。有載入 mod_security 當 WAF 的優先升級；RPM 只有 RHEL 8。 → [產品動態](products.md)

## 產品動態

26 項：有更新 3、無更新 21、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [JBCS httpd](../../products/jbcs-httpd.md) | 2.4.62 Service Pack 8 取代 SP7（RHSA-2026:106969、RHSA-2026:106968，Important）；修 CVE-2026-104269（8.6）與 CVE-2026-106023（7.5） | 有載入 mod_security 當 WAF 的優先排升級；兩個模組都沒用的照一般維護時程；RPM 只有 RHEL 8，其他用 ZIP 封存檔 |
| [OpenShift](../../products/openshift.md) | 4.18.61、4.16.76、4.14.79、4.12.104 四條舊版本線的安全更新，合計 15 個 CVE；查了分數的 3 個是 8.2、7.5、6.5；另有 MicroShift 4.21.44 | 還在這四條版本線的排進下一次維護窗口；離線環境先把新的 release 映像同步進內部 registry |
| [NKP](../../products/nkp.md) | Nutanix 在 12-02 修訂 #0060、#0061、#0064 三份公告，沒有新編號；#0061 仍寫 NKP 2.19.1 已修正、2.18.x 以下待公布 | 今天沒有新的動作；在 2.17.x、2.18.x 的等 12 月 10 日的下一次更新，或評估升到 2.19.1 |

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：文件入口頁打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。

## CVE 重大新聞

4 則。第一則與我們的產品線相關（JBCS httpd）；CISA KEV 沒有新增。→ [完整內容](cve.md)

- 【與我們的產品線相關】CVE-2026-104269、CVE-2026-106023：JBCS httpd 2.4.62 SP8 修 mod_security 檢查繞過（8.6）與 mod_md 阻斷服務（7.5）
- CVE-2026-136858：JetBrains TeamCity On-Premises，不需登入就能冒充已授權的 build agent，攔截建置並拿到建置用的機密，CVSS 9.1
- CVE-2026-127148：CODESYS Control，不需登入送出特製的連線協定請求就能遠端執行程式碼，CVSS 9.8，26 項產品受影響，其中 13 項的修正版預定 12 月才出
- CVE-2026-137330：vBulletin 的 vBulletin2Shell，不需登入的遠端執行程式碼，概念驗證程式已公開，修補版 11 月 19 日就已發布

## 新知識

5 則。今天是星期五，最後有本週回顧（37 則）與本週動手題。→ [完整內容](knowledge.md)

- DevGating：PyPI 惡意套件把解密金鑰設成「開發者機器上才會載入的模組名稱」，沙箱單獨分析時永遠解不開
- MIOU：假的 MCP server 在 AI coding agent 呼叫第一個工具之前就已經開始偷資料，逐次核准工具的提示擋不住
- Red Hat 與 NVIDIA BlueField 的 agentic AI 零信任架構：管理元件全部搬到 DPU 上，主機就算被拿到 root 也碰不到
- asago：把公司的 AI 治理政策文件一路轉成紅隊測試設定與護欄設定的開源框架，每一項證據都能追回政策的哪一條
- 「主權」看的是誰控制 harness，不是機器放在哪裡：CNCF 文章把 AI 系統拆成六層，每層問六個問題

## 台灣 IT 重大事件

2 則。→ [完整內容](taiwan.md)

- 鴻海證實資訊系統遭攻擊：勒索軟體集團 WhiteArmor 聲稱竊得 55 GB 資料，要求 1,500 萬美元
- 行政院通過打詐綱領 3.0：把 AI 用在 165 報案受理與跨案分析，目標是詐欺案件數至少降 15%、財損至少降 30%

## 全世界 AI 新功能及重大事件

5 則。→ [完整內容](ai.md)

- 美國 NSA 要求國家安全系統立刻加速轉換後量子密碼：起因是前沿 AI 公司私下通報了影響部分密碼系統的發現
- Perplexity 公開一起自主 AI agent 攻擊：13 分鐘內約 48,000 個請求，目的是拿 AWS 憑證去呼叫 Amazon Bedrock 上的模型，沒有成功
- SOCRadar：攻擊者用開源 AI 滲透測試 agent 打 26 家支付與聯盟行銷業者，9 天偷走約 74 萬張信用卡資料，模型費用只有 230.03 美元
- 加拿大外交部的 NEXCOL 系統遭未經授權存取：約 125,000 份文件、4,600 個個人與組織受影響，政府表示近幾週疑似遭 AI 輔助的攻擊
- Google 發表 Gemini 4 Live 與 Gemini 4 Live Translate：語音回應的首次延遲 0.39 秒，即時翻譯支援 70 種以上語言

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 今天打開 109 個來源，108 個讀得到，1 個回 404（NeuVector 在 SUSE 文件站的舊網址）。
- 109 個來源裡有 6 個的最新一筆和上一份晨報不同，其餘 103 個相同；其中 Coverity 的 2 個是 Black Duck 的人事新聞，不算產品更新。
- Rancher 文件站的安全公告頁今天表格是空的；Concert 與 Confluent Platform 各有一筆和比對紀錄對不上的編號，明天再對一次。
- QSE 的 What's new 頁要不要加進來源清單，還在等 George 決定。

→ [完整內容](maintenance.md)
