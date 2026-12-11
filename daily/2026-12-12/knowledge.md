# 新知識｜2026-12-12

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 4 則：架構與實務 2 則、原廠新功能 1 則、新工具與開源專案 1 則，今天沒有讀到新標準與規範、新攻擊手法與防禦技術。每一則實際讀了原文的哪些部分，寫在該則的最後。

### Cloudflare 說明怎麼替客戶的網域換密碼學：自己代管的 P-256 憑證在 2027-01-15 前全部重發成 P-384，自己上傳憑證的客戶要在 2027-02-23 前自己換

- 類別：架構與實務
- 這是什麼：Cloudflare 部落格 2026-12-11 的文章「Ahead of the deadline: How Cloudflare is upgrading your domain's cryptography」。前幾天的晨報寫過 Chrome、Edge 與 Windows 不再信任 P-256 CA 的期限，這一篇是第一份從「代管憑證的服務商」角度寫的實作說明，可以當成客戶盤點自己憑證的對照表。
- 原理：
  - 文章整理的期限：Windows 的信任根計畫在 2027-02-23 起不信任 P-256 的 CA 憑證；Chrome 與 Edge 在 2027-03-15 起拒絕憑證鏈上有 P-256 CA 金鑰的憑證。
  - 一個經過 Cloudflare 的請求有兩段 TLS：訪客到 Cloudflare、Cloudflare 到來源主機（origin）。每一段都要分開看兩件事：加密（金鑰交換）與憑證（簽章）。TLS 記錄層用的對稱式加密本來就不受影響，不用改。
  - 訪客到 Cloudflare 這一段：後量子加密多年前就預設開啟，文章說瀏覽器流量有七成以上已經在用；它只能在 TLS 1.3 上運作，所以要確認沒有把 TLS 1.3 關掉。
  - 憑證的部分：目前沒有任何作業系統或瀏覽器信任公開的後量子憑證，過渡做法是把用 P-256 的 CA 憑證換成 P-384。文章明講 P-384 不是後量子，只是金鑰比較長、多一點安全餘裕。
  - Cloudflare 的做法：憑證鏈上有 P-256 CA 金鑰的代管憑證全部提前重發，不等到期，預定 2027-01-15 完成，超過一億張；憑證自己的金鑰也一起從 P-256 換成 P-384（瀏覽器只要求 CA 金鑰）。
  - 自己上傳憑證的客戶：憑證鏈用到 P-256 CA 的，要在 2027-02-23 前自己重發。
  - P-384 的 ECDSA 簽章比較貴。Cloudflare 替 BoringSSL 寫了 x86-64 與 Arm64 的組合語言最佳化，在 BoringSSL 的 benchmark 裡 P-384 簽章比通用實作快 14 倍，已經送上游審查。
  - Cloudflare 到 origin 這一段：自 2026 年 6 月起支援後量子加密與憑證，但量測顯示多數 origin 還不支援。檢查方式是用 OpenSSL 3.5 以上執行 `openssl s_client -connect origin.example.com:443 -groups X25519MLKEM768 -brief`，輸出有 `Negotiated TLS1.3 group: X25519MLKEM768` 就表示支援。文章提醒 origin 前面所有終結 TLS 的設備（load balancer、WAF）都要一起檢查。
  - origin 的憑證可以先用私有 CA 發的 ML-DSA 憑證，因為兩端都是自己控制的，不需要瀏覽器信任。
- 用在哪裡：和 QSE、GCM、Vault PKI 直接相關。客戶不一定用 Cloudflare，但這篇的盤點方式可以照搬：把每一段 TLS 連線分開，各自問「金鑰交換是不是後量子」與「憑證鏈上有沒有 P-256 的 CA」。對外網站的憑證要在 2027-02-23 前確認 CA 鏈；內部用 Vault PKI 發憑證的，中繼 CA 如果是 P-256 也要排程換。文章裡的 openssl 指令可以直接拿來測客戶的 WebSphere Liberty、JBoss EAP 前面的 httpd 或 F5 支不支援 X25519MLKEM768；這個指令今天沒有實際執行過。
- 來源：https://blog.cloudflare.com/pq-your-domain/ （2026-12-11）。讀了前半段（期限、兩段 TLS、代管憑證重發、BoringSSL）與 origin 檢查那一節；降級攻擊、最低 TLS 版本、Cloudflare Tunnel 與文末的檢查清單沒有讀完。

### 用 OpenTelemetry 追蹤多階段的 AI agent 工作流程：每一次嘗試各自一個 span，才看得出「做完了」背後重做了幾次

- 類別：架構與實務
- 這是什麼：CNCF 部落格 2026-12-11 的教學文，作者是 Atlassian 的 Prasanna Bableshwar。用 OpenTelemetry、OpenTelemetry Collector 與 Jaeger 追蹤一個「規劃、執行、審查」三階段的 coding agent 流程。
- 原理：
  - 要解決的問題：agent 的流程可能把同一件事做了兩次才完成。第一版送審被退回，agent 改完再跑一次測試，最後只回報「complete」，看不出多花的工。
  - 基本概念：一個 span 代表一個有開始與結束時間的操作；一條 trace 用同一個 trace ID 把相關的 span 串起來。
  - 重點是連協調流程的那一層（orchestrator）也要埋，不能只埋模型呼叫，trace 才看得出「審查把流程退回實作」。
  - trace 分三層：整個工作流程、每個階段的每一次嘗試、工具呼叫。各階段是工作流程根 span 底下的兄弟節點，工具呼叫是呼叫它的那個階段的子節點。
  - 每一次嘗試各自一個 span，帶 `agentic.stage.attempt` 屬性。範例裡兩個執行階段的 span 名稱都是 `agentic.stage.execute`，但 span ID 與 attempt 編號不同，可以互相比較。
  - 退回的那一次審查帶 `agentic.review.verdict=bounce`；根 span 上有一個 `agentic.workflow.bounce` 事件，記錄從 review 退回 execute。
  - 資料流向：應用程式用 OTLP/HTTP 送到 Collector 的 4318 port，Collector 批次後用 OTLP/gRPC 送到 Jaeger。中間放 Collector 的好處是換後端不用改應用程式的埋點。
  - 文章自己的提醒：範例的 Jaeger 用記憶體儲存，容器重建資料就沒了；對外的 port 沒有限制在 loopback，也沒有驗證與加密，只適合在信任的開發機上跑。
- 用在哪裡：和 Instana 有關：Instana 可以收 OpenTelemetry 的 trace，客戶開始在內部跑 coding agent 或多步驟的 AI 流程時，這是「怎麼看得見 agent 在做什麼」的一個具體做法。對客戶說明時的重點是每次重試要各自記錄，否則成本與時間都算不準。文章的屬性名稱是作者自己訂的，不是 OpenTelemetry 的正式語意慣例；Instana 對這些自訂屬性的顯示方式今天沒有查。
- 來源：https://www.cncf.io/blog/2026/12/11/how-to-trace-multi-stage-ai-agent-workflows-with-opentelemetry/ （2026-12-11）。讀了前半段（問題、範例流程、Jaeger 的檢視方式、三層結構的開頭）；後面的程式碼細節與失敗路徑沒有讀完。範例程式今天沒有實際執行。

### Red Hat migration toolkit for virtualization 5 正式推出：Hyper-V 的冷遷移有正式支援，另外給 OpenShift Lightspeed 一個 MCP server

- 類別：原廠新功能
- 這是什麼：Red Hat 部落格 2026-12-11 的文章，宣布 migration toolkit for virtualization（MTV）5 正式推出（GA）。MTV 是把其他虛擬化平台上的 VM 搬到 OpenShift Virtualization 的工具。
- 原理：
  - 新增來源平台：Microsoft Hyper-V 的單機與 Windows Server Failover Cluster，Windows 與 Linux 的 VM 都可以搬。這一版只支援冷遷移（VM 要先關機），暖遷移排在之後的版本。
  - 連線方式：MTV 用 Windows Remote Management（WinRM）連 Hyper-V 主機做盤點與協調，透過設定好的 SMB 分享讀來源的 `.vhd` 與 `.vhdx` 磁碟檔。
  - 對應關係：Hyper-V 的虛擬交換器對應到 OpenShift 的網路（pod network 或 Multus 的 network attachment definition），SMB 路徑對應到目的端的 storage class。可以用 OpenShift 網頁主控台的精靈或 CLI 做。
  - 四個步驟：準備 Hyper-V 環境（開 WinRM、把磁碟用 SMB 分享出來、確認帳密、關掉來源 VM）；在 MTV 註冊來源與目的 provider；對應網路與儲存；建立並執行遷移計畫。
  - 實際搬的動作：經 SMB 傳磁碟，用 `virt-v2v` 轉換 VM，在 OpenShift Virtualization 上開機。
  - MTV 專用的 MCP server：讓 OpenShift Lightspeed 可以用對話的方式查遷移進度與 provider 狀態、評估切換時程、找出磁碟傳輸卡住或轉換失敗的原因。
  - 文章另外提到這一版要排除 VMware VDDK 取得受限造成的阻礙。
- 用在哪裡：和我們代理的 OpenShift 直接相關。客戶評估把 VM 搬到 OpenShift Virtualization 時，之前的來源多半是 VMware，現在 Hyper-V 也有正式支援的路徑。提案時要講清楚的限制：只有冷遷移，來源 VM 要停機；需要開 WinRM 與 SMB，金融業客戶的防火牆與稽核要先談。離線環境裡 MTV operator 與相關映像一樣要先鏡像。
- 來源：https://www.redhat.com/en/blog/expanding-your-migration-paths-whats-new-red-hats-migration-toolkit-virtualization-5 （2026-12-11）。讀了 Lightspeed 與 Hyper-V 兩節；後面的評估、驗證與 Day 2 功能沒有讀完；MTV 5 的 release notes 與支援的 OpenShift 版本沒有查。

### Cloudflare 開源自己的 LLM 推論引擎 Infire：用 Rust 寫，定位是參考實作，官方自己說功能落後主流引擎一個世代

- 類別：新工具與開源專案
- 這是什麼：Cloudflare 部落格 2026-12-11 的文章，宣布把自家的推論引擎 Infire 開源，程式碼在 https://github.com/cloudflareresearch/infire 。
- 原理：
  - 推論引擎做的事：把模型權重載入一顆或多顆 GPU、把請求併成批次、管理 KV cache、執行產生輸出 token 的運算。
  - Infire 的出發點：每顆 GPU 的吞吐量拉高，同樣的工作量就可以用比較少的 GPU，而且不犧牲延遲。用 Rust 自己寫，是為了更能掌控批次、記憶體用量與 CUDA kernel。
  - Cloudflare 自己的定位：Infire 在新模型與服務功能的支援上落後其他主流推論引擎一個世代；它是研究專案，現在當成參考實作開源，分享學到的東西。
  - 多 GPU：Llama 4 Scout 是 Infire 第一個要跨多顆 GPU 的模型，要把權重與運算分散到各顆 GPU 並協調資料傳輸。不過 Workers AI 上線的 Llama 4 Scout 並沒有用 Infire。
  - 新模型的差異：Kimi K2.5 與 Llama 4 Scout 都是 mixture of experts，但 Llama 4 每個 token 選一個 expert，Kimi 選好幾個再合併；Kimi K2.5 的注意力機制是 Multi-head Latent Attention，快取的是每個 token 的壓縮 latent 向量，不是完整的 key 與 value。
  - 文章後段講 prefill 與 decode 分離的架構：prefill 通常受限於運算，decode 通常受限於記憶體頻寬，所以把兩個階段放在不同的機器上。
- 用在哪裡：和我們代理的產品沒有直接關係，當背景知識。客戶在 OpenShift 上自建模型服務時，選的通常是 vLLM 這類主流引擎；Infire 官方自己說功能落後，不適合拿來當正式環境的選項。值得讀的是它對「推論引擎到底在做什麼」與「prefill、decode 為什麼要分開」的解釋，和客戶談 GPU 容量規劃時用得到。
- 來源：https://blog.cloudflare.com/open-sourcing-infire/ （2026-12-11）。讀了開頭、新模型支援與 prefill/decode 分離的開頭；效能數字與圖表沒有讀；GitHub 上的程式碼與授權條款沒有打開。

