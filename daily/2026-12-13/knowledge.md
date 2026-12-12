# 新知識｜2026-12-13

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 4 則：架構與實務 2 則、新工具與開源專案 1 則、新攻擊手法與防禦技術 1 則，今天沒有選到原廠新功能、新標準與規範。每一則實際讀了原文的哪些部分，寫在該則的最後。

### Red Hat 的四層修補流程：把「拿到修正」到「正式環境跑著修正而且有紀錄」拆成四個有關卡的階段

- 類別：架構與實務
- 這是什麼：Red Hat 2026-12-11 的部落格文章。主張一張漏洞工單或一個 pull request 不等於修補完成，要等驗證過的修正在正式環境跑起來、而且說得出改了什麼、誰核准、結果如何，風險才算降下來。文章用 Lightwell 與 Red Hat Ansible Automation Platform 兩個產品示範。
- 原理：
  - 第一層，可信任的修正：確認受影響的相依套件，選一個適合應用程式目前鎖定版本的修正。Lightwell 提供的是針對該版本、有簽章的 backport 修正，附來源與保管紀錄、SBOM 與 VEX 資料，不必馬上做大版本升級。
  - 第二層，建置與整合驗證：重新建置、跑相關服務的測試；證據不完整或測試失敗就停下來。Event-Driven Ansible 自動把建置的資訊帶到下一步，不靠人工抄工單編號與 commit。
  - 第三層，受控的正式環境發布：變更單同步寫入 CVE、服務、版本差異、建置網址與測試結果；發布前先做快照或記下服務現況；依原本的發布程序切換流量；政策要求時停下來等人核准；部署後跑健康檢查。
  - 第四層，驗證與證據：健康檢查失敗就自動 rollback 並更新變更單；成功的執行自動產生稽核要的紀錄。
  - 文章說這四層在容器、虛擬機與實體機都適用。
- 用在哪裡：這是原廠的做法介紹，帶有產品推廣，不是標準。對我們有用的是那四層的切法：替客戶寫修補 SOP 或 Runbook 時，可以對照自己的文件有沒有「測試沒過就停」「發布前記下現況」「失敗怎麼 rollback」「留下哪些紀錄」這四類步驟。金融業客戶的變更管理本來就要求核准與稽核紀錄，這個切法容易對得上。Lightwell 不是我們代理的產品。
- 來源：https://www.redhat.com/en/blog/multi-tier-remediation-orchestration-moving-trusted-fixes-production （2026-12-11）。讀了全文；文章連結的示範影片沒有看。

### Hugging Face Hub 的 SSH 換成後量子：2026-12-09 更換主機金鑰，加入 ML-DSA 混合金鑰與 ML-KEM 混合金鑰交換，同時停掉 SHA-1 的 RSA 簽章

- 類別：架構與實務
- 這是什麼：Hugging Face 2026-12-08 的公告（12 月 9 日補了一段修正）。Hub 的三個 SSH 端點 hf.co（Git over SSH）、ssh.hf.space、ssh.hf.jobs 在 2026-12-09 09:00 UTC 更換主機金鑰，新的一組裡包含後量子的主機金鑰。這是一個大型服務實際把 SSH 換到後量子的例子，可以看它怎麼排順序、踩到什麼問題。
- 原理：
  - 金鑰交換：伺服器提供混合式的 `mlkem768x25519-sha256`，2026-12-03 起已經上線。
  - 使用者金鑰：2026-12-07 起可以在帳號設定加入 `ssh-mldsa44-ed25519` 金鑰。原本的 Ed25519、ECDSA、RSA 金鑰照常可用。
  - 同時停掉的舊東西：用 SHA-1 簽的 RSA（`ssh-rsa`）會被拒絕，RSA 金鑰本身不論長度仍可用，OpenSSH 7.2（2016 年）之後的用戶端都改用 SHA-2 簽；DSA（`ssh-dss`）金鑰不再接受。
  - 使用者要做的事：更換後第一次連線會看到「REMOTE HOST IDENTIFICATION HAS CHANGED」。公告的做法是先用 `ssh-keygen -R` 移除三個主機的舊紀錄，再把官方公布的新 known_hosts 內容加進去，然後用 `StrictHostKeyChecking=yes` 連線。
  - 踩到的問題（12 月 9 日補充）：OpenSSH 比 10.6 舊的用戶端不認得 `ssh-mldsa44-ed25519`，把這幾行加進 known_hosts 之後，`ssh-keygen -R` 與 `ssh-keygen -H` 會拒絕整個檔案，連其他主機的紀錄都不能處理。公告改成舊用戶端要跳過這幾行。
  - 只用 HTTPS 或 token 的使用者不受影響。
- 用在哪裡：和 QSE、GCM 的後量子遷移題目有關，可以當作客戶問「實際換的時候會遇到什麼」的例子：換主機金鑰會讓所有用戶端與 CI 跳警告，要事先公布新的指紋；舊版用戶端不認得新演算法時，可能不是單純連不上，而是連帶弄壞既有的設定檔。客戶的 CI/CD 如果用 SSH 從 Hugging Face Hub 拉模型，12 月 9 日之後要更新 known_hosts。
- 來源：https://huggingface.co/blog/ssh-post-quantum （2026-12-08，12 月 9 日補充）。讀了影響範圍、變更內容與本機操作的段落；CI 的設定段落與新的 known_hosts 內容沒有讀完。

### Kueue v0.21 加入 CapacityBuffer admission check（alpha）：用 Karpenter 擴節點的叢集，可以等節點真的準備好才放行批次工作

- 類別：新工具與開源專案
- 這是什麼：Kubernetes 官方部落格 2026-12-08 的文章。Kueue 是 Kubernetes 上排批次與 AI/ML 工作的佇列元件，決定工作什麼時候可以開始；Karpenter 是自動加節點的元件。在這之前 Kueue 沒辦法向 Karpenter 要容量並等它準備好，所以會在節點還不存在時就放行工作。
- 原理：
  - 問題在「配額不是容量」：Kueue 看的是 ClusterQueue 的配額，配額只說一個團隊最多能用多少 CPU 或 GPU，不代表節點現在存在。例子：團隊有 16 顆 GPU 的配額，叢集卻一台 GPU 節點都沒有。
  - 後果：工作被放行後 Pod 一直 Pending，同時佔著配額；分散式訓練更糟，先起來的 worker 在昂貴的加速器上空等其他 worker。
  - Cluster Autoscaler 原本就有對應的做法（ProvisioningRequest admission check），但 Karpenter 沒有實作 ProvisioningRequest。
  - 新做法的流程：Kueue 先保留配額，替工作的 Pod 建立一個 CapacityBuffer；Karpenter 看到後騰出空間、必要時加節點；Karpenter 回報有空間後 Kueue 才放行。超過設定的時間還沒等到，Kueue 釋放配額、把工作放回佇列稍後再試。
  - 需要的版本：Kueue v0.21 以上（裝 alpha API、打開 `CapacityBufferACC` feature gate），Karpenter v1.14 以上（打開它的 alpha CapacityBuffer feature gate）。
  - 設定：一個 `CapacityBufferConfig`（apiVersion `kueue.x-k8s.io/v1alpha1`）列出哪些資源要先等容量（例如 `nvidia.com/gpu`）與 `timeoutSeconds`；不設 `timeoutSeconds` 就會無限期等。
  - 目前的限制：工作的 Pod 建立後 Kueue 就刪掉 CapacityBuffer；各家 autoscaler 回報狀態的方式還不一致。
- 用在哪裡：是 alpha 功能，不適合現在就放進客戶的正式環境。對在 OpenShift 或 RKE2 上規劃 GPU 批次工作的客戶，有用的是「配額不是容量」這個觀念：做 POC 時如果看到工作被放行卻一直 Pending，先分清楚是配額問題還是節點還沒起來。Karpenter 在 OpenShift 上能不能用、怎麼支援，文章沒有提，今天沒有查。
- 來源：https://kubernetes.io/blog/2026/12/08/kueue-karpenter-capacitybuffers/ （2026-12-08）。讀了全文的大部分；文章連結的 Kueue 文件沒有打開，今天沒有實際安裝測試。

### 可觀測性管線也是攻擊面：遙測資料被動手腳的三條路徑（tail sampling、Prometheus federation、查詢端），以及對應的零信任做法

- 類別：新攻擊手法與防禦技術
- 這是什麼：CNCF 部落格 2026-12-09 的文章，整理自 KubeCon + CloudNativeCon North America 2026 的一場演講。主題是大家花很多力氣保護應用程式與網路，卻預設信任流過系統的遙測資料；當 AI 維運 agent 依照指標、日誌、追蹤來判斷原因甚至自動修復，被動過手腳的遙測就能影響它的決定，攻擊者不需要拿到監控後端的權限。
- 原理：
  - 路徑一，tail sampling 注入：OpenTelemetry 的 tail sampling 依錯誤、延遲、屬性決定哪些 trace 要留。遙測在取樣決定之前被改動的話，關鍵的 trace 會被當成不重要而丟掉，事情發生了但證據沒有進到儲存。
  - 路徑二，Prometheus federation：被入侵的 scrape 目標送出的誤導指標與標籤，會沿著互相串接的 Prometheus 傳下去，影響儀表板與告警。可以設定目標位址的 exporter，在存取與網路限制不足時也是風險。
  - 路徑三，查詢端外洩：查詢權限太寬會把遙測裡的憑證、token 與內部細節帶出去。AI agent 經由正常查詢拿到被動過手腳的內容，也可能影響它的自動分析與修復。
  - 對應的做法：OpenTelemetry 端驗證來源、檢查與清理進來的資料；Prometheus 保護 scrape 與 federation 端點、限制 exporter 的存取；用 cert-manager 自動簽發與輪替憑證以支援 mTLS；Kubernetes NetworkPolicy 預設全擋、只開必要的連線；用 Cilium 與 Hubble 看實際的網路流向；用 Falco 偵測執行期的可疑行為。
  - 文章提醒的限制：mTLS 只能確認是誰送的，不能保證送來的內容是對的；只能附加的儲存與雜湊能發現事後竄改，不能證明資料進來時是真的。
  - AI agent 取回的遙測要當成不可信的資料，不是可以照著做的指令。
- 用在哪裡：和 Instana、Turbonomic、Concert 這類依賴遙測資料的產品有關，但文章談的是開源元件的管線，沒有提到這些產品。對我們有用的是檢查清單：客戶的 OpenTelemetry Collector 或 Prometheus 如果接到 Instana，可以問三件事：接收端有沒有驗證來源、federation 與 exporter 端點有沒有限制存取、查詢權限是不是太寬。客戶開始用 AI agent 做自動修復時，這個題目會更常被問到。
- 來源：https://www.cncf.io/blog/2026/12/09/zero-trust-telemetry-stopping-ai-powered-poisoning-attacks-on-observability-pipelines/ （2026-12-09）。讀了全文的大部分；演講錄影與作者附的參考設定沒有打開。

