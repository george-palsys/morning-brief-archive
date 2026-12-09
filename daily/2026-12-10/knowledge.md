# 新知識｜2026-12-10

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 6 則：新標準與規範 2 則、架構與實務 1 則、新攻擊手法與防禦技術 1 則、原廠新功能 1 則、新工具與開源專案 1 則。每一則實際讀了原文的哪些部分，寫在該則的最後。今天是星期四，沒有本週回顧與動手題。

### 【與我們的產品線相關】Chrome 與 Edge 從 2027-03-15 起不再信任用 ECDSA P-256 金鑰的 CA 憑證

- 類別：新標準與規範
- 這是什麼：iThome 2026-12-07 的報導。Google 與微軟宣布，從 2027 年 3 月 15 日起，Chrome 與 Edge 不再信任使用 ECDSA P-256（secp256r1）金鑰的 CA 憑證。
- 原理：
  - 被擋的是憑證鏈裡的 CA 憑證（根憑證與中繼憑證）用 P-256 金鑰的情況。到期日之後，網站的 TLS 憑證鏈裡只要還有這種 CA 憑證，Chrome 使用者會看到整頁的安全警告。
  - Google 的建議：網站管理員檢查憑證鏈，請 CA 在 2027-03-15 之前換發；CA 憑證最好符合 CNSA 1.0。
  - Google 另外強烈建議逐步淘汰伺服器自己的 P-256 金鑰，並啟用混合式的後量子金鑰交換 X25519MLKEM768，防「先存下來、以後再解」。
  - 要完全換到後量子，還需要 Merkle Tree Certificates（MTC）來做後量子的身分驗證；Chrome 預計 2027 年初支援，互通性測試進行中。
  - 微軟：Edge 同一天生效，用 Microsoft WebView2 的應用程式也一樣。
  - Mozilla 還沒有公布日期，建議啟用 X25519MLKEM768，做不到就用 P-384 做金鑰交換。Apple 也沒有公布停用日期。
- 用在哪裡：和 Vault PKI 與憑證管理直接相關。
  - 用 Vault PKI 建內部 CA 的客戶，請查根 CA 與中繼 CA 的金鑰型別。建立時選 `key_type=ec`、`key_bits=256` 的就是 P-256。
  - 報導講的是網站的 TLS 憑證鏈，沒有寫企業自己匯入瀏覽器的私有根憑證算不算在內。這一點我無法確認，要看 Google 與微軟的原始公告；在確認之前，新建的 CA 建議直接用 P-384 或 RSA 3072 以上，避開這個問題。
  - 換 CA 金鑰等於重建整條鏈，離到期日只剩三個多月，金融業的憑證盤點可以把「CA 金鑰型別」加進欄位。這也是 GCM 與 QSE 盤點密碼資產時可以直接帶出來的題目。
- 原文：Chrome、Edge 不再信任 P-256 CA 金鑰的報導（iThome，2026-12-07） https://www.ithome.com.tw/news/181054 。報導全文讀完；Google 與微軟的原始公告沒有打開。

### ENISA 成為 CVE 計畫第三個頂層根機構，與 CISA、MITRE 並列

- 類別：新標準與規範
- 這是什麼：iThome 2026-12-09 的報導。CVE 計畫在 12 月 3 日公告，歐盟網路安全局（ENISA）成為第三個、也是美國以外第一個頂層根機構（TL-Root），同時取得「最後受理的 CVE 編號核發機構」（CNA-LR）資格。
- 原理：
  - CVE 編號不是由單一機構發的。廠商與研究單位擔任 CNA（核發機構），各自替權責範圍內的漏洞發編號；CNA 上面有根機構（Root），最上層是頂層根機構，負責招募、訓練與監督底下的組織。
  - ENISA 2024 年成為 CNA，2025 年 11 月成為根機構，這次升到最上層。目前已有超過 30 個 CNA 隸屬於 ENISA；符合資格的歐洲 CNA 可以分階段移到 ENISA 之下。
  - CNA-LR 的意思是：別的 CNA 都不管的漏洞，由它來發編號。ENISA 可以替自己或歐盟 CSIRT 網路成員接到通報、又不在其他 CNA 範圍內的漏洞發 CVE。
  - 背景：2025 年 4 月 CVE 計畫一度面臨資金中斷，同年 5 月歐洲漏洞資料庫（EUVD）上線。ENISA 也提到，AI 加速了漏洞挖掘，漏洞資訊的品質與時效更重要。
- 用在哪裡：和我們的產品線沒有直接關係，是背景知識。CVE 編號與 CVSS 分數是我們每天寫晨報、客戶做弱點管理的共同語言；以後看到由 ENISA 體系發的 CVE，或客戶問 EUVD 與 CVE 的關係，知道它們是同一套編號、不同的管理分支即可。Black Duck 這類掃描工具吃的漏洞資料來源短期內不會因此改變，報導沒有提到任何格式變動。
- 原文：ENISA 成為 CVE 頂層根機構的報導（iThome，2026-12-09） https://www.ithome.com.tw/news/181132 。報導全文讀完；CVE 計畫與 ENISA 的公告沒有打開。

### 【與我們的產品線相關】Red Hat：後量子密碼怎麼開始做，重點是「密碼敏捷性」與三個步驟

- 類別：架構與實務
- 這是什麼：Red Hat 部落格 2026-12-09 的文章「Crypto-agility: practical steps for deploying post-quantum cryptography」，作者是 RHEL 的產品經理。文章先澄清最近的新聞，再給做法。
- 原理：
  - 先講現況：文章的說法是密碼學沒有被破解，但從「可能被破」到「真的被破」的時間變短了。文章提到 Anthropic 在 11 月 30 日的報告指出格（lattice）類演算法可能的弱點，但要真的量子電腦才用得上；沒有任何傳統電腦的攻擊破解 ML-KEM 與 ML-DSA，SLH-DSA 這一類則完全沒有進展。
  - 三類演算法的風險不同：非對稱式（TLS、憑證用的那一類）風險最高；對稱式與雜湊（SHA-2、SHA-3）在長度夠大時大致安全。
  - 密碼敏捷性（crypto-agility）：演算法不要寫死在程式裡，要能用設定切換，憑證與演算法的更換要能更頻繁地做。RHEL 用 crypto-policies 來做這件事，另有 FUTURE 這個政策可以預先試之後的演算法。
  - 兩種要防的攻擊：Harvest Now, Decrypt Later（先存後解）與 Trust Now, Forge Later（現在信任、以後偽造簽章）。文章說 RHEL 10 與 RHEL 9.7 已經有對應的保護；RHEL 9.8 與 RHEL 10 可以保護 TLS、SSH 與 IPsec。
  - 三個步驟：一、盤點所有系統、應用程式與資料，記下資料的年限與敏感度來排優先順序；二、採購時向廠商要密碼物料清單（CBOM），要對方拿出文件，不接受「已支援量子安全」這種籠統說法；三、2030 年前完成遷移，難搬的舊系統先用網路分段或隔離網路保護。
- 用在哪裡：這三個步驟正好對上我們的產品。
  - 第一步的盤點是 QSE 做的事（掃程式碼與環境找出用了哪些演算法），盤點結果的集中管理是 GCM。
  - 第二步的 CBOM，可以變成客戶採購規格裡的一條，也是我們向客戶說明 QSE 產出物的切入點。
  - 金融業客戶問「現在要做什麼」時，這篇的說法比較平實：先盤點、先保護傳輸（TLS、SSH），不是馬上全面換演算法。
  - 文章是 Red Hat 的觀點，談的是 RHEL；WebSphere Liberty、JBoss EAP 的 Java 層各自要看 JDK 的支援，文章沒有涵蓋。
- 原文：Crypto-agility: practical steps for deploying post-quantum cryptography（Red Hat Blog，2026-12-09） https://www.redhat.com/en/blog/crypto-agility-practical-steps-deploying-post-quantum-cryptography 。文章內文讀完；文中的演算法對照表是圖片，沒有讀到。

### gVisor 四個漏洞可以串起來逃出沙箱，在預設設定下讀寫主機的磁碟

- 類別：新攻擊手法與防禦技術
- 這是什麼：The Hacker News 2026-12-09 的報導。Xint 的研究人員把 gVisor 的四個漏洞串成一條攻擊鏈，從沙箱裡跑到主機上。
- 原理：
  - gVisor 是什麼：Google 開源的容器沙箱。一般容器直接共用主機的 kernel；gVisor 在中間加一層自己用 Go 寫的 kernel（Sentry）接住系統呼叫，讓容器碰不到真正的 kernel。常用在要跑不可信程式的平台。
  - 四個漏洞裡，三個在 systrap（gVisor 攔截系統呼叫的機制），一個在 DirectFS（讓沙箱直接存取檔案的功能）。
  - 攻擊方式：讓受害平台跑一個惡意的容器映像，就能以 root 身分讀寫主機的磁碟。預設設定就受影響。
  - 受影響的版本：release-20261019.0 到 release-20261109.0。第一個修正在 release-20261116.0（DirectFS 那一個），建議用 release-20261130.0 或更新的版本。
  - 更新時 runsc、containerd shim 與 sidecar 的執行檔要一起換。
  - 目前沒有 CVE 編號，也沒有攻擊的報告。研究人員另外回報了 DirectFS 修補的一個繞過方法，還在審查中。
- 用在哪裡：和我們的產品線沒有直接關係，OpenShift 與 RKE2 預設都不用 gVisor。值得知道的原因有兩個：一、客戶評估「跑不可信的程式（例如 AI 代理產生的程式碼）要用什麼隔離」時，gVisor 常被拿來和 Kata Containers（OpenShift sandboxed containers 用的技術）比較，這次說明沙箱本身也會有洞，要跟著更新；二、有客戶在公有雲上用到以 gVisor 為基礎的沙箱服務時，是雲端業者要修，報導沒有逐一列出哪些服務受影響。
- 原文：Researchers Chain Four gVisor Flaws 的報導（The Hacker News，2026-12-09） https://thehackernews.com/2026/12/researchers-chain-four-gvisor-flaws-to.html 。報導全文讀完；Xint 的原始文章與 gVisor 的 release notes 沒有打開。

### Red Hat AI 3.6 的 AI gateway：一個入口管多家模型供應商的流量，多數功能還是 Technology Preview

- 類別：原廠新功能
- 這是什麼：Red Hat 部落格 2026-12-09 的文章「AI gateway in 3.6」，介紹 Red Hat AI 3.6 裡 AI gateway 的方向與這一版的內容。
- 原理：
  - 要解決的問題：應用程式通常同時用好幾家模型，有的走 OpenAI 相容的 API，有的走 Anthropic 的 Messages API，有的走 Amazon Bedrock 或 Google Vertex AI。AI gateway 讓開發人員面對一致的 API，格式轉換與供應商整合由 gateway 處理。
  - 這一版以 Technology Preview 提供：OpenAI Responses API 與代理式工作流程的支援、Anthropic Messages API、跨供應商的請求與回應轉換（含串流、模型別名）。
  - 管控面：供應商憑證由 gateway 注入與管理，並防止用戶端自己帶的憑證外流；整合 NeMo Guardrails 做安全、越獄、個資與內容管控；以 token 數計算的流量限制，建立在既有的 Kuadrant 與 Red Hat Connectivity Link 上；依請求內容決定送到哪個模型或供應商。
  - 架構上是分階段的：和 Model-as-a-Service（MaaS）整合的那條路仍保留 Envoy，部分 AI 功能改由 Praxis 處理。獨立的 Praxis Responses API（Technology Preview）不含 MaaS 的驗證、授權與 token 管控。完整的 Praxis 原生 AI gateway 預計在之後的版本才正式提供。
- 用在哪裡：Red Hat AI 不在我們的 26 項產品裡，所以不標成相關；但它跑在 OpenShift 上，客戶談「內部 AI 平台」時會一起問。可以帶走的兩點：一、多數功能是 Technology Preview，不能放進正式環境的規劃；二、「模型供應商的金鑰集中在 gateway、不發給每個應用程式」這個做法，和我們用 Vault 管金鑰的思路一致，客戶自己兜架構時可以參考。3scale 是傳統 API 管理，和這個 AI gateway 是兩條不同的產品線，文章沒有提到 3scale。
- 原文：AI gateway in 3.6: laying the foundation for AI-native gateway capabilities（Red Hat Blog，2026-12-09） https://www.redhat.com/en/blog/ai-gateway-36-laying-foundation-ai-native-gateway-capabilities 。讀了文章的前三分之二（到企業管控那一節）；後面的段落沒有讀。

### GitHub 的 `gh secure`：一行指令替公開的 repository 打開五項基本安全設定

- 類別：新工具與開源專案
- 這是什麼：GitHub Blog 2026-12-08 的文章。`gh secure` 是 GitHub Security Lab 做的免費 GitHub CLI 擴充功能，檢查 repository 開了哪些安全設定，並幫忙把缺的補上。
- 原理：
  - 需要對公開 repository 有管理員權限。安裝指令是 `gh extension install GitHubSecurityLab/gh-secure`，執行 `gh secure --yes`；加 `--dry-run` 只預覽、不套用。
  - 它只改 repository 的設定，不改原始碼。
  - 五項設定：branch protection（要有審查過的 pull request 才能進主線）、private vulnerability reporting（讓回報者有私下的管道）、secret scanning 與 push protection（推送時擋下金鑰）、Dependabot 的警示與安全更新、CodeQL 的 code scanning。
  - repository 已經有啟用中的 ruleset 時，它在開啟舊式的 branch protection 之前會先警告並詢問。
  - 文章舉的例子：2021 年有人用「Fix typo」的提交訊息把後門推進 PHP 的原始碼；2014 年 Uber 因為工程師把存取金鑰貼在 GitHub 上而外洩資料。
- 用在哪裡：和我們的產品線沒有直接關係。對我們自己有用：團隊在 GitHub 上的公開 repository（例如晨報的 repo）可以先用 `--dry-run` 看缺了哪些設定，再決定要不要套用；套用會改 repository 設定，屬於要先講好的動作。文章寫的是公開 repository，私有 repository 的支援情況我讀到的部分沒有說清楚。
- 原文：Secure your repository in two minutes with gh secure（GitHub Blog，2026-12-08） https://blog.github.com/security/secure-your-repository-in-two-minutes-gh-secure/ 。讀了文章前半（到 secret scanning 那一節）；Dependabot、CodeQL 與常見問題三節沒有讀。
