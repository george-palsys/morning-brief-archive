# AI 新聞｜2026-12-31

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 2 則：美國眾議院 2月9日要辦 AI 聽證會，以及 Anthropic 對 Claude Desktop 裝置掃描的補充說明（2026-12-30 那一則的後續）。

### 美國眾議院要在 2月9日辦 AI 聽證會，找 OpenAI、Anthropic、Google、Meta、SpaceX 五家的執行長

- 發生什麼事：iThome 2026-12-30 的報導。美國眾議院能源與商業委員會即將接任主席的 Frank Pallone 在 12月29日宣布，2月9日舉行 AI 聽證會。
  - 邀請的五位：OpenAI 的 Sam Altman、Anthropic 的 Dario Amodei、Google（Alphabet）的 Sundar Pichai、Meta 的 Mark Zuckerberg、SpaceX 的 Elon Musk。報導寫 SpaceX 在 2 月收購了 xAI。
  - 方向：民主黨把「有約束力的 AI 監管」列為優先。
  - 先前的動作：10 月發過一封信，要求各家提供事故紀錄，並在 48 小時內向國會通報（關鍵基礎設施是 24 小時）。那封信沒有法律約束力。
  - 參議院也有動作：即將接任衛生、教育、勞工與退休金委員會主席的 Bernie Sanders 邀請同樣五位，加上 Microsoft 的 Satya Nadella，出席另一場聽證。
- 影響：對台灣的客戶沒有直接影響；要看的是美國會不會走向強制的 AI 事故通報。
  - 如果美國立法要求 AI 業者在 24 或 48 小時內通報事故，用這些模型的企業之後可能會在合約或服務條款裡看到對應的變化。這一句是我的推測，報導沒有寫。
  - 2026-12-30 的晨報寫過 Gemini 4 模型程式碼被偷與 Claude Desktop 的裝置指紋模組，都是這類聽證會會問的事。
  - 只讀了 iThome 的報導，委員會的公告沒有打開。
- 來源：https://www.ithome.com.tw/news/181797 （2026-12-30；宣布是 12月29日）。讀了報導；委員會的公告沒有打開。

### Anthropic 補充說明 Claude Desktop 的裝置掃描：手機版也做過類似測試，全部停止，資料刪除中

- 發生什麼事：iThome 2026-12-30 的報導，是 2026-12-30 晨報那一則的後續。Anthropic 在 12月29日進一步說明 Claude Desktop 裡那個掃描裝置的模組（代號 Umber Finch）。
  - 新增的資訊：iOS 與 Android 的 App 也做過類似的測試。所有測試都已經停止，收集到的資料正在刪除，程式碼會透過更新移除。
  - 桌面版的測試期間是 12月15日到 12月27日，對象是不到 10% 的 Free、Pro、Max、Ultra 方案的 Claude Desktop 帳號。
  - 不在範圍內的：Team、Enterprise、API、Claude Code（終端機）、第三方平臺與政府版。
  - 收集的資料：裝置識別碼、硬體序號、安全晶片的公鑰、硬體規格、磁碟加密與防毒的狀態、有沒有用 VPN 或代理、時區、語言、是不是受管理的裝置、有沒有偽裝工具。Anthropic 說大部分在本機先做過雜湊。
  - Anthropic 說沒有讀對話、檔案或按鍵；也承認這段程式碼超出了測試原本的範圍。電腦上有這個檔案，不代表被掃描過。
  - 更新方式：Windows 與 macOS 自動更新，Linux 要手動更新，企業環境由 IT 管理。
  - 手機版的測試期間與範圍，Anthropic 沒有公布。
- 影響：企業方案不在範圍內，但這件事提醒：桌面的 AI 助理也是一支要納管的軟體。
  - 客戶用的如果是 Team 或 Enterprise 方案，Anthropic 說不在這次測試裡。員工自己用個人帳號（Free、Pro、Max）裝在公司電腦上的，才可能在範圍內。
  - 收集的項目裡有硬體序號、磁碟加密與防毒狀態、是不是受管理的裝置。這些對企業來說是資產與端點安全的資訊。客戶可以檢查：公司電腦上能不能自己裝 AI 助理的桌面版、用的是哪一種帳號。
  - 我們代理的 Bob 是 IBM 的 AI 寫程式助理，和這件事沒有關係；提這一則是因為客戶評估任何 AI 桌面工具時，都會問「它在我的電腦上收集什麼」。
  - 只讀了 iThome 的報導，Anthropic 的說明原文沒有打開。
- 來源：https://www.ithome.com.tw/news/181798 （2026-12-30；Anthropic 的說明是 12月29日）。讀了報導；Anthropic 的原文沒有打開。
