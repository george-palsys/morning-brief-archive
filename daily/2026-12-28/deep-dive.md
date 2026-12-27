# 深入主題｜2026-12-28

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

## 8／9 DevSecOps 與掃描（AppScan、Palsys One、CI/CD）：把靜態掃描接進 CI 之後怎麼調：從 GitHub 的 CodeQL 看查詢組合、設定檔、排除路徑與自訂規則

今天是第八篇深入主題，接著昨天的主題線 7，輪到主題線 8。

### 為什麼現在看

- 本主題線近期沒有新消息，這篇寫原理。三個產品今天都沒有新的版本或公告：AppScan 360° 仍是 2.2.0；HCL AppScan on Cloud 的 What's new 最上面仍是「New on December 27, 2026」（2026-12-26 寫過）；CI/CD 的 12 個工具今天沒有更新（JFrog Artifactory 的版號讀不到）。
- 選這個題目的原因：GitHub Actions 是 CI/CD 這一項追蹤的 12 個工具之一。GitHub 在 2026-12-18 寫了一篇完整的文章，講靜態掃描接進 CI 之後怎麼調整。
- 客戶導入靜態掃描時，第一次掃完通常是一大堆結果。接下來要回答的問題不分工具都一樣：掃哪些規則、哪些目錄不掃、設定放在哪裡、怎麼讓幾十個專案用同一套。CodeQL 的做法寫得很清楚，可以拿來對照。

### 核心機制

**一、CodeQL 怎麼掃**

- 先從原始碼建出一個資料庫，裡面是程式的事實（哪個函式呼叫哪個函式、資料從哪裡流到哪裡）。
- 再對這個資料庫執行查詢。每一條查詢找一種問題；一組查詢叫查詢組合（query suite）。
- 編譯式語言要看到建置過程才建得出資料庫，所以有「建置模式」的設定（下面第三點）。

**二、三種設定方式**

- 預設設定（default setup）：在儲存庫的設定頁打開就能用，GitHub 自己決定語言與查詢。
- 進階設定（advanced setup）：在儲存庫裡放一個 GitHub Actions 的工作流程檔，自己寫每一步。這篇文章講的都是這一種。
- 外部 CI：在別的 CI 系統裡執行 CodeQL CLI，再把結果上傳回 GitHub。

**三、進階設定的工作流程長什麼樣**

- 步驟順序：`actions/checkout` 取出程式碼 → `github/codeql-action/init` 初始化 → 需要建置時做自動建置或手動建置 → `github/codeql-action/analyze` 分析並上傳。
- 用矩陣（matrix）列出每種語言與它的建置模式。建置模式有三種：`none`（不建置）、`autobuild`（自動猜建置指令）、`manual`（自己寫建置指令）。
- 文章的例子：`actions` 用 `none`，`cpp` 用 `manual`，`python` 用 `none`。

**四、選查詢組合，加外部的查詢套件**

- 內建三組：預設、`security-extended`（多一些安全性查詢，誤判可能多一些）、`security-and-quality`（再加程式品質）。
- 在 `init` 步驟用 `queries:` 指定，例如 `queries: security-extended`。
- 用 `packs:` 加別人發布的查詢套件，寫法是 `範圍/套件名`。文章舉的例子有 GitHub Security Lab 的社群套件與 Trail of Bits 的查詢。
- 文章建議：工作流程裡引用的 action 與套件要鎖定版本，用工作流程鎖定檔或釘在 commit SHA，不要跟著浮動的標籤走。

**五、把設定搬到獨立的設定檔**

- 在 `init` 步驟用 `config-file:` 指到一個檔案，例如 `.github/codeql/codeql-config.yml`。
- 設定檔可以放查詢、要排除的規則與要忽略的路徑。文章的例子（節錄）：

```yaml
name: "Advanced CodeQL config"
queries:
  - uses: security-extended
  - uses: ./.github/codeql-queries/cpp-queries
query-filters:
  - exclude:
      id:
        - cpp/openssl-heartbleed
        - cpp/cgi-xss
```

- `query-filters` 的 `exclude` 用規則的 id 把特定查詢拿掉。
- `paths-ignore` 列出不要出現在結果裡的路徑。
- 文章說同一份設定檔可以給整個組織的儲存庫共用。

**六、手動建置時，排除路徑要換一種做法**

- 文章的說法：用手動建置模式時，要在分析之後過濾結果檔（SARIF），再上傳。
- 做法：`analyze` 步驟把結果寫到資料夾（`output: sarif-results`），並設 `upload: failure-only`，先不上傳。
- 接著用 `advanced-security/filter-sarif@v1`，用樣式排除，例如 `-dist/**`、`-build/**`、`-test/**`。
- 最後用 `github/codeql-action/upload-sarif@v4` 把過濾後的檔案上傳。

**七、自己寫查詢**

- 兩種需求：找內建查詢沒有涵蓋的問題；替自己用的函式庫補模型，告訴 CodeQL 哪些函式是資料的來源（source）、哪些是危險的終點（sink）。
- 文章提到可以請 Copilot 產生查詢套件，舉的例子是 openapistack/openapi-backend-codeql。
- 建立套件的指令（文章的例子，每一行是一個指令）：

```bash
codeql pack init my-repo/repo-codeql-queries-cpp
codeql pack add codeql/cpp-all
codeql pack install
```

- 套件的內容寫在 `qlpack.yml`。只在一個儲存庫裡用的話，不需要發布套件，放在儲存庫裡直接引用就可以。
- 文章舉了兩個實際在用的專案當例子：Exiv2/exiv2 與 pypi/warehouse。

### 和我們產品線的關係

- CI/CD：直接相關。GitHub Actions 是這一項追蹤的工具之一，文章講的就是在 Actions 裡跑掃描的工作流程。「鎖定 action 的版本」這一點對所有工作流程都適用，不限掃描。
- AppScan、Palsys One：做的是同一件事（把掃描接進開發流程），但設定方式不同。AppScan 怎麼排除路徑、怎麼自訂規則、設定能不能跨專案共用，今天沒有查文件，這裡不寫對應的做法。
- Coverity：不在這一條主題線的三項產品裡，但同樣是靜態分析。Coverity 自訂檢查器的做法今天沒有查。
- 可以拿來用的是問題清單，不是答案。客戶評估任何一種靜態掃描時可以問同樣的五題：有幾組規則可以選；怎麼排除第三方與測試程式；設定檔放哪裡、誰可以改；能不能一份設定套用到全部專案；自訂規則怎麼寫、怎麼維護。
- 我們是代理商：這份內容可以用在 POC 測試項目或安裝文件裡「掃描流程設定」的章節。規則要開哪些、排除哪些，由客戶的開發與資安單位決定。

### 原文

- GitHub Blog，Adding custom CodeQL queries to Code Scanning（2026-12-18）：https://github.blog/security/adding-custom-codeql-queries-to-code-scanning/

讀了文章。CodeQL 的文件、文章裡提到的各個 action 與查詢套件的頁面都沒有打開。沒有實際執行；action 的版本號（`@v1`、`@v4`）照文章寫，沒有另外確認是不是目前最新的。AppScan、Coverity、Palsys One 的對應設定都沒有查。
