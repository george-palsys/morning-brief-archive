# 新知識｜2026-12-27

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 3 則：一則攻擊手法與防禦（攻擊者借用大學的防火牆大量掃描 WordPress），兩則架構與實務（OpenEverest 自建資料庫服務的設計教訓、Kyverno 怎麼限制 AI 代理的權限）。

### 攻擊者把一所大學的防火牆當工作站：掃了 35 萬個 WordPress 網站，只打進 6 個

- 類別：新攻擊手法與防禦技術
- 這是什麼：The Hacker News 2026-12-25 報導 Censys 的研究（作者 Andrew Northern 與 Mark Ellzey）：印尼一所大學的 OPNsense 防火牆被攻擊者拿來放工作目錄、web shell 與回連監聽程式，而且整個目錄對外公開，研究人員因此看到一整套大量掃描 WordPress 外掛漏洞的工具。
- 原理：
  - 時間與位置：從 2026-12-22 起，這臺防火牆的兩個位址對外提供攻擊者的工作目錄。
  - 規模：為了找「Drag and Drop Multiple File Upload for Contact Form 7」這個外掛，掃了超過 351,000 個網站；Forminator 掃了 54,029 個；File Manager 掃了 24,995 個。
  - 成果很少：研究人員確認被打進去的只有 6 個網站，分屬 5 個組織。
  - 工具：公開的檔案有 1,103 個，其中 424 個 Python 指令稿、50 個 shell 指令稿、15 個編譯好的掃描器。工具組提到 14 個 2026 年的漏洞，還有幾個沒有 CVE 編號的外掛漏洞；編號我沒有逐一查證，這裡不寫。
  - 打進去之後：植入名為「Alfa Team」的 web shell，掃描結果用 Telegram 回傳。
  - 怎麼留下來：把 shell 複製到清理時不會掃到的目錄；改 .htaccess，讓上傳資料夾重新可以執行 PHP。
  - 有 AI 寫程式工具的痕跡：15 個掃描器裡有 7 個留著 OpenCode（一個 AI 寫程式代理）的暫存路徑；474 個指令稿裡有 171 個檔名以版本號結尾，看得出反覆修改。
  - 報導另外提到 Acronis 的研究團隊追蹤的一個用 AI 輔助的攻擊行動（代號 Cinnabar Starling，2026 年 7 月 22 日到 10 月 26 日）。
- 用在哪裡：重點有兩個：邊界設備被入侵後會變成攻擊別人的跳板；清理網站時只刪上傳目錄不夠。
  - 防火牆、VPN 這類邊界設備被入侵，受害的不只自己。學校或機關的位址信譽通常比較好，被拿來掃描別人比較不容易被擋。
  - 事件處理時要查三件事：上傳目錄以外有沒有多出來的 PHP 檔、.htaccess 有沒有被改、有沒有對外連到 Telegram 的流量。
  - 「掃 35 萬、進 6 個」說明大量掃描的命中率很低，但成本也很低。有 AI 工具之後，改寫掃描器的成本更低。
  - 和我們的產品沒有直接關係：WordPress 與 OPNsense 都不在產品線裡。客戶的官網常是外包的 WordPress，可以當成提醒。
  - 只讀了 The Hacker News 的報導，Censys 的原文沒有打開。
- 來源：https://thehackernews.com/2026/12/attacker-abuses-universitys-firewall-in.html （2026-12-25）。讀了報導；Censys 的研究原文沒有打開。

### 自己蓋資料庫即服務（DBaaS）：OpenEverest 從「一個通用的資源」改成「共用骨架加各引擎的 provider」

- 類別：架構與實務
- 這是什麼：CNCF 部落格 2026-12-24 的文章，作者是 Solanica 的 Diogo Recharte 與 Marcin Gwozdz。OpenEverest（原名 Percona Everest）已捐給 CNCF，是 Sandbox 專案，授權是 Apache 2.0。文章講它在 Kubernetes 上包裝多種資料庫 operator 的設計，第一版哪裡做錯，第二版怎麼改。
- 原理：
  - 第一版的做法：用一個 `DatabaseCluster` 自訂資源同時描述 MySQL、PostgreSQL、MongoDB，再由 OpenEverest 翻譯成各個 operator 自己的資源。
  - 第一版的問題：要加新的資料庫引擎很難，因為每個引擎的邏輯都寫在核心裡；升級也綁在一起，文章舉的例子是為了拿 MongoDB 的修正而升級，結果可能連 PostgreSQL 也被重新啟動。
  - 第二版的做法：共用的部分只留骨架，叫做 `Instance`，由幾種積木組成（拓撲、元件、儲存、資源）。
  - 各引擎專屬的邏輯搬到各自的 provider。每個 provider 照自己的時程發版，不必等核心。
  - 介面也不用改前端程式：provider 附一份描述畫面欄位的 YAML，介面照它產生表單。
  - 文章用 MongoDB 的分片（sharded）拓撲當例子，說明第二版怎麼描述比較複雜的部署。
- 用在哪裡：這是「一個平台包很多 operator」時常見的取捨：共用的抽象做得太滿，之後每加一種就要改核心。
  - 客戶在 OpenShift 或 RKE2 上想做內部的資料庫自助服務時，這篇可以當設計參考：先問共用的欄位有哪些、各引擎專屬的放哪裡、能不能分開升級。
  - 「升級一個引擎會不會動到別的引擎」是實際維運會遇到的問題，評估任何多引擎的 operator 平台都可以問。
  - OpenEverest 是 CNCF Sandbox 專案，成熟度是最早期的一級；我們沒有代理，也沒有實際安裝測試。
  - 讀了文章；OpenEverest 的文件與程式碼沒有打開。
- 來源：https://www.cncf.io/blog/2026/12/24/how-to-build-your-own-dbaas/ （2026-12-24）。讀了文章；OpenEverest 的文件沒有打開。

### Kyverno 怎麼減輕維護者的負擔：先自動化、再用 AI，AI 代理關在沙箱裡

- 類別：架構與實務
- 這是什麼：CNCF 部落格 2026-12-23 的文章，作者 Suhaani Agarwal（LFX 的 mentee）。Kyverno 專案當時有 333 個開著的 PR、534 個開著的 issue，維護者看不完。文章講他們分三層處理，重點是每一層給 AI 多少權限。
- 原理：
  - 第 0 層：AI 程式碼審查工具（CodeRabbit、Copilot）加上一份 AGENTS.md，先告訴 AI 這個專案的規矩。
  - 第 1 層：放在 kyverno/assistant 的可重複使用 GitHub Actions。處理 PR 的那一段不用 AI 模型、也不碰任何機密，只做分類與貼標籤（例如 ready-for-review）。
  - 第 1 層的結果：在 815 個 PR 上留了說明；133 個可以審、91 個等作者、97 個等 CI 核准、51 個有合併衝突、5 個排進下一版。
  - issue 的部分：534 個裡有 519 個被分到五個佇列。GitHub Agentic Workflow 在 12月1日上線，那個代理沒有 shell、只有唯讀權限。
  - 第 2 層：Kyverno Assistant，一個 AI 代理，鎖在 OpenShell 沙箱裡跑（OpenShell 也是 CNCF 的專案）。
  - 為什麼要沙箱：文章的說法是，代理會讀公開的文字（issue、PR 留言），這些文字誰都能寫；如果代理旁邊就放著 SSH 金鑰與 token，等於讓外人寫的字有機會碰到機密。
- 用在哪裡：順序是重點：能用規則做的先用規則做，AI 放在最後，而且權限給到最小。
  - 和 2026-12-26 寫的 DeepMind 安全監督代理是同一個方向：不讓 AI 代理在沒有限制的環境裡讀外部內容又握有憑證。
  - 客戶評估 AI 寫程式代理（含 IBM Bob）時可以問：代理讀得到哪些外部內容、它的執行環境裡有沒有金鑰或 token、有沒有 shell。
  - CI/CD 上的做法可以直接參考：處理外部 PR 的工作流程不給機密；需要機密的步驟和讀外部內容的步驟分開。
  - 數字是文章寫作當時的，作者是專案的參與者；沒有另外查證。
- 來源：https://www.cncf.io/blog/2026/12/23/fighting-maintainer-fatigue-in-kyverno-automation-first-ai-second-and-an-openshell-sandbox-around-it-all/ （2026-12-23）。讀了文章；kyverno/assistant 的程式庫與 OpenShell 的文件沒有打開。
