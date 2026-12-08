# 新知識｜2026-12-09

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 6 則：原廠新功能 1 則、架構與實務 2 則、新攻擊手法與防禦技術 2 則、新工具與開源專案 1 則。每一則實際讀了原文的哪些部分，寫在該則的最後。今天是星期三，沒有本週回顧與動手題。

### 【與我們的產品線相關】AWS KMS 支援 ML-KEM 金鑰：用後量子的金鑰封裝取代 RSA 金鑰傳輸，多了 Encapsulate 與 Decapsulate 兩個 API

- 類別：原廠新功能
- 這是什麼：AWS Security Blog 2026-12-07 的文章「Using ML-KEM keys in AWS KMS to replace RSA encryption」。AWS KMS 現在可以建立 ML-KEM（FIPS 203）金鑰，用來取代 RSA 金鑰傳輸，以及 Diffie-Hellman、ECDH 這類金鑰協議。
- 原理：
  - 為什麼要換：攻擊者現在先把加密流量存下來、等量子電腦成熟再解（harvest now, decrypt later）。文章引用 NIST IR 8547：RSA 與橢圓曲線這類演算法 2030 年之後列為 deprecated，2035 年之後 disallowed。
  - 新的金鑰規格有三種：ML_KEM_512、ML_KEM_768、ML_KEM_1024；金鑰用途是 ENCAPSULATE_DECAPSULATE；私鑰留在 FIPS 140-3 Level 3 的 HSM 裡。
  - 流程和 RSA 加密不一樣。RSA 是「我選一把對稱金鑰，用你的公鑰加密後給你」；ML-KEM 是「用你的公鑰做封裝，演算法自己產生一個隨機的 32 位元組共享秘密，同時給出一段密文」。收到密文的一方用私鑰解封裝，得到同一個共享秘密。
  - 文章的例子：Alice 用 CreateKey 建立金鑰、用 GetPublicKey 取出 PEM 格式的公鑰交給 Bob；Bob 可以呼叫 KMS 的 Encapsulate，也可以在自己這邊用 AWS-LC、OpenSSL 或 Bouncy Castle 做封裝（只需要公鑰）；Alice 呼叫 Decapsulate 得到共享秘密。共享秘密可以直接當對稱金鑰，或再經過 KDF 衍生。
  - 範例需要 AWS CLI 2.38.6 以上與 OpenSSL 3.5 以上。
- 用在哪裡：和 Quantum Safe Explorer (QSE)、Guardium Cryptography Manager (GCM) 的後量子遷移題目直接相關。客戶盤點出「用 RSA 包對稱金鑰」的地方（信封加密、金鑰交換、檔案傳輸），這篇給了一個具體的替換樣子：不是把 RSA 換成另一個「加密」演算法，而是改成封裝與解封裝兩步，應用程式的呼叫方式要跟著改。向客戶說明 PQC 遷移為什麼不是「換個演算法名稱就好」時，這個例子很好用。
- 原文：Using ML-KEM keys in AWS KMS to replace RSA encryption（AWS Security Blog，2026-12-07） https://aws.amazon.com/blogs/security/using-ml-kem-keys-in-aws-kms-to-replace-rsa-encryption/ 。讀了前半（背景、金鑰規格、Alice 與 Bob 的流程與指令範例）；後半談存取控制的部分沒有讀。

### 【與我們的產品線相關】CNCF：語言 runtime 算應用程式的一部分還是平台的一部分？三種放法與各自的修補責任

- 類別：架構與實務
- 這是什麼：CNCF 部落格 2026-12-08 的文章「Is your language runtime part of the app or part of the platform?」。談 Java、Python、Node.js 這些 runtime 在 Kubernetes 上該放在哪一層，因為放在哪裡就決定了出 CVE 時誰要重建、誰要重新部署。
- 原理：
  - 第一種，runtime 放在映像裡。這是目前的預設做法。管理靠基底映像政策、admission 檢查與自動重建；runtime 出修補時，每一個應用程式映像都要重建。
  - 第二種，image volume（KEP-4639，Kubernetes 1.36 進入 stable）。用核准過的 runtime 映像當容器，把應用程式映像掛在 /app。兩邊各有自己的 digest，可以分開更新；代價是平台工具要確保兩個映像的搭配是對的，而且容器執行環境要支援 image volume。
  - 第三種，runtime 放在節點上，透過 containerd 的 runtime v2 shim 加 RuntimeClass（和 runwasi、SpinKube 的做法類似）。文章介紹的是 Brewlet，MIT 授權的專案，支援 Java、Python、Node.js、.NET、PHP：應用程式映像只有 /app 與一份啟動描述；runtime 以「世代」管理並用 lease 追蹤誰還在用。代價是需要有特權的 provisioner，而且多了一個要信任的 shim；非 root 執行，帶 setuid 或 setgid 的 runtime 映像會被拒絕。
  - 文章給的判斷問題：runtime 由誰負責、修補要多快、能不能接受節點層級的元件、能不能證明每個 Pod 實際用的是哪個 runtime、有沒有原生相依套件與 ABI 的問題。
- 用在哪裡：和 OpenShift、WebSphere Liberty、JBoss EAP 的映像修補直接相關。今天 [產品動態](products.md) 的 JBoss EAP 那一則就是第一種做法的日常：基底映像的套件有 CVE，原廠重建映像，客戶再重建自己的應用程式映像。客戶抱怨「一個 JDK 修補要重建幾百個映像」時，這篇把另外兩條路與代價講清楚了；目前第二、三種都還不是 Red Hat 或 IBM 官方映像的供應方式，只適合當成架構討論的材料，不能當成現成的方案。
- 原文：Is your language runtime part of the app or part of the platform?（CNCF Blog，2026-12-08） https://www.cncf.io/blog/2026/12/08/is-your-language-runtime-part-of-the-app-or-part-of-the-platform/ 。全文讀了大部分；Brewlet 的專案頁沒有打開。

### Red Hat：coding agent 產出的速度超過人工審查時，自動合併的權限要「一類一類賺來」

- 類別：架構與實務
- 這是什麼：Red Hat 官方部落格 2026-12-08 的文章「When coding agents outpace code review: A framework for earned autonomy」。AI 代理寫程式的速度已經超過人審查的速度，文章提出一個逐步放權的做法。
- 原理：
  - 起點是 0：一開始沒有任何變更可以自動合併。
  - 自主權按「變更類別」給，依過往紀錄決定，而且可以收回。文章舉的類別例子：只改文件的變更；相依套件升版（新版本確實處理了那個漏洞、相容性測試通過、依賴它的元件都確認過）。不在政策範圍內的變更一律回到人審。
  - 每一次自動合併都要留下紀錄：套用的政策、跑過的檢查、對應的 commit。
  - 代理的執行環境要隔離：用完即丟的工作區、限制檔案系統與網路；簽章與 repo 寫入的憑證放在沙箱外面，由受信任的 runner 代為送出；代理提出的工具呼叫要先驗證。文章提到 Red Hat Trusted Artifact Signer 與 Trusted Profile Analyzer。
  - 量測四件事：審查時間、交付時間、重工、漏到正式環境的缺陷。某一類變更出現漏網的缺陷，就暫停那一類的自動合併。
  - 建議從 1 個 repo、1 個很窄的類別開始。
- 用在哪裡：和我們的產品線沒有直接關係，但客戶導入 AI coding 工具（包含 IBM Bob）之後，第一個治理問題就是「AI 寫的程式誰來審」。這篇的框架可以直接拿來回答：不是全開或全關，而是定義類別、留紀錄、出事就收回。其中「簽章與寫入憑證放在沙箱外」這一點，和今天 HashiCorp CI 事件（[產品動態](products.md) 第一則）是同一個教訓：建置環境裡的憑證是最值錢的東西。
- 原文：When coding agents outpace code review: A framework for earned autonomy（Red Hat Blog，2026-12-08） https://www.redhat.com/en/blog/when-coding-agents-outpace-code-review-framework-earned-autonomy 。全文讀完。

### 【與我們的產品線相關】Linux kernel 一個 9 年的老問題可以搶走別人服務的 TCP port（CVE-2026-143532）；kernel 兩週內發出約 2,300 則 CVE 通知

- 類別：新攻擊手法與防禦技術
- 這是什麼：The Hacker News 2026-12-08 的報導，講兩件相關的事：一個可以在同一台主機上劫持 TCP port 的 kernel 漏洞，以及 kernel CVE 通知數量暴增的現象。
- 原理：
  - CVE-2026-143532：問題從 kernel 4.11（2017 年 4 月）就存在。kernel 的 bind 快取在比對時沒有把「綁定的網路裝置」與「只限 IPv6」這兩個條件算進去，沒有特權的本機使用者因此可以接管另一個使用者的服務正在監聽的 TCP port。
  - 示範的條件：受害的服務監聽所有 IPv4 位址、沒有監聽 IPv6；攻擊者和服務在同一個 network namespace。
  - 時間：Juan Agustin Niccolini 在 11 月 6 日發現，11 月 22 日修正進入 mainline。修正版：6.1.194、6.6.164、6.12.121、6.18.67、7.3.8。概念驗證程式已經公開，報導寫目前沒有攻擊的通報。
  - 數量：11 月 24 日到 12 月 7 日，kernel 的 CVE 公告信件共 2,310 則（2,306 個不同的 CVE 編號，4 則是撤銷，有效的 2,305 個），是前兩週 521 則的 4.4 倍；約 97% 集中在 11 月 30 日、12 月 3 日、12 月 7 日三天。
  - 為什麼這麼多：kernel 的 CVE 團隊在修正進到 stable 分支時就自動配發編號，做法偏保守，所以 CVE 的數量不等於嚴重漏洞的數量。報導提到其中兩個發現標註了 AI 的貢獻。
- 用在哪裡：和 OpenShift、Rancher / RKE2 的節點直接相關。兩個用法：第一，多個團隊或多個租戶共用同一台 Linux 主機（包含同一個 network namespace 裡的行程）時，這個漏洞讓低權限使用者可以冒充別人的服務，RHCOS 與 SUSE 的 kernel 何時帶到修正要看各家的公告，今天沒有查。第二，客戶拿映像或主機掃描報告來問「為什麼 kernel 一下多了上千個 CVE」時，可以用這篇解釋配號方式，並把重點拉回「原廠有沒有評為 Important 以上、節點有沒有對應的修補」。
- 原文：Linux Issues 2,300 CVE Notices in 2 Weeks（The Hacker News，2026-12-08） https://thehackernews.com/2026/12/linux-issues-2300-cve-notices-in-2.html 。報導全文讀完；kernel 的 CVE 公告信件與修正的 commit 沒有打開。

### 攻擊者用 LLM 輔助入侵 Apereo CAS 單一登入：第三次入侵時不到六分鐘就逆向出專屬的加密類別，拿走約 9,000 組 TOTP 種子

- 類別：新攻擊手法與防禦技術
- 這是什麼：The Hacker News 2026-12-07 的報導，內容來自 CrowdStrike 的調查。2026 年 10 月 4 日到 9 日，同一個攻擊者連續入侵三個使用 Apereo CAS（開源的單一登入伺服器）的組織：一家美國物流業者、一家跨國保險公司、一家美國保險公司。
- 原理：
  - 進入點：研判是 CAS 的一個 SpEL injection，9 月已修補、沒有 CVE 編號。對公開的登入端點送一個特製的 theme 標頭，就能在未驗證的情況下執行指令。
  - AI 的角色：到第三次入侵時，攻擊者在不到六分鐘內逆向出受害者專屬的加密類別。操作中間有 8 到 21 分鐘的停頓，CrowdStrike 認為是人在旁邊下指示。
  - 拿走的東西都是「身分的根」：Oracle MFA 資料庫裡約 9,000 組 TOTP 種子、Kerberos keytab、SAML 簽章金鑰、OAuth 與 JWT 的簽章材料。
  - 攻擊者還試了 CVE-2026-52910 做本機提權，沒有成功；留下的 SSH 金鑰註記是「root@blackfyre」。
- 用在哪裡：和我們的產品線沒有直接關係，但有兩點可以帶給客戶。第一，沒有 CVE 編號的修補一樣會被打，只靠 CVE 清單排修補順序會漏掉這種。第二，單一登入伺服器被打下之後，TOTP 種子與 SAML 簽章金鑰外洩，等於多因素驗證與聯邦登入一起失效，修補完還要全部換發；這類金鑰放在 HSM 或 Vault 這類集中管理的地方、不要放在應用程式讀得到的資料庫與設定檔，是談金鑰管理時可以用的實例。
- 原文：AI-Assisted Hacker Breaches Apereo CAS（The Hacker News，2026-12-07） https://thehackernews.com/2026/12/ai-assisted-hacker-breaches-apereo-cas.html 。報導全文讀完；CrowdStrike 的原始報告沒有打開。

### SGLang 1.0：LLM 推論服務框架出正式版，路由器改用 Rust 重寫，管理 API 要金鑰

- 類別：新工具與開源專案
- 這是什麼：iThome 2026-12-08 的報導。SGLang 是開源的大型語言模型推論服務框架，這次發布 1.0。
- 原理：
  - 路由器：新的 Rust 路由器 sgl-router 0.1.0 取代原本的 sgl-model-gateway，支援依快取狀況分流（cache-aware routing）；目前還不做 TLS 終結與流量限制。
  - 設定檢查變嚴：以前會自動修正的設定錯誤，現在直接報錯。
  - 安全：更新權重、載入 LoRA 這類管理動作，需要管理用的 API 金鑰。
  - 相容性：1.x 開始有介面相容政策，要移除的介面會先出棄用警告。
  - 其他：實驗性的 Rust HTTP 前端，預設關閉；比 0.5.23 多支援 12 個模型。報導引用專案的說法：2024 年 1 月以來發布超過 150 個版本，跑在數十萬顆 GPU 上。
- 用在哪裡：和我們的產品線沒有直接關係。客戶在 OpenShift 或 RKE2 上自建模型推論時，SGLang 是 vLLM 之外常被拿來比較的選項；1.0 與相容政策代表它開始適合放進需要長期維運的環境。要注意新的路由器還不做 TLS 終結，前面仍要放 Ingress 或 Route 處理憑證。
- 原文：SGLang 1.0 的報導（iThome，2026-12-08） https://www.ithome.com.tw/news/181087 。報導全文讀完；SGLang 的 release notes 沒有打開。
