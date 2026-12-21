# 新知識｜2026-12-22

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 3 則：一則原廠新功能（GitLab 的後量子 SSH 金鑰）、一則標準進度（W3C 的後量子作法）、一則攻擊手法（不合併的 Pull Request 也能觸發建置）。

### GitLab 支援後量子 SSH 金鑰：新的金鑰類型 ssh-mldsa44-ed25519，要 OpenSSH 10.6 以上與 GitLab 19.7

- 類別：原廠新功能
- 這是什麼：iThome 2026-12-21 的報導。GitLab.com 開始支援後量子的 SSH 金鑰，新的金鑰類型是 ssh-mldsa44-ed25519，把後量子簽章 ML-DSA-44 與傳統的 Ed25519 合在一起（混合簽章）。可以用在推送與拉取時的身分驗證，也可以用來簽署 Git commit。
- 原理：
  - SSH 連線有三個環節會用到公開金鑰密碼：金鑰交換、主機驗證、使用者驗證。GitLab 先前已經有混合式金鑰交換（ML-KEM-768 加 X25519）；這次補上簽章，三個環節都可以用後量子演算法。
  - 混合的意思：兩種演算法同時用，要兩個都被破解才算破解。這是過渡期的常見做法，因為後量子演算法比較新。
  - 用戶端：要 OpenSSH 10.6 以上才能產生這種金鑰。GitLab 不接受 OpenSSH 10.5 的實驗性格式。
  - OpenSSH 預設仍然選傳統金鑰，所以要自己產生新類型的金鑰並登記到 GitLab，不會自動換。
  - 版本：12月17日發布的 GitLab 19.7 把這個功能納入所有方案（含免費版），GitLab.com、Self-Managed、Dedicated 都有。自架的伺服器端要 19.7 以上的 gitlab-sshd，或 OpenSSH 10.6 以上。
  - FIPS 模式目前還不支援。
- 用在哪裡：和我們的 CI/CD 與量子安全兩條產品線都有關。
  - 客戶談 PQC 遷移時，多半先想到 TLS 與憑證；SSH 與 Git 的簽章也是要盤點的地方。這一則可以當例子：程式碼平台已經開始提供後量子的選項。
  - 金融業客戶常要求 FIPS 模式，報導寫明 FIPS 模式還不支援，這一點要先講。
  - 和我們紀錄的出入：CI/CD 產品頁上 GitLab 的最新一筆仍是 19.6.4（GitLab Releases 頁，今天讀到的）。報導說 19.7 在 12月17日發布，我們的來源頁今天沒有看到 19.7，所以產品頁不改；原因沒有查清楚。
  - 只讀了 iThome 的報導，GitLab 的公告原文與 OpenSSH 10.6 的發行說明沒有打開；沒有實際產生或使用這種金鑰。
- 來源：https://www.ithome.com.tw/news/181534 （2026-12-21）。讀了報導全文；GitLab 的公告原文與 OpenSSH 的發行說明沒有打開。

### W3C 公布後量子密碼的因應作法：先盤點各規格用到的演算法；Web Crypto 準備納入 ML-KEM 與 ML-DSA

- 類別：新標準與規範
- 這是什麼：iThome 2026-12-21 的報導。W3C（制定網頁標準的組織）在 12月17日公布因應量子運算的作法，兩個重點是密碼學敏捷性（演算法可以替換，不寫死）與往後量子密碼（PQC）轉型。
- 原理：
  - 第一步是盤點：W3C 要建立各項規格用到哪些密碼演算法、彼此有什麼相依的清冊。
  - Web Crypto（瀏覽器裡給 JavaScript 用的密碼學 API）：WebAppSec 工作小組在公告前一星期，針對 Web Crypto Level 2 納入 PQC 展開共識徵詢。
  - 要納入的演算法：ML-KEM（FIPS 203，金鑰封裝）與 ML-DSA（FIPS 204，簽章）。新增 4 項金鑰封裝與解封裝的 API 方法，以及 3 種金鑰格式。
  - 實作現況（報導寫的）：Chrome、Firefox 已經實作 ML-KEM；Node.js、Cloudflare Workers、Deno、Bun 已經實作 ML-KEM 與 ML-DSA。
  - Google 指出 10 月的 Chrome 155 已經預設啟用 Web Crypto 的 ML-KEM（768、1024）與 ML-DSA。
  - 報導另外提到 Verifiable Credentials 工作小組要求加速審查；這一段之後的內容沒有讀完。
- 用在哪裡：對客戶說明 PQC 遷移時可以引用的標準進度。
  - W3C 的順序和我們對客戶講的一樣：先盤點，再換演算法。盤點是 QSE 與 GCM（IBM 的公告今天寫明改名 QSCM）的位置。
  - 網頁前端用 Web Crypto 做加密或簽章的系統（例如網銀的前端加密），之後瀏覽器會直接提供 ML-KEM 與 ML-DSA，不必自己帶函式庫。但這還在共識徵詢，不是定案的標準。
  - 客戶問「瀏覽器支援了沒」：報導寫 Chrome 155 已預設啟用；其他瀏覽器的版本報導沒有寫清楚，不能推論。
  - 只讀了 iThome 報導的前大半，W3C 的公告原文沒有打開。
- 來源：https://www.ithome.com.tw/news/181536 （2026-12-21）。讀了報導的前大半（到 Verifiable Credentials 工作小組那一段）；W3C 的公告原文沒有打開。

### 沒有合併的 Pull Request 也能執行惡意程式：攻擊者只改一行建置指令，就在 Gemini CLI 等專案的 CI 與預覽建置裡跑自己的程式

- 類別：新攻擊手法與防禦技術
- 這是什麼：The Hacker News 2026-12-21 的報導。一個帳號在週五到週六晚間（UTC）對 11 個開源專案開了 20 個 Pull Request（PR），大多在一分鐘內自己關掉。每個 PR 只改一行建置或安裝指令。PR 沒有被合併，但 11 個專案裡有 9 個的自動化流程已經把那一行跑起來了。
- 原理：
  - 為什麼不合併也會執行：很多專案設定成「有人開 PR 就自動建置」，用來跑測試或產生預覽網站。建置時跑的是 PR 裡的程式，包括攻擊者改過的那一行。
  - 三條路，報導逐一列出：一是 GitHub Actions 裡用 workflow_run 觸發、又去抓 fork 程式碼的工作；二是 Vercel、Netlify 這類預覽平台的建置指令；三是套件的安裝腳本。
  - 這幾條路都不需要 pull_request_target。GitHub 從 12月2日起在公開的 repo 預設擋掉 pull_request_target 的危險用法，但擋不到上面三條。
  - Gemini CLI 的情況：兩個 workflow 串在一起。第一個沒有機密；第二個「Testing: E2E (Chained)」由 workflow_run 觸發，取出 fork 的程式碼來跑，執行時帶著 GEMINI_API_KEY。攻擊者的程式把東西加密後放進一個 812 位元組的公開 artifact。
  - Genesis 的情況：攻擊者放了一個自訂的 Python build backend，在 pip install 時執行；加密的 artifact 有 11.7 MB。
  - 預覽建置被跑起來的專案（報導列的）：Supabase、Excalidraw、tRPC、Material UI、Chakra UI、nodejs.org、Strapi 的文件。nodejs.org 的維護者表示沒有機密外洩。
  - 第二波：另一個帳號在三小時內對 11 個專案開了 14 個 PR。svelte.dev 被 Vercel 的 fork 保護擋下；Netlify 替 Mermaid 建了預覽，但建置環境裡沒有敏感的變數。
  - 報導寫明：目前沒有確認任何機密真的被偷走。
- 用在哪裡：這是 CI/CD 的設定問題，不是某個產品的漏洞，客戶自己的流水線也可能有同樣的設定。
  - 檢查的問題只有一個：外部的人開 PR 時，我們的流水線會不會在「拿得到機密的環境」裡跑他的程式。GitLab 的 fork merge request、Jenkins 的 PR 建置、Tekton 的 trigger 都是同一個問題，只是設定的名稱不同；各工具該改哪一個設定，今天沒有逐一查原廠文件。
  - 內部專案風險比較低（開 PR 的是同事），但有對外開放 repo 的客戶要看。
  - 機密放在 Vault、建置時才短期取用，可以把外洩的後果縮小；但只要建置工作本身拿得到，攻擊者的程式一樣拿得到。重點仍是不要讓不受信任的程式和機密在同一個工作裡。
  - 今天的深入主題接著講這件事的另一面：怎麼證明一個產出物是哪一條流水線、用哪一份原始碼建出來的（SLSA provenance）。
  - 只讀了報導的前半（約一半），SafeDep、StepSecurity、OX Security 的原始分析沒有打開。
- 來源：https://thehackernews.com/2026/12/attackers-run-malicious-code-in-gemini.html （2026-12-21）。讀了報導的前半；SafeDep、StepSecurity、OX Security 的原始分析沒有打開。
