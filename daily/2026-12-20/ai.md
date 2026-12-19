# AI 新聞｜2026-12-20

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 2 則。第一則是 Xcode 27.3 內建支援 GitHub Copilot，讀的是 iThome 的報導。第二則是 EFF 要求 Google 讓所有人都能關掉搜尋裡的 AI，只讀了 TechCrunch 報導的前半。

### Apple 的 Xcode 27.3 內建支援 GitHub Copilot：不用另外裝延伸套件，就能把跨檔案的修改交給 AI 代理

- 發生什麼事：iThome 2026-12-18 的報導。GitHub 宣布 Apple 的整合開發環境 Xcode 正式支援 GitHub Copilot。Xcode 是開發 iPhone 與 Mac 應用程式用的工具。
  - 版本：開發者升級到 Xcode 27.3 之後，不必另外安裝延伸套件，就能在 Xcode 內建的程式開發助理裡用 Copilot。報導寫 Apple 在 12 月 14 日發布 Xcode 27.3 正式版。
  - 能做什麼：用自然語言描述需求，讓 AI 代理分析既有專案、寫程式、跨檔案修改。
  - 先前的進度：Apple 今年 2 月在 Xcode 26.3 加入代理人程式開發功能，當時整合的是 Anthropic 的 Claude Agent 與 OpenAI 的 Codex。現在 Copilot 是第三個。
  - 條件：Xcode 27.3 要在 macOS Tahoe 26.6 或更新的版本上執行；在 Settings 的 Intelligence 頁面設定；報導寫所有 Copilot 方案都支援。
  - 原本的 GitHub Copilot for Xcode 延伸套件會繼續提供。
- 影響：和我們代理的產品沒有直接關係。對客戶的意義是：開發工具內建 AI 代理已經是預設，不是開發者自己另外裝的東西了。
  - 金融業客戶有做 iOS 行動銀行 App 的，開發團隊（很多是委外廠商）升到 Xcode 27.3 就有這個功能。客戶的規範如果寫的是「不得安裝 AI 外掛」，現在管不到，因為它不是外掛。
  - 程式碼會送到哪裡、能不能由管理者統一關掉，報導沒有寫，客戶的資安單位要自己向 GitHub 與 Apple 確認。
  - 和我們的產品線的交集是後面那一段：AI 代理改出來的程式碼一樣要過 Coverity 與 Black Duck 的掃描，這一點可以對客戶強調。
  - 只讀了 iThome 的報導，GitHub 的公告沒有打開，沒有實際使用。
- 來源：https://www.ithome.com.tw/news/181478 （2026-12-18）。讀了報導全文；GitHub 的公告沒有打開。

### EFF 要求 Google 讓所有人都能關掉搜尋裡的 AI，並推出瀏覽器延伸套件 Just the Links；Google 本週和美國 FTC 以 10 億美元和解，同意讓學校關閉 AI 功能

- 發生什麼事：TechCrunch December 18, 2026 的報導。EFF（電子前哨基金會，美國的數位權利非營利組織）公開要求 Google 讓一般使用者也能關掉搜尋結果裡的 AI 功能。
  - 起因：報導寫 Google 這個星期和美國聯邦貿易委員會（FTC）達成 $1 billion 的和解，同意讓學校可以關掉 AI 功能而不會失去 Google Search。EFF 要 Google 把同樣的選擇權給所有人。
  - EFF 的說法：把 AI 塞進搜尋是「self-preferencing from a monopolist」（獨占者圖利自己的產品）。使用者直接從 Google 得到答案，就不必點進搜尋結果連到的網站。
  - EFF 自己做了一個瀏覽器延伸套件 Just the Links，可以關掉 Google 與 Bing 搜尋結果上的 AI 摘要。報導寫支援 Chrome、Safari、Firefox、Edge，以及 Brave、Vivaldi 這類以 Chrome 為基礎的瀏覽器；手機上支援 Firefox 與 Safari。
  - 報導提到 DuckDuckGo 與 Brave Search 本來就讓使用者關掉 AI 功能，Google 沒有。
  - 和解的其他條件、Google 的回應，我沒有讀到。
- 影響：和我們代理的產品沒有關係，是一則使用端的消息，對我們有一個實際的提醒。
  - 我們的規則是技術主張要引用原廠文件。搜尋結果最上面的 AI 摘要不是原廠文件，而且常常把不同版本的內容混在一起。同事查 IBM、Red Hat 的版本與指令時，要點進原廠頁面看，不能抄摘要。
  - 公司電腦要不要裝這個延伸套件，是內部 IT 的決定；瀏覽器延伸套件本身也是供應鏈的風險，不要因為是 EFF 做的就直接裝。
  - 只讀了 TechCrunch 報導的前半，EFF 的聲明與和解文件沒有打開。
- 來源：https://techcrunch.com/2026/12/18/eff-calls-on-google-to-let-everyone-turn-off-ai-in-search-launches-an-ai-removing-extension/ （December 18, 2026）。讀了報導的前半；EFF 的聲明與 FTC 的和解文件沒有打開。

