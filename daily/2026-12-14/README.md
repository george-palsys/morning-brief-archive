# 晨報 2026-12-14（星期一）｜摘要

**今天最需要注意的一件事**：StormBamboo 用尼泊爾與西藏水災當誘餌寄釣魚信；Volexity 說 3 月到 9 月至少五波攻擊用了台灣政府的電子郵件帳號。提醒公部門客戶：政府網域寄來的信也可能是釣魚信。 → [CVE](cve.md)

## 產品動態

26 項：有更新 0、無更新 23、無法確認 2、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

今天 26 項都沒有更新。

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：release notes 要登入才看得到，沒有公開的安全公告頁。
- [CI/CD](../../products/cicd.md)：JFrog Artifactory 的發行說明改版，Self-Managed 的版本資訊改成要登入才看得到；其餘 11 個工具無更新。

## CVE 重大新聞

4 則，都沒有 CVE 編號，也都和我們的產品線沒有直接關係；CISA KEV 今天沒有新增。→ [完整內容](cve.md)

- Ledger 的 Bitcoin app 簽章亂數有偏差，簽夠多次後私鑰可被算出；要升級到 2.6.0 並把資產移走，已有資產被移走
- Microsoft 公開 Windows 後門 ShadowWraith：在記憶體裡編譯執行操作者送來的 C#，歸給與 Secret Blizzard 有關的 Storm-2453，對象主要在亞洲與中東
- StormBamboo 用尼泊爾與西藏水災當誘餌釣魚，寄給 200 多個對象；Volexity 說至少五波攻擊用了台灣政府的電子郵件帳號
- 捷克內政部遭網路攻擊後關閉整個網路，12 月 11 日 Citizen Portal、eDoklady 等線上服務停擺；攻擊類型與攻擊者未確認

## 新知識

5 則。今天是星期一，沒有本週回顧與動手題。→ [完整內容](knowledge.md)

- Red Hat AI 3.6 的 data registry（Technical Preview）：把可用的資料登記成可搜尋的目錄，人和 AI agent 用同一個入口
- KWOK 誰在用：用假節點在筆電上模擬大型 Kubernetes 叢集，Adobe 拿正式叢集的快照在 CI 裡重播驗證
- Cloudflare Artifacts 撐到 4,000 萬個 Git repository 的做法：每個 repository 一個內嵌 SQLite 的 Durable Object，token 只開單一 repository 且短效
- GitHub 漏洞獎勵計畫第 12 年：到 11 月底發出 $967,280，通報量增加 119%，因 AI 產生的低品質通報而提高門檻
- Tracebit 的實驗：在雲端環境放小遊戲與假金鑰當誘餌，AI 攻擊 agent 完成的目標少 21%，時間從 27.6 分鐘拉長到 74.2 分鐘

## 台灣 IT 重大事件

1 則。週末新消息少，沒有湊數。→ [完整內容](taiwan.md)

- 安碁資訊推出 AI 紅隊安全評估共 20 個測試項目（應用層 14 項、基礎架構 6 項），另有 AI 輔助的進階紅隊演練

## 全世界 AI 新功能及重大事件

3 則，都和我們的產品線沒有直接關係。→ [完整內容](ai.md)

- Google 推出語音轉文字模型 Gemini Transcribe Live 1 與 Gemini Transcribe 1：即時轉錄錯誤率低約 35%，單次錄音上限 8 小時
- GitHub Desktop 4.0：Copilot 依目的自動拆分變更並建立提交，個人與工作帳號可以分開設定提交身分
- 媒體報導 Google 可能暫停與資料標註新創 Mercor 的合作；Mercor 執行長否認指控，Google 拒絕評論

## 清單維護

- 來源清單（products.yaml）今天有修正，已送 PR 並合併：https://github.com/george-palsys/morning-brief-archive/pull/45
- 修正內容：JFrog Artifactory 的發行說明網址搬家（Self-Managed 的內容要登入），另外新增公開的 JFrog Security Advisories 當安全公告來源。
- 來源由 109 個變成 110 個，今天都打開過；1 個回 404（NeuVector 在 SUSE 文件站的舊網址）。
- Rancher 文件站的安全公告頁表格仍是空的（連續十一天）。
- 等 George 決定：JFrog 的 Self-Managed 版號以後每天都讀不到，CI/CD 會每天列為無法確認，要不要調整規則。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
