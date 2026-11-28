# 全世界 AI 新功能及重大事件｜2026-11-29

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 3 則。OpenAI、Anthropic、Google、NVIDIA、Hugging Face 的官方頁面在上一份晨報之後都沒有新的發布。下面三則的來源日期都是 2026-11-27，上一份晨報沒有寫到，今天補上；第二、三則只讀了媒體報導，原始來源沒有打開。

### AWS 推出 Amazon Neptune Graph Sessions：給 AI agent 用的圖形資料庫運算模式，閒置 15 分鐘縮到零

- 發生什麼事：AWS 在 Nov 27, 2026 的 What's New 公告 Amazon Neptune Graph Sessions 正式推出（generally available）。這是一種給 agent 用的運算模式：記憶體與 CPU 自動伸縮，閒置 15 分鐘後縮到零，再用到時幾秒內恢復，資料會保留。起始大小可以選 4 s-NCU 或 8 s-NCU，最多長到兩倍；公告寫這樣可以避開佈建模式最少 16 m-NCU 的門檻，費用照實際用到的記憶體算。公告舉的用途是 GraphRAG 助理、AI agent、每個使用者各自的分析。
- 影響：現在不用動作。這和今天新知識段落 GKE 那一則是同一個方向：agent 大部分時間在等，平台開始提供「閒置就不占資源、回來很快」的模式。客戶評估 agent 的基礎架構費用時，計價單位正從「開著的機器」變成「實際用到的量」。
- 來源：https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-neptune-graph-sessions-generally-available

### Shadowserver：網際網路上曝露的 AI 攻擊框架約 4,200 個 IP，ARTEX 占約七成，台灣 10 個（只讀媒體報導）

- 發生什麼事：iThome 在 2026-11-27 報導 Shadowserver 基金會的掃描結果：到 11 月 23 日為止，網際網路上曝露的 agentic AI 攻擊框架實例約 4,200 個 IP，比 11 月 15 日的 3,847 個多 9%。Shadowserver 追蹤 15 種框架，ARTEX 約占 70%（2,700 個以上），其次是 PentestCode 約 600 個、CyberStrikeAI 約 500 個、AntiFox 接近 200 個。依地區：美國約 1,000 個、香港 696 個、中國 651 個；台灣 10 個（先前是 20 個），其中 6 個是 ARTEX。報導寫，曝露在網路上不代表該主機已被入侵。Shadowserver 的原文（依報導是 11 月 25 日發布）今天沒有打開。
- 影響：這是昨天晨報寫的瑞士 NCSC 公告的後續數字：這類工具架在網路上、任何人掃得到的就有幾千個。客戶端要做的事沒有變：收斂對外曝險、已遭利用的漏洞優先修。台灣的 10 個是架設這類框架的主機位置，不是受害者數量。
- 來源：https://www.ithome.com.tw/news/180843 ；https://www.shadowserver.org/news/agentic-ai-attack-frameworks-in-the-wild-what-our-scans-and-honeypots-show/

### Character.AI 破產拍賣要連使用者私人對話一起賣，美國 42 州檢察長向法院提出異議（只讀媒體報導）

- 發生什麼事：iThome 在 2026-11-27 報導：美國 42 個州的檢察長在 11 月 24 日向破產法院提出異議，反對 Character.AI 在 12 月 1 日拍賣平台與使用者的私人對話紀錄。資料涵蓋 2,100 萬個以上的美國帳號，其中 210 萬個以上是未成年人註冊的，內容包含 IP 位址、可能的位置資訊與風險評分；依出售條件，買方不必遵守原本的隱私政策，也不必處理刪除請求。目前唯一公開的出價者是 Smirks and Pangs Acquisition LLC，出價 1,000 萬美元，這家公司在 11 月 13 日才成立。加州檢察長的新聞稿今天沒有打開。
- 影響：和我們的產品線沒有直接關係，現在不用動作。對評估外部 AI 服務的客戶是一個具體的例子：服務商倒閉時，對話紀錄會被當成資產處理，原本的隱私政策不一定跟著走；合約裡要寫清楚資料的刪除與移轉條件。
- 來源：https://www.ithome.com.tw/news/180847 ；https://oag.ca.gov/news/press-releases/attorney-general-bonta-opposes-asset-sale-characterai-amid-child-safety-concerns
