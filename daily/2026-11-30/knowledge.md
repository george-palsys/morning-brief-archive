# 新知識｜2026-11-30

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 5 則：新攻擊手法與防禦技術 1 則、架構與實務 2 則、新工具與開源專案 2 則。每一則實際讀了原文的哪些部分，寫在該則的最後。今天是星期一，沒有本週回顧與動手題。

### NFS2ROOT 的原理：用戶端把回覆快取協商成 0 位元組，NFS 伺服器照樣把整份回覆寫進去

- 類別：新攻擊手法與防禦技術
- 這是什麼：OpenSec 對 CVE-2026-99362 的技術說明。漏洞本身與修補狀態寫在今天的 [CVE 重大新聞](cve.md)，這裡只講它為什麼成立。
- 原理：NFSv4.1 的 session 會替每個 slot 保留一份回覆快取，用戶端重送同一個請求時，伺服器直接回放快取，不重做一次。快取的大小由用戶端在建立 session 時用 ca_maxresponsesize_cached 提出；提一個夠小的值，伺服器算出來的每個 slot 緩衝區（sl_data[]）長度就是 0。正常情況下回覆太大會被擋下來，但用戶端可以把 COMPOUND 請求的 tag 填到剛好讓編碼器提早結束、又不回報錯誤，伺服器就把整份回覆複製進那個長度 0 的緩衝區，寫到 kernel heap 物件的外面。OpenSec 的數字是複製 80 位元組，其中 40 位元組由用戶端決定，越界 61 位元組。文章把攻擊分成 Overflow、Leak（先讀出 3.8 KB 的 kernel 記憶體並算出 KASLR 位移）、Free、Reclaim、Trigger 幾步。這個錯誤是 OpenSec 的 AI 找漏洞系統 Antara 標出來的；文章的時間表寫 ANSSI 的 Jérémy Jean 在 2026-08-17 就把修正送進上游，Antara 是 2026-09-21 標出同一個錯誤。
- 用在哪裡：這類「長度由對方決定、兩個檢查各自以為對方會擋」的錯誤，在協商式的協定實作裡很常見，也是 AI 找漏洞工具開始能挖出來的類型。實務上的意義是盤點哪些主機在當 NFS 伺服器、2049 埠對誰開放。今天讀了全文，攻擊程式的細節文章沒有公開。
- 原文：NFS2ROOT: CVE-2026-99362（OpenSec，2026-11-20） https://opensec.in/blog/nfs2root-cve-2026-99362

### AWS 把 trusted identity propagation 擴大到 IAM federation 與 IAM Roles Anywhere：role 背後是誰，可以拿來授權與稽核

- 類別：架構與實務
- 這是什麼：AWS Security Blog 的文章。以前多個人或多條 pipeline 共用同一個 IAM role 時，CloudTrail 只看得到 role，看不出是誰。現在用 SAML、OIDC 聯合登入，或用 X.509 憑證透過 IAM Roles Anywhere 取得的工作階段，會帶著原始身分的資訊。
- 原理：取得臨時憑證時，AWS 把原始身分寫進工作階段的 context，例如 `aws:OriginIdentity/Subject` 與 `aws:TransactionContext/IdentityProvider/*`。用 IAM Roles Anywhere 時，Subject 預設取憑證 Subject 的 CN，也可以改用 URI 型的 SAN。這份 context 在工作階段內不能改，在同一個帳號或 organization 內做 role chaining、或由 AWS 服務代為呼叫（forward access sessions）時會一路帶著。IAM policy 的條件式可以用這些 key 來判斷，CloudTrail 的紀錄也會寫出來。文章的例子是從 CloudTrail 把一次 Lambda UpdateFunctionCode 追到是哪一次 GitHub Actions 的執行。
- 用在哪裡：和我們有關的是兩種情境。一是 CI/CD pipeline 用 OIDC 換 AWS 臨時憑證，稽核時可以追到是哪一條 pipeline、哪一次執行。二是用 Vault PKI 這類私有 CA 簽的憑證走 IAM Roles Anywhere，憑證的 CN 或 SAN 就成了 AWS 這一端看到的身分，所以憑證的命名規則要先訂好。今天讀了開頭、IAM Roles Anywhere 與 CloudTrail 範例的部分，沒有逐段讀完。
- 原文：Know the identity behind the role: Authorize and audit with trusted identity propagation（AWS Security Blog，2026-11-24） https://aws.amazon.com/blogs/security/know-the-identity-behind-the-role-authorize-and-audit-with-trusted-identity-propagation/

### A2UI 1.0：agent 只描述要什麼畫面，由應用程式用自己的元件畫出來

- 類別：新工具與開源專案
- 這是什麼：Google 在 Google Developers Blog 發表的開放協定 A2UI 1.0 版，用途是讓 AI agent 產生使用者介面（generative UI）。
- 原理：agent 不送 HTML 或程式碼，只送一份介面的描述；應用程式用自己事先註冊好的原生元件把它畫出來。所以畫面長什麼樣、能用哪些元件，由應用程式決定，agent 沒辦法塞進任意程式碼。1.0 新增雙向的 function call、無障礙支援與 extensions。文章列的 renderer 有 React、Angular、Lit、Flutter、SwiftUI、Jetpack Compose；agent 端的 SDK 有 Python、TypeScript、Dart；也可以放在 MCP Apps 裡用。文章提到的使用者有 Atlassian、Alation、Bloomberg、ByteDance。
- 用在哪裡：評估 agent 類產品時多一個可以問的問題：agent 回給使用者的畫面，是它自己產生的 HTML，還是只能用應用程式允許的元件。後者的攻擊面小得多，稽核也單純。今天讀了全文，規格文件本身沒有打開。
- 原文：A2UI 1.0: Build delightful, fast, reliable agentic experiences（Google Developers Blog，2026-11-11） https://developers.googleblog.com/a2ui-10-build-delightful-fast-reliable-agentic-experiences/

### pnpm 12.24.0：tarball 一律照 npm 的方式解讀，解不出一樣的結果就拒絕安裝

- 類別：新工具與開源專案
- 這是什麼：JavaScript 套件管理工具 pnpm 在 2026-11-26 發布的 12.24.0，這一版有幾項和軟體供應鏈安全有關的修改。
- 原理：套件是一個 tarball，同一個 tarball 如果被不同工具解出不同的檔案，審查的人看到的和實際裝進去的就可能不一樣。release note 舉的例子有格式不正確的 PAX header、大小不是 0 的目錄項目、重複的 PAX key，這些情況過去可能讓 pnpm 裝出和 npm 不同的檔案；新版改成每個 tarball 都照 npm 的方式讀，否則拒絕。另外，`pnpm approve <pkg>` 在沒有待核准請求時，不再順便放行 build script 與 agent skills；新增 `pnpm audit deprecations` 與 `pnpm audit engines`，查到問題時結束碼是 1，可以直接放進 pipeline 當關卡。
- 用在哪裡：和 SBOM 與軟體組成分析有關：Black Duck 這類工具是依套件名稱與版本判斷內容的，解包行為不一致時，掃到的和執行的可能不是同一份檔案。客戶的前端專案用 pnpm 的話，升到這一版是低成本的改善；兩個新的 audit 子指令可以加進 CI。今天讀了 release note 全文。
- 原文：pnpm 12.24.0（GitHub，2026-11-26） https://github.com/pnpm/pnpm/releases/tag/v12.24.0

### Cloudflare 的 Search for Agents：網站自己提供一個給 agent 查詢的端點，回的是原文段落，不是生成的答案

- 類別：架構與實務
- 這是什麼：Cloudflare 在 2026-11-25 發表的功能。網站在 Cloudflare 上打開一個開關，就會有一個固定網址 `/.well-known/search?q={query}` 讓 AI agent 查這個網站的內容。
- 原理：打開之後，Cloudflare 替這個 zone 建立一個 AI Search instance，自己爬這個網站並建索引。agent 查詢時拿到的是 Markdown 格式的原文段落（檢索結果），不是模型生成的答案。網站用 `<meta name="agent:instructions">`、`agent:endpoint`、`agent:method`、`agent:documentation` 這幾個 meta 標籤告訴 agent 有這個端點；搭配 Markdown for Agents 時，也可以寫在 YAML front matter 裡。這個端點一樣受 bot management、AI Crawl Control 與 WAF 管控。文章寫所有方案都能用，包含 Free，各有用量限制。
- 用在哪裡：這是「網站怎麼面對 agent 流量」的一種做法：與其讓 agent 整站亂爬，不如給它一個受管控的查詢入口。對文件站、產品知識庫是可以參考的設計；自己做類似功能時，「只回檢索到的原文、不回生成內容」這一點值得照做，因為出處可以核對。今天讀了全文。
- 原文：Search for Agents（Cloudflare Blog，2026-11-25） https://blog.cloudflare.com/search-for-agents/
