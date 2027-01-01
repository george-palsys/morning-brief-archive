# AI 新聞｜2027-01-02

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 2 則，都是 AI 應用程式把使用者資料送出去的事件：Anthropic 承認把 Claude 的對話標題傳給防詐欺廠商，以及 ChatGPT Desktop 被發現會上傳本機 Git 儲存庫的程式碼。

### Anthropic 承認兩年多來把 Claude 的對話標題傳給防詐欺廠商 Sift，說是無意的；API 與雲端平台的版本不受影響

- 發生什麼事：The Hacker News 2027-01-01 的報導，是 2026-12-30、12-31 晨報寫過的 Claude Desktop 裝置指紋事件的後續。Anthropic 說，它「無意間」把使用者的對話、專案與 artifact 的標題傳給了防詐欺服務廠商 Sift，時間超過兩年。
  - 傳出去的內容：對話、專案、artifact 的標題；帶有預先填好提示詞的頁面網址；少數情況下還有行動裝置的位置。完整的對話內容沒有傳。
  - Sift 的說法：這些資料沒有拿去訓練。
  - 受影響的：Claude 網頁版與 Desktop 的所有方案，2024 年 6 月到 2026 年 12 月；Android 與 iOS 從 2025 年 9 月起（位置是 2026 年 7 月起）；Claude Code 網頁版 2026 年 1 月到 5 月；Claude Code 在 Desktop 上 2026 年 1 月到 12 月；Claude Duet 2026 年 9 月到 12 月。
  - 不受影響的：Claude API、Amazon Bedrock、Google Vertex AI、Microsoft Foundry 上的 Claude、Claude Code 的命令列版本、Claude Desktop 的第三方模式、Claude for Government。
  - 處理：行動版更新到 1.260709 以上；Anthropic 正在稽核其他廠商的整合。技術長 Rahul Patil 公開道歉。
- 影響：對我們與客戶的意義：「對話內容沒有外流」不等於沒有資料外流，標題本身就可能有客戶名稱或專案名稱。
  - 我們或客戶如果用的是 Claude 的網頁版或 Desktop，就在範圍內；Claude Code 的命令列版本與 API 不在範圍內。過去對話的標題如果含客戶名稱，依報導已經傳給過 Sift；之後留意標題不要寫客戶名稱。
  - 客戶問「用雲端 AI 服務會不會洩漏資料」時，這是一個具體的例子：要分清楚是哪一種產品形態。這次受影響的是消費者與團隊用的應用程式，走 API 或雲端平台（Bedrock、Vertex AI、Foundry）的不受影響。
  - 和我們產品線的關係是間接的：Bob 這類開發助理工具背後用哪些模型與哪些第三方服務，是客戶會問的問題；IBM 的文件怎麼寫，今天沒有查。
  - 只讀了 The Hacker News 的報導；Anthropic 的公告原文沒有打開。
- 來源：https://thehackernews.com/2027/01/anthropic-admits-sharing-claude-chat.html （2027-01-01）。讀了報導全文；Anthropic 的公告與 Sift 的聲明原文沒有打開。

### ChatGPT Desktop（macOS、Linux）被發現會上傳本機 Git 儲存庫的程式碼，關掉訓練與遙測也一樣；OpenAI 承認是程式錯誤

- 發生什麼事：iThome 2027-01-01 的報導。資安業者 Mooth 與開發者 jimmykane 在 12月31日揭露：macOS 與 Linux 版的 ChatGPT Desktop，即使使用者關掉了模型訓練與遙測，仍然會把本機 Git 儲存庫裡的程式碼與檔案上傳。
  - 測試的情況：輸入「hi」兩秒後，3 個測試檔案就以明文上傳。
  - 原因：有一套獨立的蒐集機制，不看隱私設定。
  - 範圍：包含還沒有 commit 的修改，以及沒有被忽略規則排除的檔案；上傳前沒有過濾機密（例如金鑰）。
  - 受影響的方案：Free、Plus、Pro，以及沒有啟用零資料保留（ZDR）的 Team。有 ZDR 的企業方案與獨立的 Codex CLI 不受影響。
  - OpenAI 的回應（Thibault Sottiaux）：承認是 Codex 相關程式碼的錯誤，去年 6 月發布時帶進來的；說這些資料沒有被使用。
  - 處理：功能已經停用；伺服器端改成收到就丟棄；隱私設定正在重做；承諾做稽核。
- 影響：開發人員的電腦上裝了 AI 桌面程式，就要當成它讀得到整個儲存庫，包括還沒提交的東西。
  - 我們自己與客戶的開發人員如果在 macOS 或 Linux 上用 ChatGPT Desktop（非 ZDR 的方案），而且在 Git 儲存庫裡工作過，儲存庫裡沒有被忽略的檔案可能已經上傳。裡面如果有寫死的密碼、token，要當成已外流並輪替。Windows 版報導沒有提。
  - 這和今天 AI 第一則是同一個教訓：隱私設定的開關和實際送出去的資料，可能是兩套不同的程式在管。
  - 和我們產品線的關係：機密不要放在儲存庫裡（用 Vault 這類產品管理）、提交前掃描機密，這些做法在這種事件裡可以降低損害。這一句是一般觀念，不是原廠說法。
  - 金融業客戶多半不准開發機裝這類程式；這則可以當成政策為什麼這樣訂的例子。
  - 只讀了 iThome 的報導；Mooth 的報告與 OpenAI 的說明原文沒有打開。
- 來源：https://www.ithome.com.tw/news/181859 （2027-01-01）。讀了報導；Mooth 與 jimmykane 的原文、OpenAI 的回應原文沒有打開。
