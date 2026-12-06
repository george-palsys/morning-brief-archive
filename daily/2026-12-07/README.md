# 晨報 2026-12-07（星期一）｜摘要

**今天最需要注意的一件事**：CVE-2026-139281（Red Hat 評 9.1）今天多了六張 RHEL errata，RHEL 10 與 9.6、9.2 延長支援版本已有修補；OpenShift 的 RHCOS 仍未修補。先確認 OpenShift 節點有沒有直接對外。 → [CVE](cve.md)

## 產品動態

26 項：有更新 0、無更新 24、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

今天沒有產品有更新。

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：文件入口頁打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。

## CVE 重大新聞

2 則。第一則與我們的產品線相關（OpenShift 的節點作業系統）；CISA KEV 今天沒有新增。→ [完整內容](cve.md)

- 【與我們的產品線相關】CVE-2026-139281 後續：RHEL 10 與 RHEL 9.6、9.2 的延長支援版本有修補了，OpenShift 的 RHCOS 仍列為受影響、還沒有修補
- CVE-2026-85259：Gemini CLI 與 run-gemini-cli GitHub Action 的自動分類 workflow，任何能在公開 repository 開 issue 的人都可能執行指令或讀取機密檔案，CVSS 10

## 新知識

5 則。今天是星期一，沒有本週回顧與動手題。→ [完整內容](knowledge.md)

- NIST 發布「CSF 2.0 半導體製造 Profile」第二版公開草案，意見徵求到 2027-03-04
- RFC 10102：不要把 RPKI 的驗證結果寫進會跨 AS 傳遞的 BGP 屬性，否則一張 ROA 的變動就可能引發全球的 UPDATE 洪流
- Varlock 加入 Cloudflare：用一個可以放進 Git 的 `.env.schema` 檔宣告環境變數與 secret 的型別、規則與來源，專案維持 MIT 授權
- Google 的 Agent Anomaly Detection 新增 Token Misuse 偵測：分辨「用很多 token 的正當使用者」與「讓 agent 白白產出的濫用」（Private Preview）
- GitHub 說明 AI 寫的程式碼變多之後怎麼分層檢查：本機先審、pull request 上 CodeQL 加 AI 掃描、再回頭掃沒有人動的舊程式碼

## 台灣 IT 重大事件

2 則。週末新消息少，沒有湊數。→ [完整內容](taiwan.md)

- 數產署說明 Taiwan Tongues 語音資料集爭議：展示用語料來自 Mozilla Common Voice，補上來源標註、移除 zh-CN 音檔後重新上架
- 智德萬與宏碁智醫簽合作備忘錄：把多款醫療影像 AI 整合到 Liger 平臺，之後上 Azure 雲端市集用訂閱、依使用量計費

## 全世界 AI 新功能及重大事件

4 則。→ [完整內容](ai.md)

- Anthropic 公開自家的 pretraining loss 曲線，回應 OpenAI「用 loss 訂共同上限」的提議：認為只看 loss 不夠，要加上整體能力、躲避監控的能力與 AI 加速 AI 研發的程度
- Google 推出醫療開放模型 MedGemma 2：加入工具呼叫與依據參考資料作答，有伺服器與行動裝置兩種大小
- 英國秘密情報局局長在杜哈論壇警告 AI 有「可能是災難性的風險」，要各國準備面對一段範圍廣、情況複雜的網路動盪期
- YouTube 宣布付費訂閱的音樂分潤不再計入「完全由 AI 產生」的音樂，但不下架；另推出讓歌手找出仿冒自己聲音的工具

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 今天打開 109 個來源，108 個讀得到，1 個回 404（NeuVector 在 SUSE 文件站的舊網址）。
- 109 個來源裡只有 1 個的比對紀錄有改（Rancher 文件站安全公告頁的備註日期），其餘 108 個相同；不算產品更新。
- Rancher 文件站的安全公告頁表格連續四天是空的；Rancher 的安全公告改看清單裡原本就有的 GitHub Security Advisories，不需要改來源清單。
- 更正昨天的說法：QSE 的 What's new 頁已經在來源清單裡，沒有等 George 決定的事。

→ [完整內容](maintenance.md)
