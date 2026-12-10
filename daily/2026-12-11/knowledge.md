# 新知識｜2026-12-11

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 4 則：架構與實務 1 則、原廠新功能 1 則、新工具與開源專案 1 則、新攻擊手法與防禦技術 1 則，今天沒有讀到新標準與規範。每一則實際讀了原文的哪些部分，寫在該則的最後。今天是星期五，最後面有本週回顧與本週動手題。

### Linkerd 的 federated anchors：多叢集共用一張 trust anchor 時，中間多放一層「叢集 anchor」，憑證輪替就能一個叢集一個叢集做

- 類別：架構與實務
- 這是什麼：CNCF 部落格 2026-12-10 的文章，作者是 Linkerd 與 Buoyant 的 Catherine Paganini。講 service mesh 的 mTLS 憑證在多叢集環境怎麼輪替才不會停機，提出一個叫 federated anchors 的做法。
- 原理：
  - Linkerd 的信任鏈有三層：trust anchor 簽 identity issuer，identity issuer 簽每個工作負載的憑證。兩個工作負載連線時互相交換憑證，一路驗到 trust anchor。
  - 多叢集的常見做法是所有叢集共用同一張 trust anchor，每個叢集有自己的 identity issuer。
  - 叢集裡放的其實不是一張 trust anchor，而是一個 trust bundle，可以同時放多張。不停機輪替靠的就是這個：先把新的（文章叫 green）加進 bundle，重啟 control plane 與所有工作負載；把 identity issuer 換成 green 簽的，再重啟一輪；最後把舊的（blue）從 bundle 拿掉，再重啟一輪。
  - 多叢集的麻煩在於每個叢集各有一份 bundle，每一步都要所有叢集同時做。文章舉的例子：east 與 west 兩個叢集的 bundle 不同步時，east 自己看起來正常，west 卻因為連不到 east 而整個停擺。
  - federated anchors 的做法是在 trust anchor 與 identity issuer 之間多放一層「cluster anchor」，每個叢集一張，都由共用的 trust anchor 簽。
  - 好處有四點：信任鏈最上面仍是同一張，多叢集照常互通；cluster anchor 的私鑰可以完全不放在叢集上；trust anchor 的私鑰更少用到，可以放心設成很長的效期；cluster anchor 與 identity issuer 可以一個叢集一個叢集輪替，不用碰其他叢集，也不停機。
  - 做得到的原因是 Linkerd 的 identity issuer 本身也可以是一個 bundle，Secret 裡可以放多張憑證（一條簽章鏈），私鑰仍只有一把。
- 用在哪裡：我們沒有代理 Linkerd，但這個問題在 OpenShift Service Mesh、Istio、以及用 Vault PKI 發內部憑證的多叢集環境都一樣：根憑證共用、每個叢集一張中繼憑證，輪替時不必全部叢集同步動。替客戶規劃多叢集的憑證階層時，可以把「每個叢集多一層中繼、根憑證私鑰離線保存」當成設計選項提出來。
- 來源：https://www.cncf.io/blog/2026/12/10/federated-anchors-simplifying-linkerd-multicluster-trust-and-certificate-rotation/ （2026-12-10）。讀了信任鏈、單叢集輪替步驟、多叢集的問題與 federated anchors 的說明；後半段的實作指令沒有讀完。

### Cloudflare Cloud Workload Security（beta）：在雲端 API 的請求路徑上放一個代理，不合政策的建立請求當場擋下

- 類別：原廠新功能
- 這是什麼：Cloudflare 部落格 2026-12-10 的文章，宣布 Cloud Workload Security（CWS）進入 beta。技術來自 Cloudflare 收購的 Kivera。
- 原理：
  - CWS 是一個部署在客戶自己環境裡的代理，資料與日誌留在客戶手上。
  - 開發人員、CI/CD pipeline 或工作負載對雲端供應商發出的 API 呼叫，先經過這個代理，依客戶訂的規則檢查；違反政策的請求當場擋下，並把原因回給呼叫的人。
  - 文章的論點：不管用 CLI、Terraform、SDK 還是 CI/CD，最後都是雲端 API 呼叫；一個 API 呼叫可以通過所有原生的授權檢查，卻仍然建出不安全的資源，例如沒加密的資料庫、對外公開的函式、沒有標籤的資源。
  - 文章舉的例子是 Amazon Redshift：開發人員把 `PubliclyAccessible` 設成 true，雲端供應商會照做；事後的掃描要等資源上線才看得到。CWS 在請求送到 AWS 之前就擋下，開發人員改好參數再送一次才會通過。
  - 支援的對象是 AWS、Google Cloud 與 Cloudflare 自己的 API；事件可以送到 Splunk 這類 SIEM。
- 用在哪裡：和我們代理的產品沒有直接關係。對客戶的參考價值是觀念：雲端設定錯誤的檢查，從「上線後掃描」往前移到「建立當下擋住」。有在用公有雲的金融客戶，內部稽核問「怎麼保證不會有人建出對外公開的資料庫」時，這是除了事後掃描（CSPM）與 IaC 掃描之外的第三種做法。目前是 beta，不適合現在就評估導入。
- 來源：https://blog.cloudflare.com/introducing-cloud-workload-security/ （2026-12-10）。讀了運作方式與 Redshift 的例子；政策的寫法與定價沒有讀。

### Cloudflare 的 security-audit skill 新版：給 AI coding agent 用的資安稽核流程，主張「修掉被依賴的規則，不是只修那個 bug」

- 類別：新工具與開源專案
- 這是什麼：Cloudflare 部落格 2026-12-09 的文章，作者帶領 Cloudflare 的 Red Team。介紹他們開源的 security-audit skill 的新版本，文章寫這個專案有 80,000 個以上的 star，跑一次稽核的費用大約 15 到 100 美元。
- 原理：
  - 核心主張是「fix the invariant, not just the bug」：找出程式碼默默依賴的規則，例如「請求資料永遠不會到 class loader」「日誌訊息永遠不會被當成指令」，讓程式碼自己強制這條規則，而不是只擋掉已知的那一條路。
  - 文章舉兩個例子：Spring4Shell 是 2010 年的一個修補只擋了一條路，後來 Java 多了另一條路就被繞過；Log4Shell 是一個 lookup 功能被當成正常行為放了八年，直到有人把攻擊者的輸入送進去。
  - 第二個主張：低嚴重度的漏洞是攻擊者的第二步。報告上寫「需要先有存取權」只代表它是第二步；把多個弱點串起來以前要靠耐心，現在模型可以大量而快速地做，連一年多前的模型與開源模型都做得到。
  - 所以一長串「已知但低風險」的待辦清單，其實是等人串起來的攻擊面。
- 用在哪裡：和我們賣的 Coverity、Black Duck、Seeker 是互補而不是取代：那些工具找的是已知的弱點型態與有 CVE 的元件，這類 agent 稽核找的是邏輯上的假設。客戶問「AI 稽核工具會不會取代 SAST」時，可以用這篇的說法回答：兩者找的東西不同。另外「低風險先不修」這個常見做法，可以引用這篇提醒客戶重新排序。
- 來源：https://blog.cloudflare.com/new-security-audit-skill/ （2026-12-09）。讀了設計理念的段落；新版的功能清單與使用方式只讀了開頭。

### Red Hat 與 IBM 的 Lightwell：補了 1,000 多個沒有 CVE 編號的開源漏洞，重點是把修補 backport 回企業實際在跑的舊版本

- 類別：新攻擊手法與防禦技術
- 這是什麼：Red Hat 部落格 2026-12-10 的文章，講 Red Hat 與 IBM 透過 Lightwell 處理開源套件漏洞的經驗。
- 原理：
  - 數字：在 Java 套件裡修補並 backport 了超過 1,000 個沒有 CVE 編號的新漏洞；驗證過的 Java 與 Python 套件有 100,000 個；其中超過 250 個修補已經送回上游專案。
  - 文章的論點：不要把「穩定的程式碼」當成「安全的程式碼」。攻擊者可以把好幾個單獨看都不嚴重的問題（這裡一個邊界條件、那裡一個小缺陷）組成完整的攻擊鏈，而這些沒有一個會被掃描工具標成重大。
  - 真正費工的是 backport：替最新版寫修補不算難，難的是把修補放回企業實際在跑的舊版本，又不破壞二進位介面與應用程式邏輯。
  - Red Hat 的做法是工程師寫修補、用企業級的測試套件驗證，再把二進位相容的修補版直接送進客戶的 artifact pipeline。文章說這是 Red Hat 在 Linux 與 runtime 做了三十多年的事，現在延伸到應用程式這一層。
- 用在哪裡：兩個提醒。第一，沒有 CVE 編號不代表沒有漏洞；只靠 CVE 比對的 SCA 掃描（包含我們代理的 Black Duck）看不到這一類，對客戶說明掃描結果時要講清楚這個限制。第二，Lightwell 是 Red Hat 與 IBM 的另一項產品，不在我們目前的代理清單裡；客戶問起時照實說，不要說成 JBoss EAP 或 Liberty 訂閱的一部分。
- 來源：https://www.redhat.com/en/blog/what-remediating-1000-novel-vulnerabilities-taught-us-about-era-ai-driven-threats （2026-12-10）。讀了數字與 backport 的段落；Lightwell 的產品細節與授權方式沒有讀。

## 本週回顧

2026-12-05 到 2026-12-11 這七天的新知識共 36 則，逐則列出：

- RFC 10088：proxy 的設定改用一份放在固定網址的 JSON 來公布，用來取代 PAC 檔與 WPAD（2026-12-05）
- GitHub 開放 SHA-256 的 Git repository（public preview）：新建 repository 時可以選雜湊演算法，建立後不能改（2026-12-05）
- AWS IAM agent and workload identity（preview）：每個工作負載與 AI agent 各有一個 SPIFFE 身分，憑證由 STS 驗證後才發，而且是短效的（2026-12-05）
- SoftwareOK 供應鏈攻擊：Q-Dir 與 DesktopOK 的官方安裝檔與更新檔被動手腳，正常更新就會裝進 Python 遠端控制木馬（2026-12-05）
- Cloudflare 把「全面後量子」提前兩年到 2027 年：先換加密、後換驗證的順序不再安全，驗證用的憑證與 token 也要趕著換（2026-12-05）
- Chrome 預定 2027-03-15 起不再信任用 ECDSA P-256 金鑰的 CA：看的是憑證鏈上每一張 CA 憑證的金鑰，不是網站自己的金鑰（2026-12-06）
- AWS Credential Daemon（credsd）開源：AWS CLI 的長期憑證不再以明文放在 `~/.aws/`，改由本機的背景服務用硬體保護的金鑰封存，只發短效的 session（2026-12-06）
- Gemini API 可以在對話中途更換 system instruction 與工具，而且不讓 prompt cache 失效（preview）（2026-12-06）
- CRI-O 不再支援「還原單一容器」：checkpoint 裡存的是行程當時的權限，還原時不會照目的地 Pod 的安全設定重新套用（2026-12-06）
- Red Hat 部落格的主權 AI 四個問題：模型跑在哪、誰能呼叫它、它碰得到什麼、你能不能搬走（2026-12-06）
- NIST 發布「CSF 2.0 半導體製造 Profile」第二版公開草案，意見徵求到 2027-03-04（2026-12-07）
- RFC 10102：不要把 RPKI 的驗證結果寫進會跨 AS 傳遞的 BGP 屬性，否則一張 ROA 的變動就可能引發全球的 UPDATE 洪流（2026-12-07）
- Varlock 加入 Cloudflare：用一個可以放進 Git 的 `.env.schema` 檔宣告環境變數與 secret 的型別、規則與來源，專案維持 MIT 授權（2026-12-07）
- Google 的 Agent Anomaly Detection 新增 Token Misuse 偵測：分辨「用很多 token 的正當使用者」與「讓 agent 白白產出的濫用」（Private Preview）（2026-12-07）
- GitHub 說明 AI 寫的程式碼變多之後怎麼分層檢查：本機先審、pull request 上 CodeQL 加 AI 掃描、再回頭掃沒有人動的舊程式碼（2026-12-07）
- Red Hat：single-node OpenShift 不適合當管理整個叢集群的 hub，正式環境建議用精簡的 3 節點叢集（2026-12-08）
- ArtexPot：專門反制 AI 攻擊框架 ARTEX 的蜜罐，不靠提示注入，在攻擊方 AI 代理的容器裡執行程式碼（2026-12-08）
- MCP 參考伺服器 2.7.0 修補 32 項漏洞：AI 代理對被動過手腳的 Git 儲存庫做一般操作，就可能執行別人指定的程式（2026-12-08）
- RFC 10076：IPv6 位址選擇規則更新，站內已知的 ULA 位址優先於 IPv4 與全球位址（2026-12-08）
- CNCF：挑「不綁廠商」的 AI coding harness 不能只看是不是開源，TAG Developer Experience 列出評估的問題（2026-12-08）
- AWS KMS 支援 ML-KEM 金鑰：用後量子的金鑰封裝取代 RSA 金鑰傳輸，多了 Encapsulate 與 Decapsulate 兩個 API（2026-12-09）
- CNCF：語言 runtime 算應用程式的一部分還是平台的一部分？三種放法與各自的修補責任（2026-12-09）
- Red Hat：coding agent 產出的速度超過人工審查時，自動合併的權限要「一類一類賺來」（2026-12-09）
- Linux kernel 一個 9 年的老問題可以搶走別人服務的 TCP port（CVE-2026-143532）；kernel 兩週內發出約 2,300 則 CVE 通知（2026-12-09）
- 攻擊者用 LLM 輔助入侵 Apereo CAS 單一登入：第三次入侵時不到六分鐘就逆向出專屬的加密類別，拿走約 9,000 組 TOTP 種子（2026-12-09）
- SGLang 1.0：LLM 推論服務框架出正式版，路由器改用 Rust 重寫，管理 API 要金鑰（2026-12-09）
- Chrome 與 Edge 從 2027-03-15 起不再信任用 ECDSA P-256 金鑰的 CA 憑證（2026-12-10）
- ENISA 成為 CVE 計畫第三個頂層根機構，與 CISA、MITRE 並列（2026-12-10）
- Red Hat：後量子密碼怎麼開始做，重點是「密碼敏捷性」與三個步驟（2026-12-10）
- gVisor 四個漏洞可以串起來逃出沙箱，在預設設定下讀寫主機的磁碟（2026-12-10）
- Red Hat AI 3.6 的 AI gateway：一個入口管多家模型供應商的流量，多數功能還是 Technology Preview（2026-12-10）
- GitHub 的 `gh secure`：一行指令替公開的 repository 打開五項基本安全設定（2026-12-10）
- Linkerd 的 federated anchors：多叢集共用一張 trust anchor 時，中間多放一層「叢集 anchor」，憑證輪替就能一個叢集一個叢集做（2026-12-11）
- Cloudflare Cloud Workload Security（beta）：在雲端 API 的請求路徑上放一個代理，不合政策的建立請求當場擋下（2026-12-11）
- Cloudflare 的 security-audit skill 新版：給 AI coding agent 用的資安稽核流程，主張「修掉被依賴的規則，不是只修那個 bug」（2026-12-11）
- Red Hat 與 IBM 的 Lightwell：補了 1,000 多個沒有 CVE 編號的開源漏洞，重點是把修補 backport 回企業實際在跑的舊版本（2026-12-11）

## 本週動手題

題目：用 openssl 做一次「兩張根憑證並存」的輪替，親眼看 trust bundle 為什麼能不停機換根憑證。對應今天的「Linkerd 的 federated anchors」一則。

- 目標：理解憑證輪替時「先加新的、再換簽發者、最後拿掉舊的」這個順序為什麼不能顛倒。這個順序不只 Linkerd 用，OpenShift 的 CA bundle、Vault PKI 的根憑證輪替也是同一個道理。
- 需要的環境：一台有 openssl 的 Linux 或 macOS 即可，不需要 Kubernetes 叢集，不用連網，大約 20 分鐘。
- 步驟概要：
  - 用 `openssl req -x509` 各做一張自簽的根憑證，命名為 blue 與 green。
  - 用 blue 簽一張中繼憑證 blue-id，再用 blue-id 簽一張代表工作負載的憑證；green 也照做一組。
  - 把 blue 與 green 兩張根憑證接成一個檔案當作 trust bundle（`cat blue.crt green.crt > bundle.crt`）。
  - 用 `openssl verify -CAfile bundle.crt -untrusted blue-id.crt workload-blue.crt` 驗證，再把參數換成 green 那一組驗一次。
  - 把 bundle 改成只放 green，再驗 blue 那一張工作負載憑證。
- 預期看到的結果：bundle 裡兩張都在時，blue 與 green 簽出來的工作負載憑證都回 `OK`，這就是輪替中間可以新舊並存的原因。bundle 只剩 green 時，blue 的工作負載憑證驗證失敗（unable to get local issuer certificate 這一類的錯誤）；如果還有工作負載沒換到 green 就把 blue 拿掉，正式環境看到的就是連線中斷。
- 出處：輪替的順序來自上面 CNCF 部落格的文章。openssl 的指令是依照這個原理安排的一般用法，文章裡沒有這些指令，今天也沒有實際執行過，動手時以自己機器上的結果為準。
