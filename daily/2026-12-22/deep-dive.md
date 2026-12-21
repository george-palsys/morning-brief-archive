# 深入主題｜2026-12-22

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

## 2／9 軟體供應鏈與應用安全：SLSA 的 build provenance：怎麼證明一個產出物是誰、用什麼、在哪裡建出來的

今天是第二篇深入主題，接著昨天的主題線 1，輪到主題線 2。題目配合今天新知識的第三則。

### 為什麼現在看

- 今天新知識第三則：攻擊者開一個不會被合併的 Pull Request，就讓 Gemini CLI 等專案的自動建置跑了他的程式。這類事件之後，使用者會問同一個問題：我下載的這個檔案，真的是官方的流水線、用官方的原始碼建出來的嗎？
- SBOM 回答的是「這個軟體裡面有什麼元件」。它不回答「這個檔案是怎麼建出來的」。後面這一題的答案叫 provenance（出處證明），規格由 SLSA 定義。
- SLSA 的全名是 Supply-chain Levels for Software Artifacts。規格網站目前標示 Version 1.2 是現行版本；今天讀的等級頁與 provenance 頁是 v1.1 的頁面，另外讀了 v1.2 的總覽。

### 核心機制

1. 等級。SLSA 把要求分成幾條 track（軌道），每條 track 各有等級。Build Track 管的是「建置過程」，分四級：
   - Build L0：沒有任何保證。
   - Build L1：有 provenance。內容可能不完整，也可能沒有簽章。用途是讓人知道怎麼建的，擋不住偽造。
   - Build L2：provenance 由代管的建置平台產生並簽章，不是開發者自己寫的。可以防止建好之後被竄改。
   - Build L3：建置平台經過強化。兩個重點：不同的建置執行之間不能互相影響；簽章用的密鑰，使用者自己定義的建置步驟碰不到。可以防止建置過程中被竄改。
2. provenance 是什麼。它是一份 in-toto 格式的聲明（Statement），外層固定三個欄位：
   - `_type`：`https://in-toto.io/Statement/v1`。
   - `subject`：這份聲明講的是哪些產出物，用摘要（例如 sha256）指認。
   - `predicateType`：`https://slsa.dev/provenance/v1`。
3. predicate 裡分兩塊：
   - `buildDefinition`：建置的定義。有 `buildType`（哪一種建置，例如 GitHub Actions workflow）、`externalParameters`（外部給的參數，例如哪一個 repo、哪一個 workflow）、`internalParameters`（平台自己設的參數）、`resolvedDependencies`（建置時實際取用的東西，例如原始碼的 commit 摘要）。
   - `runDetails`：這一次執行的細節。有 `builder`（`id` 指出是哪一個建置平台）、`metadata`（`invocationId`、`startedOn`、`finishedOn`）、`byproducts`。
4. 最重要的一欄是 `externalParameters`。規格寫明它是不受信任的，下游驗證時必須（MUST）檢查。意思是：簽章只證明「平台確實用這些參數建了這個東西」，不證明這些參數是對的。repo 是不是官方的、workflow 是不是預期的那一個，要驗證的人自己比對。
5. L1 必填的欄位：`buildDefinition`、`runDetails`、`buildType`、`externalParameters`。
6. GitHub 的做法（artifact attestations）：
   - 簽章用 Sigstore。公開的 repo 用 Sigstore 的公開實例，簽章紀錄寫進公開的透明日誌；私有的 repo 用 GitHub 自己的 Sigstore 實例，不寫進公開的透明日誌。
   - 單獨使用 artifact attestations，達到的是 SLSA v1.0 的 Build Level 2。
   - 搭配 reusable workflow（把建置步驟放在另一個受控的 workflow 裡，呼叫的人改不到）才到 Build Level 3。
   - 驗證用 `gh attestation verify`。
   - GitHub 的文件寫明兩件事：只產生不驗證，沒有任何好處；attestation 不保證產出物是安全的。

一份 provenance 大致長這樣（依規格的欄位名稱整理的示意，不是原文照抄，值是範例）：

```json
{
  "_type": "https://in-toto.io/Statement/v1",
  "subject": [{"name": "app.tar.gz", "digest": {"sha256": "<產出物的摘要>"}}],
  "predicateType": "https://slsa.dev/provenance/v1",
  "predicate": {
    "buildDefinition": {
      "buildType": "https://slsa-framework.github.io/github-actions-buildtypes/workflow/v1",
      "externalParameters": {"workflow": {"repository": "<repo 網址>", "path": "<workflow 檔案>"}},
      "resolvedDependencies": [{"uri": "<原始碼位置>", "digest": {"gitCommit": "<commit 摘要>"}}]
    },
    "runDetails": {
      "builder": {"id": "<建置平台的識別>"},
      "metadata": {"invocationId": "<這一次執行的識別>"}
    }
  }
}
```

驗證一個產出物的順序：

```text
算出檔案的 sha256 → 找到 subject 摘要相同的 provenance
        → 驗簽章：是不是預期的建置平台簽的（builder.id）
        → 比對 externalParameters：repo、workflow 是不是預期的
        → 比對 resolvedDependencies：原始碼的 commit 是不是預期的
        → 都對，才接受這個檔案
```

GitHub 的驗證指令（取自 GitHub 文件的指令名稱；參數依實際的檔案與 repo 填，今天沒有實際執行）：

```text
gh attestation verify <檔案路徑> --repo <擁有者>/<repo 名稱>
```

對照今天的事件：Gemini CLI 被跑起來的是「由 workflow_run 觸發、取 fork 程式碼」的工作。如果那個工作會產出發行檔，provenance 的 `resolvedDependencies` 會記下它用的是 fork 的 commit，驗證的人比對後就會拒絕。provenance 擋不住機密在建置時被讀走，那要靠不讓不受信任的程式碰到機密；它擋的是「被動過手腳的產出物混進正式發行」。這一段是我依規格欄位做的推論，報導沒有這樣寫。

### 和我們產品線的關係

- Black Duck SCA：負責 SBOM，回答「裡面有什麼」。provenance 回答「怎麼建出來的」。客戶問供應鏈安全時，兩個是互補的，不能互相取代。Black Duck 能不能匯入或驗證 SLSA provenance，今天沒有查。
- CI/CD（GitHub Actions）：artifact attestations 是現成的做法，單獨使用是 Build Level 2，搭配 reusable workflow 才到 Build Level 3。
- CI/CD（Tekton、OpenShift Pipelines）：Tekton 有一個叫 Tekton Chains 的元件負責產生並簽署 provenance。它目前對應 SLSA 的哪一級、OpenShift Pipelines 哪一版內含，今天沒有查原廠文件，不能對客戶講細節。
- Vault：L3 的要求之一是「簽章用的密鑰，使用者定義的建置步驟碰不到」。把簽章金鑰放在 Vault、不放進流水線的變數，方向相同；但光是把金鑰放 Vault 不等於達到 L3，這是我的說明，不是原廠的說法。
- 對客戶的一句話：SBOM 是成分表，provenance 是生產履歷；簽了要有人驗，沒有驗證等於沒做。

### 原文

- SLSA v1.1：Security levels（頁面沒有日期；頁面上方標示 Version 1.2 是現行版本）：https://slsa.dev/spec/v1.1/levels
- SLSA v1.1：Provenance（頁面沒有日期）：https://slsa.dev/spec/v1.1/provenance
- SLSA v1.2 規格總覽（頁面沒有日期）：https://slsa.dev/spec/v1.2/
- GitHub Docs：Artifact attestations（頁面沒有日期）：https://docs.github.com/en/actions/concepts/security/artifact-attestations
- The Hacker News：Attackers Run Malicious Code in Gemini CLI and Other Builds via Unmerged Pull Requests（2026-12-21，讀了前半）：https://thehackernews.com/2026/12/attackers-run-malicious-code-in-gemini.html

讀了 SLSA v1.1 的等級頁與 provenance 頁、v1.2 的總覽頁，以及 GitHub 的 artifact attestations 說明頁。v1.2 和 v1.1 在 Build Track 上差在哪裡沒有逐條比對；v1.2 的 Source Track 沒有讀細節。今天沒有實際產生或驗證任何 attestation。
