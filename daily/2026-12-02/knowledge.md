# 新知識｜2026-12-02

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 5 則：架構與實務 2 則、新攻擊手法與防禦技術 1 則、原廠新功能 1 則、新工具與開源專案 1 則。每一則實際讀了原文的哪些部分，寫在該則的最後。今天是星期三，沒有本週回顧與動手題。

### Claude 找到的格密碼量子演算法：加速只在次數 n 變大時出現，ML-KEM 與 ML-DSA 的 n 固定在 256，靠的是增加 rank k

- 類別：新攻擊手法與防禦技術
- 這是什麼：Anthropic 在 2026-11-30 公開四篇格（lattice）問題的理論論文與 Lean 4 形式化證明，結果由內部研究用的 Claude 模型發現。其中第一篇「Galactic quasi-polynomial quantum algorithms for integral and module lattices」提出一個量子演算法，能在 quasi-polynomial 時間內解某些 module lattice 問題，包含部分版本的 Ring-LWE 與 Module-LWE，也就是 ML-KEM（FIPS 203）與 ML-DSA（FIPS 204）安全性所依據的那一類問題。事件經過與各方回應寫在今天的 [AI](ai.md) 段落，這裡只講原理。
- 原理：格密碼分兩種：結構化格（module lattice 屬於這種，效率較好）與非結構化格（效率較差，但可供攻擊利用的途徑可能較少）。獨立審查小組 CIRG 的聲明寫，這個演算法的漸近加速來自利用現行標準所用的那種代數結構；對 rank 為 k、次數為 n 的 power-of-two cyclotomic ring 上的 module lattice，執行時間（忽略多項式因子）是 n 的 poly(k)·log(n) 次方，k 固定時是 n 的 O(log n) 次方。Anthropic 的 GitHub 說明裡，形式化定理寫的時間上界是 2 的 (c·rank⁸·(log₂ n)²) 次方。重點在「加速是漸近的」：它說的是每個結構化元件的次數 n 變大時，量子安全性的成長比原先以為的慢很多。ML-KEM 與 ML-DSA 提高安全等級的方式不是加大 n，而是把 n 固定在 256、增加元件數（rank k），所以套到現行標準上，這個演算法需要的運算量遠高於原本已知的最佳攻擊。CIRG 寫，即使是 2 的 1000 次方個量子運算，也遠低於它攻擊最小參數組 ML-KEM-512 與 ML-DSA-44 的成本，而且這已經是對攻擊者有利的假設；Cloudflare 補充，直接實作至少要數十億個邏輯量子位元，量子電腦破解 RSA 與橢圓曲線的可能性遠早於格密碼。另外幾項結果是反方向的，CIRG 認為它們加強了非結構化格密碼的理論基礎。CIRG 也寫，Anthropic 表示沒有找到對任何主流格密碼系統的古典（非量子）攻擊改進。
- 用在哪裡：跟客戶談 PQC 遷移時，這件事不改變「現在就該開始」的結論，但提醒「換一次就好」的假設不可靠。CIRG 給採用者的三點建議可以直接引用：繼續遷移（延後等於繼續依賴用少得多的量子資源就能破解的現有系統）；各應用選自己撐得住的最高安全等級；用不同數學基礎的演算法組成 hybrid，並把系統設計成單一演算法可以快速替換。對應到我們的產品線：Quantum Safe Explorer 與 Guardium Cryptography Manager 做的密碼盤點，除了記「用了哪個演算法」，也要記到參數組（例如 ML-KEM-512），日後標準有變動才找得到要換的地方；Vault PKI 這類憑證簽發流程，要確認換演算法時不必重寫應用程式。CIRG 另外強烈建議 NIST 等組織優先把不同設計的公鑰密碼系統也標準化，即使犧牲一些效率；NIST 自己對這件事的回應，今天沒有查到。今天讀了 CIRG 聲明全文、Cloudflare 文章全文、Anthropic 在 GitHub 上的說明文件前半；四篇論文本身沒有讀，Anthropic 的公告文章沒有找到網址。
- 原文：CIRG 聲明（CIRG，2026-11-30） https://cirg.org/statements/1/ ；Four papers on lattices: a Lean 4 formalization（Anthropic，GitHub，頁面沒有寫日期） https://github.com/anthropics/formal-math/tree/main/lattices ；Post-quantum cryptography is still safe（Cloudflare，2026-12-01） https://blog.cloudflare.com/pq-is-still-safe/

### Red Hat Enterprise Linux for Amazon EKS：worker node 的作業系統改用 image mode，以 OCI 映像檔發布，由 operator 就地更新

- 類別：原廠新功能
- 這是什麼：Red Hat 在 2026-12-01 預告的新產品，與 AWS 共同開發、共同支援：一個經 AWS 驗證的 RHEL AMI，專門當 Amazon EKS 的 worker node，內含預先調好的 kernel 預設值，SELinux 預設為 enforcing。文章通篇用未來式，結尾寫「未來幾週」會公告上市時間，所以今天還不是正式上市；版本號與價格來源沒有寫。
- 原理：它用 image mode 部署：作業系統本身是一個 OCI 相容的容器映像檔，放在 Red Hat Quay 或 Amazon ECR 這類 registry，節點不再對套件庫跑 `yum`／`dnf update`。同一個映像檔建一次、測一次，整批節點用同一個雜湊值，避免不同時間開機的節點裝到不同版本的相依套件。文章說的 image mode operator for Kubernetes 把「節點應該跑哪個 OS 映像檔」宣告成一個 CRD，每個節點上的 reconciler 比對實際與目標映像檔，不一致時用 cordon、drain、重開機進新映像檔、uncordon 這一串既有機制更新，映像檔的參照可以和應用程式的 manifest 一起放在 Git。更新方式有兩種：照舊換 AMI、輪替節點；或是就地更新，這時 `/var` 底下的內容會保留，預先拉好的容器映像檔、本機 volume 與應用程式快取都還在，回復也只是把映像檔參照改回前一個。生命週期方面，安全修補會 backport 到正在使用的那個 RHEL for EKS minor release，一個 minor release 對應一段連續的 EKS 版本，OS 與 control plane 可以分開升級。
- 用在哪裡：直接用得上的是「公司標準是 RHEL、Kubernetes 用 EKS」的客戶；我們的客戶以地端為主，這種組合不多，所以這則主要是知識：節點 OS 當成映像檔來建、掃描、簽章、發布，和應用程式容器走同一條 CI/CD 與同一套安全工具。客戶問「RHEL 能不能當 EKS 節點、誰支援」時，答案是 Red Hat 與 AWS 已宣布會共同支援，但上市日期還沒公布。文章也提到 UBI 容器跑在這種節點上，從 kernel 到 base image 是同一個支援關係。今天讀了文章全文；image mode operator 的文件沒有讀。
- 原文：Announcing Red Hat Enterprise Linux for Amazon EKS: The container-native approach to node management（Red Hat，2026-12-01） https://www.redhat.com/en/blog/introducing-red-hat-enterprise-linux-amazon-eks-container-native-approach-node-management

### Falco 告警變成 merge request：AI agent 只有唯讀權限，Kyverno CLI 先驗證修補，人決定要不要合併

- 類別：架構與實務
- 這是什麼：CNCF 部落格 2026-11-30 的文章，作者來自 Software Mind。它描述一個做法：Falco 在執行期偵測到可疑行為後，AI agent 分析告警、草擬一份 Kyverno policy 與一份加固過的 workload manifest，最後以 GitLab merge request 交給工程師審查。整合層是一個 Python 服務（FastAPI 與 LangGraph），LLM 用 Azure OpenAI，告警與決策存在 PostgreSQL。
- 原理：設計原則是「AI 提案、確定性的程式驗證、人做決定」，每個決策點都指定負責者。事件可不可疑由 Falco 規則決定，不經 AI；送進模型之前先用程式濾掉平台元件的已知正常行為並去重。模型做分流時，risk 與 confidence 是兩個分開的值，文章的理由是缺少上下文應該降低 confidence，不該降低 risk。只有 risk 至少 0.8、confidence 至少 0.7、不像誤報、而且不在平台 namespace 的告警才會進入修補；同一個 workload 的告警合併成一個事件，一次攻擊只開一個 merge request。agent 草擬的 policy 要先過 Kyverno CLI 對線上叢集的三項檢查：現在的 workload 必須被擋下、加固後的 manifest 必須通過、Deny 模式下不能擋到其他 workload；檢查失敗就把錯誤回給模型，最多三次。agent 的 service account 對叢集是唯讀的，所有變更都走 Git 與原本的部署 pipeline，文章說 Argo CD 或 Flux 這類 pull 式 GitOps 也適用。實測環境是三個節點的叢集與一個故意留有 OS command injection 的服務：Falco 在同一秒發出兩則告警，agent 評的 risk 是 0.98 與 0.99，1 分 45 秒後開出 Deny 模式的 Kyverno policy 與加固 manifest（非 root 使用者、唯讀根檔案系統）。
- 用在哪裡：客戶問「AI 能不能自動處理執行期告警」時，這篇給了一個可以照著畫的分工：哪些決定交給規則、哪些交給模型、哪些一定留給人，以及 agent 不需要叢集寫入權限。我們代理的 NeuVector 也做執行期偵測與准入控制，但文章用的是 Falco 與 Kyverno，沒有提到 NeuVector，做法不能直接套用；「告警、產生政策、先驗證不會誤擋、走 GitOps 合併」這個流程，在 OpenShift 或 Rancher／RKE2 上談執行期防護時可以當參考架構。文章自己寫，讓 agent 不經人核准直接改正式環境還太早。今天讀了架構、決策表、流程八個步驟與實測的前半；實測的後續結果與結論沒有讀完。
- 原文：From runtime alert to merge request: An AI agent that mitigates Kubernetes threats with Falco and Kyverno（CNCF，2026-11-30） https://www.cncf.io/blog/2026/11/30/from-runtime-alert-to-merge-request-an-ai-agent-that-mitigates-kubernetes-threats-with-falco-and-kyverno/

### OpenShell 的三個擴充點與 Policy Prover：agent 可以申請更多權限，形式驗證保證不會超過管理者訂的上限

- 類別：新工具與開源專案
- 這是什麼：OpenShell 是 CNCF Sandbox 專案，用來把 AI agent 關在隔離環境裡執行；2026-11-23 的晨報寫過它在 Kubernetes 上的隔離方式。CNCF 部落格 2026-12-01 這篇由 NVIDIA 的作者寫，新的內容是 OpenShell Extensions（三個擴充點）與 Policy Prover。
- 原理：基本架構沒變：agent 在不受信任的 sandbox 裡，不能直接對外，只能經由中介通道找受信任的 Supervisor；Supervisor 用 kernel 層級的機制限制系統呼叫、依政策檢查網路請求、代為保管憑證並轉送允許的流量，agent 看不到憑證；Gateway 是 control plane，管 sandbox 的生命週期。安全事件用 Open Cybersecurity Schema Framework（OCSF）格式輸出。新的部分有兩塊。第一，政策的「執行」與「驗證」分開：Policy Prover 用形式方法證明一次政策變更不會超過預先訂的權限邊界，所以 agent 可以自己提出放寬政策的申請，Prover 驗證沒有超過上限，auto-approver 才自動核准，上限由管理者訂。第二，三個擴充點：infrastructure driver 把 OpenShell 接到 Kubernetes、VM、Docker 或機密運算環境；gateway interceptor 在建立 sandbox 與更新政策時套用組織規定、拒絕不允許的變更並留稽核紀錄；supervisor middleware 在 agent 執行時檢查請求與回應，可以偵測敏感資料、遮蔽內容或擋下請求。文章列的現有擴充有 Canonical 的 LXD driver、Bedrock Data 的 Agent DLP、1Password 的限時憑證整合、Monad 的遙測匯出。
- 用在哪裡：客戶評估「讓 agent 在內部環境跑」時，這篇把要問的問題列得很清楚：憑證放在哪裡、政策在 agent 外面還是裡面執行、權限放寬由誰核准、紀錄是什麼格式。OCSF 是開放的事件格式，文章寫這些事件可以送進維運者的安全分析工具。和我們產品線沒有直接的整合關係：文章沒有提到 Vault、OpenShift 或 NeuVector，文中點名的憑證整合是 1Password。今天讀了文章全文；Policy Prover 的技術文件與 GitHub 專案沒有打開，Prover 能證明到什麼程度來源沒有寫。
- 原文：Building secure AI agent infrastructure with OpenShell（CNCF，2026-12-01） https://www.cncf.io/blog/2026/12/01/building-secure-ai-agent-infrastructure-with-openshell/

### GitHub 私下通報漏洞的數據：2026 年前八個月 85,520 件，是 2025 全年的 8.4 倍，等待處理的有 40,440 件

- 類別：架構與實務
- 這是什麼：GitHub Blog 2026-11-30 的文章，整理 private vulnerability reporting（PVR）從上線到 2026 年 8 月的彙總數據。PVR 是公開 repository 上讓研究人員私下向維護者通報、討論並修補漏洞的管道，2022 年公開測試、2023 年正式提供。
- 原理：流程是：研究人員送出私下通報，維護者做分流決定（接受或關閉），接受後修補，再發布成 security advisory。文章的數字：2026 年 1 到 8 月共 85,520 件通報，是 2025 全年 10,147 件的 8.4 倍；其中目前標為接受的 21,067 件，已發布成 advisory 的 13,495 件。維護者同期做了 51,257 個分流決定，比過去任何一個完整年度都多，但只占進件量的 59.9%，2024 與 2025 年分別是 73.8% 與 72.9%。等待分流的通報從 2025 年底的 6,256 件（28.5%）增加到 2026 年 8 月底的 40,440 件（37.6%）。通報來源很集中：8 月有 3,850 個通報帳號，前 1% 的通報者送了 29.8% 的通報，前 10% 送了 63.3%；同月 69.1% 的活躍通報者是第一次出現在資料裡。啟用面，到 8 月底有 1,891,639 個符合資格的公開 repository 啟用 PVR，占 2 億多個的 0.9%；星數 10,000 以上的啟用率是 36.8%。由這段期間的 PVR 通報發布的 advisory 全部帶有嚴重度與受影響版本，78.1% 有 CVSS 評分。今天讀到的部分沒有說明通報量暴增的原因。
- 用在哪裡：這組數字對做軟體組成分析的人有一個直接的意思：開源元件的漏洞從「有人通報」到「發布成 advisory」中間有一段，而排在這一段的件數正在變多。Black Duck SCA 這類工具比對的是已公開的漏洞資料，還在維護者手上等分流的通報不會出現在掃描結果裡（這是依文章數字做的推論，文章沒有談掃描工具）。跟客戶說明「掃描結果乾淨不代表沒有漏洞」，以及為什麼元件要持續重掃而不是只在上線前掃一次時，可以引用這組數字。今天讀了文章前半（啟用、通報量、分流的數據）；回應時間、修補、致謝與 advisory 欄位的細節，以及完整報告沒有讀。
- 原文：Private vulnerability reporting is reshaping open source security on GitHub（GitHub，2026-11-30） https://github.blog/security/vulnerability-research/private-vulnerability-reporting-is-reshaping-open-source-security-on-github/
