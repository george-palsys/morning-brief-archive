# 新知識｜2026-12-05

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 5 則：新標準與規範 1 則、新工具與開源專案 1 則、原廠新功能 1 則、新攻擊手法與防禦技術 1 則、架構與實務 1 則。每一則實際讀了原文的哪些部分，寫在該則的最後。今天是星期六，沒有本週回顧與動手題。

### RFC 10088：proxy 的設定改用一份放在固定網址的 JSON 來公布，用來取代 PAC 檔與 WPAD

- 類別：新標準與規範
- 這是什麼：IETF 在 2026 年 12 月發布的 Standards Track 文件「Communicating Proxy Configurations in Provisioning Domains」，作者來自 Apple、Microsoft 與 Zscaler。它定義用戶端怎麼向一台已知的 proxy 問出三件事：這台 proxy 的相關設定、還有哪些相關的 proxy 可以用（各自支援什麼協定）、哪些目的地才會經過這台 proxy。
- 原理：
  - 背景：過去企業常用 PAC 檔（一段 JavaScript，輸入網址、輸出要用哪台 proxy）與 WPAD（用 DHCPv4 option 252 把 PAC 檔的位置發給用戶端）。RFC 寫這兩種做法都不是標準，只能用主機名稱與連接埠描述 proxy，而且要執行 JavaScript，各家實作不一致，也容易有安全漏洞。
  - 新做法借用既有的 Provisioning Domain（PvD，一組一致的網路設定資訊）。用戶端對 proxy 的主機送一個 HTTP GET，路徑是 `/.well-known/pvd`，媒體類型是 `application/pvd+json`，而且規定一定要用 `https`，連接埠是 443。也可以直接在用戶端設定一個 HTTPS 的網址去抓。
  - 抓回來的 JSON 可以列出其他的 proxy URI，所以用戶端原本只被設定一台不加密的 HTTP proxy，也能從這裡知道同一台 proxy 有 HTTPS 的入口，自己升級成較安全的連線。RFC 也涵蓋 UDP proxy（CONNECT-UDP）與 IP proxy（CONNECT-IP）這類用 URI template 表示的 proxy。
  - 新增一個叫 `proxy-match` 的欄位，值是一串「目的地規則」：每條規則一定要有 `proxies`（哪幾台 proxy 可以處理符合的流量；空陣列代表這份設定裡沒有任何 proxy 可以處理，也就是不走 proxy），再加上描述目的地的條件。這就是 PAC 檔裡「哪些網域走 proxy、哪些直連」的宣告式版本，不需要執行程式。
  - 快取：用戶端可以快取，但超過 `expires` 的時間，或從 Router Advertisement 收到新的序號，就要丟掉；重新抓的時候要加隨機的延後，避免所有用戶端同時來問。
- 用在哪裡：對我們的產品線沒有馬上要做的事，它是用戶端與 proxy 廠商要先實作的標準。會碰到的場合有兩個：一是金融業與公部門客戶的對外連線幾乎都要過 proxy，OpenShift、Rancher、Black Duck、Coverity 這些產品在裝機時都要填 proxy 與 no_proxy，這份標準是未來「不用每一台都手動填」的方向，但目前這些產品都還是手動設定；二是客戶內網如果還在用 WPAD，可以把這份 RFC 當成「業界已經有標準的替代做法」的依據。哪些作業系統與 proxy 產品已經支援，RFC 沒有寫，今天也沒有查。
- 原文：RFC 10088, Communicating Proxy Configurations in Provisioning Domains（IETF，2026-12） https://www.rfc-editor.org/info/rfc10088/ 。讀了摘要、第 1 節（Introduction 與 Background）、第 2 節前半與第 4 節開頭；第 3 節、JSON 範例與安全考量沒有讀。RFC 本文的日期只寫「December 2026」，12-02 是 RFC Editor 的更新清單上的日期。

### GitHub 開放 SHA-256 的 Git repository（public preview）：新建 repository 時可以選雜湊演算法，建立後不能改

- 類別：新工具與開源專案
- 這是什麼：GitHub 在 2026-12-03 的 changelog 宣布，github.com 與有資料落地（data residency）的 GitHub Enterprise Cloud 開始支援使用 SHA-256 的 Git repository，目前是 public preview。
- 原理：
  - Git 一直用 SHA-1 幫每個物件（commit、檔案內容、目錄）算出識別碼。changelog 寫，密碼學的進展與 SHAttered 這類攻擊已經暴露出 SHA-1 的弱點，所以 Git 加入了 SHA-256 的 repository 格式：從 Git 2.30（2020 年 12 月）起就能用，到 Git 3.0 會變成新 repository 的預設值。
  - 在 GitHub 上，新建 repository 時可以在網頁或用 API 選 SHA-1 或 SHA-256。clone 的時候 Git 會自動跟著 GitHub 上那個 repository 的演算法，不用事先確認。
  - 兩個限制：repository 建立之後不能更改雜湊演算法；既有的 repository 繼續用 SHA-1。
  - 相容性：SHA-256 repository 的物件識別碼是 64 個十六進位字元，SHA-1 是 40 個。GitHub 列的準備事項是：用 Git 2.30 或更新的版本，並確認其他 Git 實作（例如 libgit2）支援；所有會從 API 回應、webhook 讀物件識別碼的工具，要能同時處理 40 與 64 個字元；可以用 REST API 查一個 repository 用的是哪一種。
- 用在哪裡：和 CI/CD 產品線直接相關，Black Duck SCA 與 Coverity 也會碰到，因為這些工具都會讀 commit 的識別碼。客戶如果要開始用，先盤點哪些地方把 commit 識別碼當成固定 40 個字元：pipeline 腳本裡的字串比對與截短、資料庫欄位長度、Jenkins、Tekton、Argo CD、Flux 這些工具與外掛、掃描工具回寫 commit 狀態的整合。GitHub Enterprise Server 有沒有支援，這則 changelog 沒有寫，客戶如果是自己架 GHES 的，今天不能說可以用。目前也只是 preview，而且選了就不能改，建議先開一個測試用的 repository 跑完整條 pipeline 再決定。
- 原文：SHA-256 Git repositories are now in public preview（GitHub Changelog，2026-12-03） https://github.blog/changelog/2026-12-03-sha-256-git-repositories-are-now-in-public-preview/ 。全文讀完；文中連出去的 REST API 文件與社群討論沒有打開。

### AWS IAM agent and workload identity（preview）：每個工作負載與 AI agent 各有一個 SPIFFE 身分，憑證由 STS 驗證後才發，而且是短效的

- 類別：原廠新功能
- 這是什麼：AWS Security Blog 在 2026-12-04 的文章，介紹 AWS Identity and Access Management（IAM）新的預覽功能「IAM agent and workload identity」。目前支援跑在 Amazon EKS、Amazon Bedrock AgentCore Runtime 與 Amazon Bedrock AgentCore Gateway 上的工作負載與 agent。
- 原理：分成三個部分。
  - Provider：整個組織的信任根。在 IAM 裡建立，設定一個 trust domain（例如 `corp.example.com`，所有身分名稱都用它開頭）、身分的格式（預覽階段支援 SPIFFE）、用來把命名空間分給不同帳號或團隊的路徑前綴，以及 IAM 產生的 JWT 簽章金鑰；要發 X.509 憑證的話，要掛上自己的 AWS Private CA。
  - Template：決定身分名稱怎麼組出來、哪些工作負載有資格拿。名稱由帳號、Region、叢集、namespace、service account 這些值組成。文章給的 EKS 範例是 `spiffe://corp.example.com/{AccountId}/{aws:RequestedRegion}/eks/{ClusterName}/ns/{Namespace}/sa/{ServiceAccount}`。
  - 憑證：工作負載啟動時，所在的服務把它的事實（跑在哪個叢集、哪個 namespace 等）送給 AWS STS，STS 對照 template 驗證之後才發短效憑證。呼叫 AWS 服務時，身分會被加進 IAM role session，CloudTrail 把它記在 `onBehalfOf.subject`；呼叫 AWS 以外的服務時，工作負載拿出 STS 簽的 JWT（JWT-SVID）或自家 Private CA 簽的 X.509 憑證（X.509-SVID），身分寫在 JWT 的 `sub` 或憑證的 URI SAN。
  - STS 會公開 OIDC discovery 文件、JWT 的公鑰與 SPIFFE trust bundle，所以 AWS 以外的服務不需要有 AWS 的憑證也能驗證。
  - 文章列的四個用途：用「這個工作負載是什麼」的身分取代長效的密鑰；在整個組織集中管理；在 resource-based policy、resource control policy 等政策裡用工作負載識別碼限制存取；在 CloudTrail 裡把行為追到是哪一個工作負載。
- 用在哪裡：和 Vault 產品線最接近。客戶問「AI agent 的權限怎麼管」「怎麼不要再發長效 API key」時，這是同一個答案的 AWS 版本：身分跟著工作負載走、憑證短效、每個 agent 分得開。Vault 既有的做法（Kubernetes 與 JWT/OIDC 驗證、動態密鑰、PKI 發短效憑證）解的是同一個問題，差別在這個功能只涵蓋 AWS 上的三種執行環境，地端的 OpenShift 或 Rancher 叢集不在預覽範圍內。客戶同時有 AWS 與地端的，可以留意文中提到 STS 會公開 OIDC discovery 與 SPIFFE trust bundle，理論上地端的服務可以驗證 AWS 發的身分；和 Vault 能不能這樣串，文章沒有寫，我們也沒有測，不能當成已驗證的做法。目前是 preview。
- 原文：AWS IAM now gives each AI agent and workload its own identity (preview)（AWS Security Blog，2026-12-04） https://aws.amazon.com/blogs/security/aws-iam-now-gives-each-ai-agent-and-workload-its-own-identity-preview/ 。讀了開頭、Key components、The provider 與 Templates 的前半；後面三個架構範例、價格與支援的 Region 沒有讀。

### SoftwareOK 供應鏈攻擊：Q-Dir 與 DesktopOK 的官方安裝檔與更新檔被動手腳，正常更新就會裝進 Python 遠端控制木馬

- 類別：新攻擊手法與防禦技術
- 這是什麼：Microsoft Security Blog 在 2026-12-02 的研究「Unpacking the SoftwareOK attack chain: A Python RAT and native backdoor」。Microsoft Threat Intelligence 從 2026-11-09 起調查的一起軟體供應鏈事件：SoftwareOK 開發的兩個 Windows 小工具 Q-Dir（檔案管理員）與 DesktopOK（儲存桌面圖示配置）在官方的下載與更新管道上，安裝檔與更新檔被竄改。Microsoft 沒有把這起行動歸給任何已命名的攻擊者，上游是怎麼被改的也還沒有確認。
- 原理：
  - 進入點是使用者照正常方式更新。Microsoft 觀察到套件管理工具把 Q-Dir 更新到 12.83.0 之後就執行了惡意內容；舊版 Q-Dir 自己的更新程式也會抓到被竄改的版本；可攜版還會經由同步資料夾、repository 與檔案分享擴散。同一個被竄改的檔案用了好幾個檔名，包含 `Q-Dir_Installer_x64.exe`、`Q-Dir.exe`、`Q-Dir_Autoupdate.exe`。
  - 掩護：外層的安裝檔會照常開啟真正的工具，使用者看不出異狀。Microsoft 特別提醒，裡面那個工具有原廠簽章，不代表外面包它的安裝檔、以及安裝檔另外下載的東西是可信的。
  - 第一階段：安裝元件下載 `7zr.exe`（7-Zip 專案的合法精簡版解壓縮程式）與一個 `.7z` 壓縮檔，裡面是 64 位元的 Python 3.9 執行環境與後門腳本，解到 `C:\ProgramData\Microsoft\DeviceSync\b2`。自己帶直譯器，所以不管機器上有沒有裝 Python 都能跑。
  - 常駐：寫一個目前使用者的 Run 機碼值 `DeviceSyncUpdate_b2`，再建一個排程工作 `\UPnp\MicrosoftEdge_dcntel`，登入時重新啟動。所以關掉或移除 Q-Dir、DesktopOK 並不會移除木馬。
  - 第二階段：這個 Python 木馬自稱 VmBaseTool 5.17.6，用 `ws://` 連到 TCP 9876 埠的 WebSocket，訊息用 AES-GCM 加密，但傳輸本身沒有 TLS。Microsoft 看到攻擊者用它做系統探查、搜尋 AI 與機器學習相關的軟體，並在部分裝置上再放一個獨立的原生後門，有自己的 C2 連線，還能執行外掛。
- 用在哪裡：這是 Black Duck SCA 與 CI/CD 產品線的客戶會問的另一種供應鏈問題：出事的不是開源套件，而是員工電腦上常見的免費小工具，SCA 掃程式碼的相依套件掃不到這一類。可以帶給客戶的檢查點，都是 Microsoft 文中寫的：把受影響的安裝檔與可攜版從部署分享、內部鏡像、套件管理工具的快取、同步資料夾撤掉，否則軟體派送系統會把它再裝回去；用檔案雜湊比對，檢查「實際被執行的那個外層檔案」的簽章，不要只看檔名或顯示的發行者；清除時木馬、啟動項目、第二個後門三樣都要處理；用 App Control for Business 限制未核准的安裝檔與放在可寫入位置的可攜式直譯器。有開發人員或維運人員在跳板機、建置機上裝這類小工具的客戶要優先查。
- 原文：Unpacking the SoftwareOK attack chain: A Python RAT and native backdoor（Microsoft Security Blog，2026-12-02） https://www.microsoft.com/en-us/security/blog/2026/12/02/unpacking-the-softwareok-attack-chain-a-python-rat-and-native-backdoor/ 。讀了開頭、Activity Overview、Attribution、Stage 1、Stage 2 的前半與 Mitigation 的前三點；原生後門的分析、獵捕查詢與入侵指標清單沒有讀。

### Cloudflare 把「全面後量子」提前兩年到 2027 年：先換加密、後換驗證的順序不再安全，驗證用的憑證與 token 也要趕著換

- 類別：架構與實務
- 這是什麼：Cloudflare 在 2026-12-03 的文章「Cloudflare will be fully post-quantum in 2027」。在美國政府表示 AI 公司通報的新發現「影響部分目前使用中的密碼系統」之後，Cloudflare 宣布把所有依賴 RSA 或橢圓曲線的系統換成後量子密碼的時程，比原訂提前兩年。
- 原理：這篇值得讀的是遷移順序背後的道理。
  - 加密保護的是「傳了什麼」，驗證證明的是「對方是誰」。過去業界先換加密，因為有人可以今天把加密流量錄下來，等以後有能力破解再解開，所以要長期保密的流量現在就需要後量子加密。驗證不一樣：以後才被破解，並不會讓已經發生過的連線曝光，所以可以排在後面，只要趕在有人能破解之前完成。
  - Cloudflare 寫，AI 加速的研究改變了這個前提，而整個網際網路的系統全部換完可能要好幾年，所以驗證這一半也要立刻加速。
  - 現況：2019 年開始把 TLS 換成後量子加密；現在人類使用者連到 Cloudflare 的連線有 73% 用後量子加密，但這些連線證明身分用的仍是傳統憑證。
  - 新時程（原文的表）：2026 年底前，所有關鍵系統元件（例如內部的憑證授權單位）支援後量子密碼；2027 年第一季，可以簽發後量子的 Merkle Tree Certificates（MTC，重新設計的 WebPKI 憑證格式，Cloudflare 寫今年已和 Chrome 完成試行）；2027 年第二季，內部與對客戶的介面都支援後量子的 JWT token，以及加密與驗證都是後量子的 TLS 與 SSH；2027 年內，所有產品與內部基礎設施全面後量子，並要求關鍵供應商也用後量子密碼保護 Cloudflare 的資料。
- 用在哪裡：和 Quantum Safe Explorer、Guardium Cryptography Manager、Vault PKI 直接相關。對客戶可以用這篇講三件事：第一，盤點的範圍不能只有 TLS 的金鑰交換，憑證、JWT 簽章、SSH 金鑰、內部 CA 這些「驗證」用的地方也要列進去，這正是 QSE 與 GCM 做的密碼資產盤點；第二，Cloudflare 把內部 CA 排在第一步，因為 CA 不支援，後面全部卡住，客戶的 Vault PKI 或其他內部 CA 也是同樣的順序；第三，「要求關鍵供應商也用後量子密碼」會往下傳，金融業客戶之後很可能被上游問同樣的問題。要注意的界線：這是一家公司自己的時程，不是標準或法規；文中的 73% 是 Cloudflare 自己網路的數字；政府聲明的原話是這些進展不構成立即而廣泛的威脅，不能對客戶說某個演算法已經被破解。
- 原文：Cloudflare will be fully post-quantum in 2027（Cloudflare Blog，2026-12-03） https://blog.cloudflare.com/project-quantum-leap/ 。從引用政府聲明的那一段讀到文末；文章最前面的幾段沒有讀到。
