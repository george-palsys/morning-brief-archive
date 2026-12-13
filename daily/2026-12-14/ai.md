# AI 新聞｜2026-12-14

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 3 則，都和我們的產品線沒有直接關係。依序是 Google 的語音轉文字模型 Gemini Transcribe、GitHub Desktop 4.0 的 Copilot 自動拆分提交、媒體報導 Google 可能暫停與 Mercor 的合作。第三則只有媒體報導，當事人沒有證實。

### Google 推出語音轉文字模型 Gemini Transcribe Live 1 與 Gemini Transcribe 1：即時轉錄的錯誤率比前一代低約 35%，單次錄音上限從 1 小時拉到 8 小時

- 發生什麼事：來自 iThome 的報導。Google 在 12 月 10 日推出兩個語音轉文字模型，一個做即時轉錄，一個處理錄音檔。
  - 即時轉錄的字詞錯誤率（WER）比前一代低約 35%。
  - 報導引用 Artificial Analysis 的數字：即時轉錄的 WER 從 4.0% 降到 2.6%，錄音轉錄從 2.6% 降到 2.2%。
  - 單次錄音的上限從 1 小時提高到 8 小時。
  - 兩個模型分別支援 88 種及 93 種語言；最多可以設 1,000 個自訂詞彙，用來讓專有名詞辨識得比較準。
  - Gemini API 與 AI Studio 已經開放。
- 影響：和我們代理的產品沒有直接關係。和日常工作有關的是會議與教育訓練錄音的逐字稿：8 小時的上限與自訂詞彙（可以放產品名稱與客戶名稱）對整理長時間的錄音有幫助。要注意的是資料會送到 Google 的雲端，金融業與公部門客戶的會議錄音能不能這樣用，要先看對方的規定。中文（特別是台灣用語）的錯誤率報導沒有另外寫。
- 來源：https://www.ithome.com.tw/news/181247 。讀了 iThome 的報導全文；Google 的發表文章與 Artificial Analysis 的原始數據沒有打開。

### GitHub Desktop 4.0：Copilot 把選取的變更依目的自動分組、寫提交訊息並建立 Git 提交；個人與工作帳號可以分開設定提交身分

- 發生什麼事：來自 iThome 2026-12-11 的報導。GitHub Desktop 是 GitHub 的桌面版 Git 用戶端，4.0 版加了兩項功能。
  - 自動拆分提交：Copilot 分析開發者選取的變更，把新增功能、修正錯誤、更新文件等不同目的的修改分成各自的提交，並產生每一筆的提交訊息。以前 Copilot 只能替單筆提交寫訊息。
  - 權限的設計：Copilot 不能直接執行 Git 操作，也不能改工作目錄的檔案。由 GitHub Desktop 先驗證提交計畫，確認沒有遺漏、重複或超出選取範圍的變更，再建立提交。
  - 失敗或中途取消時，GitHub Desktop 會嘗試撤銷這次建立的提交，並保留工作目錄的檔案內容。
  - 預設不會自動推送到遠端 repository，要自己開啟；推送失敗時本機的提交會留著。
  - 提交身分：3.7.0 已經能同時登入個人與工作帳號，但提交時用的姓名與電子郵件仍照 Git 組態。4.0 可以替各帳號分別設定，並依 repository 指定的帳號套用；沒有指定帳號的 repository 照原本的 Git 組態。
  - GitHub Desktop 免費；AI 輔助提交的功能適用所有 GitHub Copilot 方案。
- 影響：和我們代理的產品沒有直接關係，是開發工具的更新。對我們自己有用的是提交身分那一項：同一台電腦同時用個人與公司帳號時，公司 repository 的提交紀錄出現個人電子郵件是常見的問題，4.0 可以依 repository 分開。自動拆分提交那一項值得注意的是做法：AI 只提計畫，實際的 Git 操作由工具驗證後才做，而且預設不推送。
- 來源：https://www.ithome.com.tw/news/181242 （2026-12-11）。讀了 iThome 的報導全文；GitHub 的發表文章沒有打開。

### 媒體報導 Google 可能暫停與資料標註新創 Mercor 的合作；Mercor 執行長否認與中國業務有關的指控

- 發生什麼事：來自 TechCrunch December 12, 2026 的報導，轉述 Forbes 的消息。Mercor 是替 AI 公司找人做資料標註與評測的新創。這一則只有媒體報導，Google 沒有證實。
  - Forbes 報導 Google 暫停了與 Mercor 的合作。TechCrunch 的標題用的是「may have paused」。
  - 消息來源說這次暫停和 Mercor 的中國業務無關。
  - Mercor 執行長 Brendan Foody 說相關指控不是事實，並說「Sales to China account for less than 1% of our revenue」。
  - Google 拒絕評論。
- 影響：和我們代理的產品沒有直接關係，內容也還沒有當事人證實，先當成待確認的消息。記下來的原因是它反映一個客戶會在意的問題：AI 模型背後的資料標註與評測外包給誰、資料經過哪些國家。金融業客戶評估 AI 服務時問到供應鏈，這類消息是背景，但不能拿這一則當定論。
- 來源：https://techcrunch.com/2026/12/12/google-may-have-paused-its-work-with-data-labeling-startup-mercor/ （December 12, 2026）。讀了 TechCrunch 的報導全文；Forbes 的原始報導沒有打開。

