# 新知識｜2026-12-18

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 3 則：架構與實務 2 則、新攻擊手法與防禦技術 1 則，今天沒有選到新標準與規範、新工具與開源專案、原廠新功能。第一則和我們代理的 IBM Bob 直接有關。每一則實際讀了原文的哪些部分，寫在該則的最後。今天是星期五，最後面有本週回顧與本週動手題。

### Red Hat：IBM Bob 自己架在 OpenShift 上時，模型可以換成自己用 OpenShift AI 提供的（bring your own model），中間多一層管訂閱與流量的 MaaS gateway

- 類別：架構與實務
- 這是什麼：Red Hat December 17, 2026 的部落格文章，作者 Will Parker。講的是把 IBM Bob（IBM 的 AI 開發助理）自己架在 OpenShift 上，而且不用外部的模型服務，改接自己在 OpenShift AI 上跑的模型。
- 原理：
  - 模型那一側：模型由 OpenShift AI 提供，文章寫用的是 vLLM 與 llm-d 這兩個推論元件。示範用的是 NVIDIA 的 Nemotron 模型。
  - 中間的閘道：文章稱為 MaaS（Models as a Service）gateway，建立在 Red Hat Connectivity Link 上，管三件事：訂閱、API key、流量限制。
  - 請求怎麼走：Bob Shell 或 Bob IDE → IBM Bob gateway → MaaS gateway → 模型。
  - 身分驗證：Bob 出貨時已經帶了預先設定好的 Red Hat build of Keycloak。
  - 需要的東西：有 GPU 節點的 OpenShift 叢集、OpenShift AI、IBM 的 entitlement key。
  - 文章提到部署指引放在一個 GitHub repo，那個 repo 我沒有打開。
- 用在哪裡：Bob 是我們代理的產品，金融業與公部門客戶最常問的就是「程式碼會不會送到外面的模型」。這一篇給了一個原廠寫的答案：模型可以留在客戶自己的叢集裡。
  - 對離線（air-gapped）客戶，這是可以拿來說明的架構。但文章沒有寫離線安裝的步驟，映像與模型檔怎麼搬進去要另外查，不要直接對客戶說「支援離線」。
  - 成本要先講清楚：要有 GPU 節點，還要有 OpenShift AI 的訂閱。GPU 的型號與數量文章有沒有建議，我沒有讀到。
  - 換成自己的模型之後，Bob 各項功能的效果和用原本的模型差多少，文章我讀到的部分沒有數字。POC 時要讓客戶用自己的程式碼實測。
  - 今天沒有實際部署過這個架構。
- 來源：https://www.redhat.com/en/blog/bring-your-own-model-ibm-bob-red-hat-openshift-ai （December 17, 2026）。讀了文章的架構說明與前置需求；部署步驟的細節與文章提到的 GitHub repo 沒有讀。

### Skill rotsquatting：AI agent 的 skill 裡寫著已經不存在的套件名稱、repo 或網域，別人把名字註冊走，agent 就會照著下載

- 類別：新攻擊手法與防禦技術
- 這是什麼：來自 The Hacker News Dec 17, 2026 的報導，引用 Bloom Security 的研究。skill 是給 AI agent 用的一包說明與指令，告訴 agent 某一類工作要怎麼做。Bloom 發現很多公開的 skill 裡引用的套件、GitHub repo 或網域已經被刪掉，或是從來沒有人註冊過；誰先把那個名字註冊走，照著 skill 做事的 agent 就會去下載他的東西。Bloom 把這個手法叫做 skill rotsquatting。
- 原理：
  - 規模：Bloom 在五個 skill 市集（報導點名 LobeHub、skills.sh、agentskill.sh）的 3,526 個 skill 裡找到 3,749 個懸空的引用。
  - 可以被搶註的：2,692 個名稱是現在就註冊得到的，有 5,183 個 skill 引用它們。另外有 337 個 skill 指向同一個已經被刪除的 GitHub 帳號。
  - 報導另外有一組數字：10,185 個 skill 有失效的引用，指向 5,377 個名稱。這一組和上面那一組的統計範圍差在哪裡，我沒有讀清楚。
  - 實測：Bloom 自己把一些名稱註冊下來，放的是無害的佔位套件。結果多家企業（報導寫包含 Fortune 500 的公司）的 agent 來下載，頭 48 小時超過 200,000 次。
  - Bloom 的建議：skill 裡的指令先在乾淨的機器上試過；套件固定到確切的版本或 commit；不要在公開的 skill 裡引用公司內部的套件名稱。
- 用在哪裡：這和 dependency confusion（搶註內部套件名稱）是同一類問題，只是讀指令的從人變成 agent，而 agent 不會懷疑「這個套件怎麼突然出現了」。
  - 客戶開始用 AI coding agent（包含 Bob）並且從外面裝 skill 或外掛時，可以提醒：skill 也是供應鏈的一部分，裝之前要有人看過裡面叫 agent 下載什麼。
  - Black Duck SCA 掃的是專案宣告的相依套件，agent 在執行當下臨時下載的東西不會出現在掃描結果裡；這是我的推論，沒有實測。
  - 離線環境因為連不到公開的套件庫，這個手法打不進來，但 agent 會因為下載失敗而卡住；私有套件庫（Nexus、Artifactory）有設 proxy 到外面的，就和一般環境一樣有風險。
  - 只讀了媒體報導，Bloom 的原始報告沒有打開。
- 來源：https://thehackernews.com/2026/12/ai-agents-at-fortune-500-firms-download.html （Dec 17, 2026）。讀了報導全文；Bloom Security 的原始報告沒有打開。

### CNCF 文章：Spring Boot 4 接 OpenTelemetry 有兩個 starter，都能送 OTLP，但接法與設定屬性不同，不要混用

- 類別：架構與實務
- 這是什麼：CNCF 部落格 2026-12-17 的文章，作者 Aditya Reddy。講 Spring Boot 4 的應用程式要送出 OpenTelemetry 的 trace 與 metric 時，有兩個名字很像的 starter 可以選，以及搬過去時要檢查什麼。
- 原理：
  - 兩個 starter：Spring 自己的 `org.springframework.boot:spring-boot-starter-opentelemetry`，與 OpenTelemetry 社群的 `io.opentelemetry.instrumentation:opentelemetry-spring-boot-starter`。
  - 兩個都能用 OTLP 把資料送出去，但把 instrumentation 接起來的方式不同，設定用的屬性名稱也不同。文章的建議是選一個，不要兩個一起放。
  - 應用程式自己的作業（例如一筆交易的處理），文章建議用 Micrometer 的 Observation 來包，同一段程式就能同時產生 metric 與 trace。
  - metric 的維度（標籤）要有上限，不要放沒有上限的值（例如使用者編號，這個例子是我舉的）。
  - 從舊的做法搬過來時要核對三樣：metric 的名稱、單位、span 的上下層關係有沒有變。名稱或單位變了，原本的儀表板與告警就對不上，這一句是我的推論。
  - 文章建議先接一個 OpenTelemetry Collector 做測試，確認送出來的資料長什麼樣子。
- 用在哪裡：客戶的 Java 應用程式跑在 WebSphere Liberty、JBoss EAP 或 OpenShift 上，要接到 Instana 這類可觀測性平台時，會遇到同一個選擇。
  - 就我的了解 Instana 可以收 OTLP（今天沒有另外查 Instana 的文件）；客戶如果已經裝了 Instana 的 agent 做自動追蹤，又在應用程式裡加 OpenTelemetry 的 starter，同一個請求會不會被追蹤兩次，要在 POC 時實際看。這一點是我的提醒，文章沒有提到 Instana。
  - 文章講的是 Spring Boot 4；客戶多數還在比較舊的 Spring Boot 版本，starter 的名稱與行為不一定相同，回答前先問版本。
  - 今天的本週動手題用的就是這一則。
- 來源：https://www.cncf.io/blog/2026/12/17/instrumenting-spring-boot-4-with-the-opentelemetry-starter-and-micrometer/ （2026-12-17）。讀了文章的前四分之一左右（兩個 starter 的差別與建議），後面的範例程式與設定沒有讀。

## 本週回顧

2026-12-12 到 2026-12-18 這七天的新知識共 30 則，逐則列出：

- Cloudflare 說明怎麼替客戶的網域換密碼學：自己代管的 P-256 憑證在 2027-01-15 前全部重發成 P-384，自己上傳憑證的客戶要在 2027-02-23 前自己換（2026-12-12）
- 用 OpenTelemetry 追蹤多階段的 AI agent 工作流程：每一次嘗試各自一個 span，才看得出「做完了」背後重做了幾次（2026-12-12）
- Red Hat migration toolkit for virtualization 5 正式推出：Hyper-V 的冷遷移有正式支援，另外給 OpenShift Lightspeed 一個 MCP server（2026-12-12）
- Cloudflare 開源自己的 LLM 推論引擎 Infire：用 Rust 寫，定位是參考實作，官方自己說功能落後主流引擎一個世代（2026-12-12）
- Red Hat 的四層修補流程：把「拿到修正」到「正式環境跑著修正而且有紀錄」拆成四個有關卡的階段（2026-12-13）
- Hugging Face Hub 的 SSH 換成後量子：2026-12-09 更換主機金鑰，加入 ML-DSA 混合金鑰與 ML-KEM 混合金鑰交換，同時停掉 SHA-1 的 RSA 簽章（2026-12-13）
- Kueue v0.21 加入 CapacityBuffer admission check（alpha）：用 Karpenter 擴節點的叢集，可以等節點真的準備好才放行批次工作（2026-12-13）
- 可觀測性管線也是攻擊面：遙測資料被動手腳的三條路徑（tail sampling、Prometheus federation、查詢端），以及對應的零信任做法（2026-12-13）
- Red Hat AI 3.6 的 data registry（Technical Preview）：把資料集登記成可以搜尋的目錄，人和 AI agent 用同一個入口找資料（2026-12-14）
- KWOK（Kubernetes WithOut Kubelet）誰在用、怎麼用：用假節點模擬大型叢集，Adobe 拿正式叢集的快照在 CI 裡重播（2026-12-14）
- Cloudflare 說明 Artifacts 怎麼撐到 4,000 萬個 Git repository：每個 repository 是一個內嵌 SQLite 的 Durable Object（2026-12-14）
- GitHub 漏洞獎勵計畫第 12 年：2026 年到 11 月底發出 $967,280，通報量增加 119%，因為 AI 產生的低品質通報而提高收件門檻（2026-12-14）
- Tracebit 的實驗：在雲端環境裡放小遊戲當誘餌，AI 攻擊 agent 會停下來玩，完成的目標少 21%、花的時間從 27.6 分鐘拉長到 74.2 分鐘（2026-12-14）
- Red Hat 的 LLM 自動化紅隊演練（第二篇）：先掃出模型弱在哪裡，再用執行期護欄一層一層擋，並量出擋掉多少（2026-12-15）
- CNCF 文章：六個小模型都會被提示注入騙到，但資料一筆都沒有離開公司，因為擋住它的是叢集的邊界而不是模型（2026-12-15）
- Cloudflare Programmable Flow Protection 正式推出：客戶自己寫 C 程式判斷 UDP 封包要放行還是丟棄，上傳前先用開源的驗證器證明程式不會出事（2026-12-15）
- GitHub Copilot 的 decision models（公開預覽）：專門回答是非、選擇與評分題的模型，一次問最多 32 題，回傳每個答案的機率（2026-12-15）
- 資安院公開用 Claude Code 找自家 API 弱點的做法：四個步驟、三類優先檢查的弱點，先讓 AI 出報告、人確認後才讓它改程式（2026-12-15）
- Bex 供應鏈攻擊：攻擊者把正式環境的機密編碼後印到公開的 GitHub Actions 建置記錄裡，還順手改掉專案自己的記錄遮蔽程式（2026-12-16）
- CNCF 文章：AI agent 的平台不只要擋，還要留下證據；每一層管制點都記錄是誰、依哪條規則、做了什麼決定（2026-12-16）
- CNCF 文章：從 NGINX 的 Ingress controller 換到 Gateway API，先分清楚三個名字很像的專案，被退役的只有 Ingress-NGINX（2026-12-16）
- FIDO 聯盟因應 P-256 的安全疑慮，要加速 Passkey 的後量子密碼學布局，並強調密碼敏捷性（crypto-agility）（2026-12-16）
- GitHub 的 pull request artifacts（公開預覽）：PR 多一個 Artifacts 分頁，人、App 與 agent 可以把分析、截圖比較等證據掛在指定的 commit 上（2026-12-16）
- Redis 兩位工程師的 GitHub 帳號被盜用：15 分鐘內推了 27 個 commit，目標是簽署 Linux 套件的金鑰；問題出在沒有限制分支、也不用核准的 environment（2026-12-17）
- AI-Hulud：會自己複製的惡意程式改寫 Agents.md、Claude.md 這類設定檔，AI coding agent 一開工就中招（2026-12-17）
- Cloudflare Workers 的 federated credential bindings：程式只呼叫 fetch()，OIDC token 與雲端的短期憑證都不經過程式本身（2026-12-17）
- Kubernetes v1.38「The Lotus of the Heart」發布：69 項 enhancement，Pod 層級的資源設定與不重建 Pod 就調整資源進入 Stable（2026-12-17）
- Red Hat：IBM Bob 自己架在 OpenShift 上時，模型可以換成自己用 OpenShift AI 提供的（bring your own model），中間多一層管訂閱與流量的 MaaS gateway（2026-12-18）
- Skill rotsquatting：AI agent 的 skill 裡寫著已經不存在的套件名稱、repo 或網域，別人把名字註冊走，agent 就會照著下載（2026-12-18）
- CNCF 文章：Spring Boot 4 接 OpenTelemetry 有兩個 starter，都能送 OTLP，但接法與設定屬性不同，不要混用（2026-12-18）

## 本週動手題

題目：用一個最小的 Spring Boot 應用程式加一個 OpenTelemetry Collector，親眼看 trace 與 metric 從應用程式送到 Collector 的樣子。對應今天的「Spring Boot 4 接 OpenTelemetry 有兩個 starter」一則。

- 目標：分清楚「應用程式送出 OTLP」與「Collector 收到並印出來」是兩段，之後客戶說「Instana 上看不到資料」時，知道要先查哪一段。
- 需要的環境：一台裝了 JDK 與 Maven 或 Gradle 的機器，加上 podman 或 docker 用來跑 Collector。需要能連網下載相依套件與映像，大約 40 分鐘。離線環境要先把套件與映像準備好。
- 步驟概要：
  - 用 Spring Initializr 產生一個只有 Web 的 Spring Boot 專案，寫一個回傳固定字串的 REST 端點。
  - 在相依套件裡只加文章提到的兩個 starter 其中一個（不要兩個都加），照該 starter 的文件把 OTLP 的送出位址指到本機的 Collector。確切的屬性名稱以該 starter 的官方文件為準，這裡不列，因為兩個 starter 的屬性名稱不同。
  - 寫一份最小的 Collector 設定：receiver 用 otlp，exporter 用 debug（把收到的資料印在 Collector 自己的輸出），用容器把 Collector 跑起來。
  - 啟動應用程式，用 curl 打幾次那個端點。
  - 看 Collector 容器的輸出。
- 預期看到的結果：Collector 的輸出裡出現對應每一次 HTTP 請求的 span，以及一批 metric。把 Collector 停掉再打端點，應用程式本身照常回應，只是資料送不出去；這可以說明可觀測性的管線斷了不會讓服務中斷，但也不會有人馬上發現。
- 出處：兩個 starter 的名稱與「先接一個 Collector 測試」的建議來自上面 CNCF 部落格的文章。Collector 的 otlp receiver 與 debug exporter 是 OpenTelemetry Collector 的一般用法，文章我讀到的部分沒有這份設定；今天沒有實際執行過，動手時以自己機器上的結果為準。
