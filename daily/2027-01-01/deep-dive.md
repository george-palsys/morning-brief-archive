# 深入主題｜2027-01-01

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

## 3／9 OpenShift 平台（OpenShift、3scale）：從 Red Hat 的年度回顧看 OpenShift 5：虛擬機搬遷、平台內建的安全、AI 代理的管控，為什麼被放在同一個平台講

今天是第二輪的第三篇深入主題，接著昨天的主題線 2，輪到主題線 3。上一次寫這條主題線是 2026-12-23（OLMv0 的角色聚合）。

### 為什麼現在看

- 本主題線的兩個產品今天都沒有新的版本或公告：OpenShift 文件最上面仍是 5.0，Red Hat Product Errata 的篩選結果和昨天相同；3scale 仍是 2.16。所以這篇不寫新消息，寫整理。
- 今天是 1月1日。Red Hat 在 2026-12-18 發了一篇 OpenShift 的年度回顧（作者 Carolyn May 與 Brianna Gault，OpenShift 的產品行銷）。客戶年初排今年的計畫時，常會問「OpenShift 這一年到底多了什麼」，這篇可以當索引。
- 先講清楚這篇文章的性質：它是行銷文章，一半的篇幅是 TrustRadius 上的客戶評語與獎項。下面只取裡面「哪一版加了什麼功能」的部分。每一項功能我都沒有對照產品文件，版本與支援條件以文件為準。

### 核心機制

文章把 2026 年分成三條線。

- 第一條線：虛擬機搬遷與分階段的現代化。
  - 背景：文章寫授權費用上漲與續約的不確定，讓很多團隊重新考慮虛擬機要放在哪裡。
  - 2026 年 3 月：Red Hat 推出 migration advisor，免費，用來評估 VMware 環境，在決定搬之前先找出會卡住的地方。
  - 2026 年 6 月：migration toolkit for virtualization（MTV）2.12 讓 storage copy offload 正式可用（GA），適用於從 VMware vSphere 做的 warm migration。做法是：在支援的組態下，讓儲存設備自己把基礎磁碟的資料直接複製到同一座設備上的目標磁碟區，來源虛擬機在這段期間繼續跑。好處是搬遷網路上的流量變少，搬得比較快。
  - 跨叢集即時遷移（cross-cluster live migration）在 OpenShift Virtualization 4.21.1 正式可用：符合條件、正在執行的虛擬機可以在不同的 OpenShift 叢集之間移動，工作負載不中斷。
  - 文章把現代化分三層，這個分法值得記：平台現代化（虛擬機原封不動搬到以 Kubernetes 為基礎的平台，應用程式不改寫）；營運現代化（改的是管理方式，例如用 OpenShift GitOps 管部署與叢集設定）；應用程式現代化（有業務需要時，才把選定的應用程式改成容器）。
  - 文章舉的例子：Gates 與合作夥伴 Netlabs 把 1,300 多台虛擬機搬到 OpenShift，並把 67 個企業應用程式從虛擬機改成容器（Red Hat 9 月發布的案例）。
- 第二條線：安全做在平台裡。
  - OpenShift 5 加了嚴格的網路政策（strict network policies），用來限制控制平面的暴露面。
  - OpenShift 5 加了後量子密碼，文章寫是為了擋「先蒐集、以後再解密」（harvest now, decrypt later）的攻擊。
  - AI 工作負載的防護：機密運算（confidential computing）延伸到 GPU 記憶體加密，保護執行中的模型權重；用 agent sandbox VM 隔離不受信任的 AI 程式碼；MCP 的防護加上 NeMo 的整合，用來篩檢提示詞注入（prompt injection）；代理要照嚴格的權限執行，並留下稽核紀錄。
  - 文章的論點是：安全做在團隊每天用的平台裡，比另外加一層要管的東西有效。這是 Red Hat 的說法。
- 第三條線：讓 AI 變成可重複、可管控的營運。
  - OpenShift 4.21：比較聰明的 GPU 配置，可以依工作負載的需要（例如可用記憶體）申請硬體，不用手動設定。
  - OpenShift 4.22：自動化的叢集擴縮，文章寫是為了讓雲端基礎設施的成本比較可預測。
  - OpenShift 5：新的 MCP server 與 gateway，讓 AI 代理用受管控的方式連到企業的工具與叢集。
  - OpenShift Lightspeed：協助調查告警、找可能的根本原因、規劃比較安全的升級。

### 和我們產品線的關係

- 先說限制：以下是我的整理，不是 Red Hat 的說法。文章沒有提 3scale，一個字都沒有；這篇對 3scale 沒有新的內容，不硬湊。
- 對 OpenShift 的售前：客戶現在最常見的起點是「VMware 的續約」。文章的三層分法可以直接拿來用：先講平台現代化（虛擬機原封不動搬），不要一開始就講容器化。migration advisor 是免費的評估工具，可以當成 POC 之前的第一步；它實際要什麼權限、產出什麼報告，我沒有用過，也沒有查文件。
- storage copy offload 有條件：文章寫的是「在支援的組態下」、來源與目標在「同一座儲存設備」。客戶的儲存設備在不在支援清單上，要查 MTV 的文件；這一點會直接影響搬遷時程的估算，不能假設一定有。
- 後量子密碼這一項和今天的新知識第一則接得上：NIST 把 P-256 的期限提前到 2027 年底。OpenShift 5 的後量子密碼做到哪一層（控制平面的 TLS、ingress、還是 etcd），文章沒有寫，我也沒有查文件。客戶問「升到 OpenShift 5 是不是就符合新的時程」，答案是不知道，要查。
- 嚴格的網路政策：升級到 OpenShift 5 的客戶要留意，預設變嚴可能擋到原本連得到控制平面的元件（例如監控或備份工具）。這是我從「限制控制平面暴露面」這句話推的，文章沒有寫升級的影響；要看 OpenShift 5 的升級文件。
- 和主題線 5 的容器安全產品（NeuVector）的關係：文章主張安全做在平台裡。這不等於不需要 NeuVector 這類產品；平台內建的是基礎防護，執行期的行為偵測與網路微分段是另一層。這是我的看法。
- MCP server 與 gateway、agent sandbox：和主題線 9（Bob）有關。開發人員用 AI 代理操作叢集時，權限與稽核是客戶資安單位一定會問的；OpenShift 5 這一塊實際怎麼設，我沒有查。
- 我們是代理商：這篇可以用在年初向客戶說明 OpenShift 這一年的方向，以及 POC 範圍的討論。

### 原文

- Red Hat Blog，Red Hat OpenShift year in review: How customers modernized, strengthened, and scaled AI（2026-12-18）：https://www.redhat.com/en/blog/red-hat-openshift-year-review-how-customers-modernized-strengthened-and-scaled-ai

讀了文章全文（約 9,700 字元）。文章連到的各功能公告、MTV 2.12 與 OpenShift 5 的產品文件、兩個客戶案例都沒有打開；沒有實際操作過文中任何一項功能。
