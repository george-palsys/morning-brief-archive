# 深入主題｜2026-12-29

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

## 9／9 可觀測性與 AI 開發（Instana、Turbonomic、Bob）：多個團隊共用一座叢集跑 AI 模型時，RBAC 管不到的三件事，以及怎麼用准入政策補上

今天是第九篇深入主題，接著昨天的主題線 8，輪到主題線 9，九條主題線到今天輪完第一輪。

### 為什麼現在看

- 本主題線近期沒有新消息，這篇寫原理。三個產品今天都沒有新的版本或公告：Instana 的文件站最新仍是 2026-12-18 更新的那一版（build 1.0.329），Turbonomic 文件站仍是 8.21.5，Bob 沒有新消息。
- 選這個題目的原因：這條主題線的後半是「AI 開發」。客戶開始在自己的叢集上跑模型之後，第一個遇到的治理問題就是多個團隊共用昂貴的 GPU 與模型。CNCF 部落格 2026-12-28 剛好有一篇把這個問題拆成三個具體情境的文章。
- 今天的其他段落也指向同一件事：新知識第一則是 AI 閘道被攻擊，CVE 與產品動態裡有 AI 相關函式庫的漏洞。AI 的基礎設施已經是要管的對象。
- 先講清楚：這篇文章沒有提到 Instana、Turbonomic 或 Bob。它講的是 Kubernetes 上的政策控管。和三個產品的對應寫在後面，那是我的整理。

### 核心機制

**一、背景：請求怎麼到模型**

- Gateway API 是 Kubernetes 管對外流量的標準介面。它有一個推論擴充（Gateway API Inference Extension），讓團隊用同一套寫法把流量導到模型。
- 寫法是：一條 `HTTPRoute` 指向一個 `InferencePool`。`InferencePool` 是一組模型伺服器的 Pod，加上一個端點挑選器（endpoint picker），替每個請求挑最適合的 Pod。
- 文章的示範用 NGINX Gateway Fabric（開源的 Gateway API 實作）。文章說這些政策對任何支援 InferencePool 的實作都適用。

**二、問題：RBAC 只回答一個問題**

- 平台團隊給每個團隊自己命名空間的角色，讓他們自己建路由與模型伺服器，不用開單等人處理。
- RBAC 回答的是：這個使用者可不可以在這個命名空間，對這一種物件做這個動作。
- 它管得到「誰可以建 HTTPRoute」，管不到「這條路由把流量送到哪個模型」。它也看不到一個 Deployment 要了哪一種 GPU、費用算誰的。
- 文章的設定：三個命名空間。`models` 歸平台團隊，放一個小模型（llama-8b，用入門的 L4 GPU）與一個大模型（llama-70b，用高階的 H100 GPU）。`team-research` 是進階等級的團隊，可以用所有模型，自己還有一個用內部資料微調的模型。`team-assistant` 是標準等級的客服團隊，只核准用小模型。
- 三個情境的共同點：team-assistant 沒有惡意，只是想讓客戶得到更好的回答，用的都是已經拿到的權限，而 RBAC 每一次都放行。

**三、情境一：跨命名空間分享模型**

- 發生什麼：team-assistant 建一條路由，指向 team-research 那個用內部資料微調的模型。Gateway API 規定跨命名空間引用後端要有 `ReferenceGrant`，所以一開始被擋（狀態是 `RefNotPermitted`）。team-assistant 就去請 team-research 的開發人員建一個 ReferenceGrant，路由通了，客服的客戶開始拿到用內部資料訓練的模型的回答。
- RBAC 為什麼擋不住：team-research 本來就有權在自己的命名空間建 ReferenceGrant，一般的 Service 也是這樣分享的。把權限收掉，每一次分享 Service 都要開單。
- 政策 `restrict-inferencepool-referencegrants`：只看「這個 grant 分享的是不是 InferencePool」。是的話，只有平台管理員群組可以建。Service 照樣可以自己分享。
- 這條規則是單純的 CEL，不需要查叢集裡的其他物件，所以 Kyverno 可以把它轉成 Kubernetes 原生的 ValidatingAdmissionPolicy，由 API server 自己執行。好處是 Kyverno 掛掉時這條規則還在。

**四、情境二：路由改指沒有核准的模型**

- 發生什麼：平台團隊用一個 ReferenceGrant 把自己的模型開放給所有團隊，另外有一張核准清單寫哪個團隊可以用哪個模型。team-assistant 把自己的 HTTPRoute 改一行，llama-8b 換成 llama-70b。所有客服請求都跑到用高階 GPU 的大模型，沒有任何東西去對那張清單。
- RBAC 為什麼擋不住：改自己命名空間的 HTTPRoute 是自助服務本來就允許的。閘道也不知道有核准清單。
- 政策 `restrict-model-access`：核准清單放在 `kyverno` 命名空間的 ConfigMap `model-allowlist`，只有平台團隊能改。政策在准入時用 `resource.Get` 讀這張清單，和路由的後端逐一比對。
- 兩個細節：比對用的是「命名空間／名稱」，不用標籤，因為租戶可以替自己的 pool 貼任何標籤。另外也檢查 `RequestMirror` 的目標，因為鏡射會把每個請求複製一份送到第二個後端。
- 只檢查後端還不夠：所有團隊的路由都掛在同一個閘道監聽器上，而 Gateway API 讓路徑比較長的路由優先。另一個團隊可以掛一條同主機名稱、路徑更長的路由，把別人的流量接走。所以還有第二個政策 `restrict-route-hostnames`，依平台的清單檢查每條路由可以用的主機名稱。

**五、情境三：沒有預算的 GPU 工作負載**

- 發生什麼：team-assistant 乾脆在自己的命名空間用同一份 Helm chart 部署一份大模型。核准清單只管路由，管不到 Deployment。新的模型伺服器要了 H100 GPU，沒有成本中心，GPU 從排上去那一刻就開始花錢，卻沒有人被記帳。
- 政策 `require-cost-center`：每個 InferencePool 與模型伺服器都要有成本中心標籤，工作負載與它的 Pod 範本都要有，因為實際計費的是 Pod。
- 政策 `restrict-gpu-class-by-tier`：只有進階等級的命名空間可以用 H100。等級寫在命名空間的標籤上，那個標籤只有平台團隊能改。

**六、已經存在的違規怎麼辦，以及怎麼上線**

- 准入政策只擋新的請求。已經在叢集裡的違規靠 Kyverno 的背景掃描找出來，寫進 PolicyReport。文章的示範找到 4 筆。
- 情境一那條規則不做背景掃描，因為它判斷的是「誰送出這個請求」，事後掃描時已經沒有這個資訊。
- 文章另外用了 DeletingPolicy 清理違規的物件。細節我沒有照著做，不展開。
- 上線順序：先用 Audit 模式（只記錄、不擋），看報告，確認不會誤擋，再改成 Deny。

**七、文章自己寫的限制**

- GPU 是模擬的，沒有真的在 H100 上跑。
- 五條政策裡只有情境一那一條能轉成原生的 ValidatingAdmissionPolicy；其他幾條要讀 ConfigMap 或命名空間標籤，Kyverno 不在時就不會執行。
- 示範環境在 nginx/nginx-demos 的 `nginx-gateway-fabric/inference-governance-with-kyverno`，需要 Docker、make、git 與 kind。我沒有執行。

### 和我們產品線的關係

- 先說限制：以下三點都是我的對應。文章沒有提這三個產品，我今天也沒有查它們的文件來確認功能。
- Turbonomic：情境三講的是「誰用了哪一種 GPU、費用算誰的」。文章的做法是在准入時擋；Turbonomic 的角色是事後看資源用量與成本。兩者是前後段的關係。Turbonomic 目前對 GPU 工作負載支援到什麼程度，今天沒有查。
- Instana：政策擋下或放行之後，模型伺服器實際的延遲與錯誤率要靠可觀測性工具看。Instana 對 Gateway API 推論擴充有沒有現成的支援，今天沒有查。
- Bob：Bob 是 AI 寫程式助理，和這篇的關係比較間接。寫 Kyverno 政策這類 YAML 與 CEL 是 AI 助理常被拿來做的事；政策寫錯會誤擋正式流量，所以文章的「先 Audit 再 Deny」同樣適用在 AI 產生的政策上。
- OpenShift 與 RKE2（不在這條主題線，但客戶會問）：兩個平台都能裝 Kyverno，也都有 Kubernetes 原生的 ValidatingAdmissionPolicy。Gateway API 推論擴充在這兩個平台上的支援狀況，今天沒有查。
- 我們是代理商：這份內容可以用在 POC 的測試項目，例如「標準等級的團隊能不能把路由指到沒有核准的模型」。要不要導入、政策怎麼訂，由客戶決定。

### 原文

- CNCF 部落格，Policy as code for multi-tenant AI inference with Kyverno and the Gateway API（2026-12-28）：https://www.cncf.io/blog/2026/12/28/policy-as-code-for-multi-tenant-ai-inference-with-kyverno-and-the-gateway-api/

讀了文章。Kyverno、Gateway API 推論擴充、NGINX Gateway Fabric 的文件都沒有打開，示範環境沒有執行。作者任職於 F5，NGINX Gateway Fabric 是 F5 的專案，文章選用它當示範要放在這個前提下看。
