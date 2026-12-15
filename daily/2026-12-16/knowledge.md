# 新知識｜2026-12-16

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 5 則：新攻擊手法與防禦技術 1 則、架構與實務 2 則、新標準與規範 1 則、原廠新功能 1 則，今天沒有選到新工具與開源專案。每一則實際讀了原文的哪些部分，寫在該則的最後。今天是星期三，沒有本週回顧與動手題。

### Bex 供應鏈攻擊：攻擊者把正式環境的機密編碼後印到公開的 GitHub Actions 建置記錄裡，還順手改掉專案自己的記錄遮蔽程式

- 類別：新攻擊手法與防禦技術
- 這是什麼：來自 The Hacker News Dec 15, 2026 的報導，引用 Socket 與 StepSecurity 的分析。Bex（bex-co/bex）是一個自架的部署平台，GitHub 上約 2,000 顆星、219 個 fork。攻擊者用維護者的身分把惡意 commit 直接推到 main 分支，目標是 CI 流程裡拿得到的正式環境機密。值得學的是它怎麼把機密帶出去。
- 原理：
  - 整個過程約 2.5 小時，分三個階段。
  - 第一階段是最直接的做法：腳本把 runner 的環境變數與正式環境的 kubeconfig 送到一台遠端伺服器。
  - 第二階段完全不對外連線：腳本用 kubectl get secrets 把機密取出來，編碼之後印到公開的 GitHub Actions 建置記錄裡，同時修改專案自己的記錄遮蔽程式（scripts/lib/public_log.py）。公開專案的建置記錄任何人都看得到，所以不需要任何對外連線就能拿走。
  - 第三階段改用 GitHub App 的身分（bex-co[bot]）在短命的分支上推送會傾印機密的 workflow，並用三種編碼方式。報導說這一段很可能沒有成功：執行次數是零，而且正式環境的機密只開放給受保護的 environment。
  - 為什麼遮蔽擋不住：GitHub Actions 的機密遮蔽是比對機密的原始值，機密被編碼（例如 Base64）之後長得不一樣，就不會被遮掉。
  - 研究人員的建議：把建置記錄當成一條資料外流的管道來看（「Treat build logs as an egress channel」）；在 CI 記錄裡搜尋 `EXFILB64::` 這個標記與很長的 Base64 字串。
- 用在哪裡：客戶做 CI/CD 安全時常問「runner 鎖住對外網路就安全了嗎」，這個案例說明不夠：記錄本身就是出口。可以拿來講三件事。
  - 正式環境的機密放在受保護的 environment 裡，並設定要有人核准才能用。這次第三階段就是被這一層擋下來的。
  - main 分支要有保護規則，不能直接推送。這次的惡意 commit 是用維護者身分直接推到 main 的。
  - 公開專案與私有專案的建置記錄可見範圍不同，客戶用的多半是內部的 GitLab 或 Jenkins，記錄不是公開的，風險比這個案例小，但內部誰看得到記錄仍然要管。這一點是我的推論，報導沒有寫。
- 來源：https://thehackernews.com/2026/12/bex-supply-chain-attack-dumps.html （Dec 15, 2026）。讀了報導全文；Socket 與 StepSecurity 的原文沒有打開。

### CNCF 文章：AI agent 的平台不只要擋，還要留下證據；每一層管制點都記錄是誰、依哪條規則、做了什麼決定

- 類別：架構與實務
- 這是什麼：CNCF December 15, 2026 的部落格文章，作者是兩位 CNCF Ambassador。它接續前一篇講的 Safe Operating Model（用一圈一圈的最小權限把 agent 圍起來），這一篇加上一個要求：受監管的產業事後被查時，要答得出是哪個身分做的、它有什麼權限、評估了哪些規則、結果是怎麼被核准的。所以每一圈除了管制，還要產生證據。
- 原理：
  - 為什麼要另外留證據：agent 在執行時才決定要叫哪些工具、順序如何、要不要把工作交給別的 agent，同一個任務每次走的路可能不同。知道它「被允許做什麼」，不等於知道它「實際做了什麼」。
  - 示範的案例是一家虛構的車險公司 Northstar Insurance，跑在 Kubernetes 上：理賠 agent 用 A2A 協定把結算工作交給第二個 agent，結算 agent 透過 MCP 呼叫付款服務。平台允許 agent 自動結算到 €6,000，超過要人核准，超過 €50,000 一律禁止。
  - 身分：用 SPIFFE 與 SPIRE 給每個 agent 工作負載一個可以用密碼學驗證的身分，發的是短效憑證。文章強調 A2A 的 Agent Card 只是說明 agent 會做什麼，不是身分證明。
  - 第一圈（連得到誰）：Linkerd 加 NetworkPolicy。Linkerd 會記錄每一次被拒絕的請求；但預設 CNI 的 NetworkPolicy 是靜靜丟掉封包、不留紀錄，文章說要用有流量可視性的 CNI（例如 Cilium 加 Hubble）才記得到，而且要匯出到長期儲存才能當證據。
  - 第二圈（能做什麼）：用 agentgateway 管模型與 MCP 工具的呼叫，€50,000 的上限在 gateway 擋；自主程度用 OpenFeature 與 flagd 這種功能開關來管，改設定不用重新建置 agent 的映像檔或改提示詞，開關讀不到時退回「每一筆都要人核准」。
  - 每一次政策判斷要記錄：驗證過的呼叫者、要求的操作、適用的規則、當時的自主程度與上限、決定。文章說正式環境還要記政策的版本，因為幾個月後的設定可能已經和當時不一樣。
- 用在哪裡：金融業客戶導入 AI agent 時，稽核一定會問「這筆是誰做的、憑什麼」。這篇提供一個可以照著講的架構，而且用到的元件在 OpenShift、RKE2 上都有對應：NetworkPolicy、service mesh、工作負載身分、政策引擎。最實用的一點是 NetworkPolicy 預設不留拒絕紀錄，要當稽核證據得另外想辦法。限制是：案例是作者自己做的虛構示範，不是正式上線的系統；第三圈之後的內容我沒有讀完。
- 來源：https://www.cncf.io/blog/2026/12/15/the-platform-must-account-for-what-its-agents-do/ （December 15, 2026）。讀了前半段（模型的延伸、案例、身分、第一圈與第二圈）；第三圈之後沒有讀完，示範的程式碼沒有打開。

### CNCF 文章：從 NGINX 的 Ingress controller 換到 Gateway API，先分清楚三個名字很像的專案，被退役的只有 Ingress-NGINX

- 類別：架構與實務
- 這是什麼：CNCF December 14, 2026 的部落格文章，作者任職於 F5（NGINX 的母公司）。Kubernetes 社群建議從 Ingress API 轉到 Gateway API，文章回答一個常見的問題：原本熟悉的 NGINX 知識，換到 NGINX 的 Gateway API 實作（NGINX Gateway Fabric）之後還剩多少能用。
- 原理：
  - 三個專案的差別：Ingress-NGINX（kubernetes/ingress-nginx）由 Kubernetes 社群的 SIG Network 維護，用 Ingress API，已在 2026 年 3 月退役。
  - NGINX Ingress Controller（nginx/kubernetes-ingress）由 NGINX 團隊維護，用 Ingress API 加上自己的 CRD，仍在持續開發與發行。
  - NGINX Gateway Fabric（nginx/nginx-gateway-fabric）由 NGINX 團隊維護，用 Gateway API，仍在持續開發，授權是 Apache 2.0。
  - 最容易搞混的三點：被退役的只有社群維護的 Ingress-NGINX；NGINX Ingress Controller 不是它的後繼者，不是分支也不是改名，兩者是不同的程式碼與維護者；NGINX Ingress Controller 與 NGINX Gateway Fabric 是並存的兩個專案。
  - NGINX Gateway Fabric 的架構分兩部分：control plane 監看 Gateway、HTTPRoute 這些 Gateway API 資源以及 Service 與 Secret，檢查後轉成 NGINX 設定；data plane 就是 NGINX，每一個 Gateway 有自己的一組 NGINX，設定經由 gRPC 連線送過去。
- 用在哪裡：客戶的 Kubernetes 或 RKE2 叢集如果還在用社群的 ingress-nginx，它已經退役，這是要排進計畫的事；常有人把它和 NGINX 自己的 Ingress Controller 當成同一個，這篇的對照可以直接拿來解釋。OpenShift 的客戶預設用的是 OpenShift 自己的 router，不是這三個之一。要注意作者是 F5 的人，文章是在介紹自家的 NGINX Gateway Fabric；Gateway API 還有其他實作，文章沒有比較。後半段（哪些重寫了、AI 推論的流量）我沒有讀完。
- 來源：https://www.cncf.io/blog/2026/12/14/what-carries-over-from-nginx-to-gateway-api-and-what-comes-next/ （December 14, 2026）。讀了三個專案的對照與架構段落；後半段沒有讀完。

### FIDO 聯盟因應 P-256 的安全疑慮，要加速 Passkey 的後量子密碼學布局，並強調密碼敏捷性（crypto-agility）

- 類別：新標準與規範
- 這是什麼：來自 iThome 2026-12-15 的報導。Passkey（通行密鑰）是 FIDO 聯盟推的免密碼登入方式，底層多半用 ECDSA P-256 這種橢圓曲線簽章。P-256 最近出現安全疑慮，FIDO 聯盟出面說明接下來怎麼做。密碼敏捷性的意思是：系統設計成演算法可以換，不用整套重做。
- 原理：
  - 報導寫 Chrome 與 Edge 自 2027 年 3 月起，停止信任採用 ECDSA P-256 金鑰的 CA 憑證。
  - FIDO 聯盟的執行長在 12 月 10 日、技術長 Nishant Kaushik 在 12 月 14 日分別說明：聯盟會加速 Passkey 的後量子密碼學（PQC）布局，並強調密碼敏捷性。
  - 報導也寫，目前沒有證據顯示 P-256 已經被破解。
- 用在哪裡：這和我們的 QSE、GCM 與 Vault PKI 這條線直接有關，客戶接下來很可能會問。
  - 瀏覽器停止信任 P-256 的 CA 憑證如果照報導的時間走，客戶的憑證盤點要多看一欄「金鑰演算法」。QSE 與 GCM 的定位就是把這些找出來。
  - 用 Vault PKI 自己簽憑證的客戶，要看 CA 與發出去的憑證用的是哪一種金鑰。內部 CA 受不受瀏覽器這項政策影響，報導沒有寫，要以 Chrome 與 Edge 的正式公告為準。
  - 我只讀了 iThome 的報導，Chrome、Edge 與 FIDO 聯盟的原始公告都沒有打開；2027 年 3 月這個日期在對客戶講之前要先找原廠公告核對。
- 來源：https://www.ithome.com.tw/news/181339 （2026-12-15）。讀了 iThome 的報導；FIDO 聯盟、Chrome 與 Edge 的原始公告沒有打開。

### GitHub 的 pull request artifacts（公開預覽）：PR 多一個 Artifacts 分頁，人、App 與 agent 可以把分析、截圖比較等證據掛在指定的 commit 上

- 類別：原廠新功能
- 這是什麼：GitHub changelog December 15, 2026 的公告。Artifacts 是掛在 pull request 上的 Markdown 或 HTML 附件。它要解決的問題是：agent 寫的程式越來越多，審查的人需要的是「這個變更做了什麼、驗證過什麼」的證據，而這些東西現在散在很長的留言串裡。
- 原理：
  - Markdown 的 artifact 可以放圖片與影片；HTML 的可以做成能互動的報告。每一個 artifact 可以綁定特定的 commit，看得出它描述的是哪一版。
  - 公告舉的用途：變更前後的畫面比較（桌面與手機並排）、效能分析、架構圖、帶著看程式的導覽、程式審查摘要。Copilot code review 會把它的總覽發成一個 artifact。
  - agent 也可以讀 artifact，用來查回歸問題、建議改進或確認修好了沒有。
  - 發布方式有三種：REST API（`PUT /repos/{owner}/{repo}/pulls/{pr_number}/artifacts/{name}`）、GitHub CLI 的 gh-pr-artifact 擴充（`gh pr-artifact`）、GitHub MCP Server v2.3.0 以後版本的 pull_request_artifacts 功能。也可以用 GitHub Actions 自動發布。
  - 範圍：github.com 上所有人都能用，目前是公開預覽，要先在 Feature Preview 裡打開「Pull Request Artifacts」。
- 用在哪裡：和我們代理的產品沒有直接關係，對我們自己的工作流程有參考價值：晨報網站的 PR 現在把驗證截圖與比對表寫在 PR 描述裡，這個功能就是為這種用途做的。客戶端要注意兩點：這是 github.com 的功能，GitHub Enterprise Server 有沒有，公告沒有寫；HTML 的 artifact 能互動，裡面的內容安全性怎麼管，公告這一段也沒有寫。
- 來源：https://github.blog/changelog/2026-12-15-pull-request-artifacts-public-preview （December 15, 2026）。讀了公告的大部分內容，最後的延伸連結沒有打開；功能沒有實際試。

