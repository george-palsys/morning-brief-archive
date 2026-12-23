# 新知識｜2026-12-24

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 3 則：兩則原廠新功能（GitHub Apps 用工作流程身分換短期 token、Kubernetes v1.38 的 seccomp 設定檔走 OCI registry），一則標準與規範方向（Intel 的後量子密碼時程）。

### GitHub Apps 可以用工作流程身分換短期 token，不必再存 App 私鑰（公開預覽）

- 類別：原廠新功能
- 這是什麼：GitHub 在 12月18日宣布 GitHub Apps 的 workload identity federation 進入公開預覽：GitHub Actions 的工作流程用自己的 OIDC 身分，直接向 GitHub 換一個短期的 installation token，不需要把 GitHub App 的私鑰存成 secret。
- 原理：
  - 以前的做法：工作流程要跨儲存庫存取（例如從 A 儲存庫去改 B 儲存庫）時，通常建一個 GitHub App，把 App 的私鑰存在 Actions 的 secret 裡，執行時用私鑰換 token。私鑰是長期有效的，外洩就能冒用 App。
  - 新的做法：在 App 上設定信任政策（trust policy），寫明哪個儲存庫、哪個工作流程檔、哪個分支或事件可以換 token。工作流程執行時，GitHub 發的 OIDC token 符合政策，就換到短期的 installation token。
  - 工具：官方產生 token 的 action 要 3.5.0 以上，改成帶 App 的 client ID，不帶私鑰。
  - 預覽期的限制：只支援組織擁有、而且只給組織自己用的私有 App；每個 App 最多 10 條信任政策。
  - 要注意的一點：換到的 installation token 預設帶 App 的全部權限，除非換的時候另外指定縮小範圍。
- 用在哪裡：這是「不要存長期金鑰」在 CI/CD 的又一個例子。
  - 對用 GitHub Actions 的客戶：跨儲存庫的自動化（例如 GitOps 的設定庫、共用的工作流程）可以少存一把私鑰。
  - 和 Vault 的關係：Vault 的 JWT/OIDC 登入也是同一個思路，工作流程拿 OIDC 身分去換短期憑證。介紹 Vault 搭配 CI/CD 時，可以拿這個當原廠自己也往這個方向走的例子。
  - 預覽功能，條件與限制可能再改；我沒有實際設定過。
  - 讀的是 iThome 的報導，GitHub 的公告原文沒有打開。
- 來源：https://www.ithome.com.tw/news/181619 （2026-12-23）。讀了報導；GitHub 的公告原文沒有打開。

### Kubernetes v1.38：Seccomp 設定檔可以從 OCI registry 拉（alpha）

- 類別：原廠新功能
- 這是什麼：Kubernetes 部落格 2026-12-22 的文章。v1.38 新增 alpha 功能：Pod 的 seccomp 設定檔（限制容器能呼叫哪些系統呼叫的清單）可以像映像一樣放在 OCI registry，由節點上的容器執行環境拉下來用。功能開關是 SecurityProfileOCI。
- 原理：
  - 以前的問題：自訂的 seccomp 設定檔（type: Localhost）要事先放到每一台節點的磁碟上，節點多了很難管，也沒有版本。
  - 新的寫法：`seccompProfile.type: OCI`，用 `oci.ref` 指到 registry 裡的設定檔，並且用 digest 固定版本。
  - 怎麼拉：kubelet 透過 CRI 的新呼叫 PullSecurityProfile，請容器執行環境去拉。
  - 只能更嚴格：拉下來的設定檔會和基礎設定檔取交集，所以結果只會比基礎更嚴，不會放寬。基礎設定檔用 `oci.baseProfile` 指定，可以是 Localhost 或 RuntimeDefault。
  - 支援情況：CRI-O 從 v1.38 開始支援；containerd 還在做。
  - 看得到的訊號：新的事件 SecurityProfilePulled、SecurityProfilePullFailed、SecurityProfileRejected。排程器用 Node Declared Features 避開不支援的節點。
- 用在哪裡：對要管很多叢集的客戶，這是把「安全設定檔」當成製品來管的開始。
  - OpenShift 用的是 CRI-O，是最先支援的執行環境；但 alpha 功能在 OpenShift 上預設不會開，什麼時候進到 OpenShift 的版本我沒有查。
  - RKE2 與 NKP 用 containerd，要等 containerd 支援。
  - 和 NeuVector 的關係：NeuVector 在執行期擋行為，seccomp 是核心層的系統呼叫過濾，兩者是不同層的防護，可以並用。
  - 和今天產品動態的 Dirty Wrap 有關：這一類核心漏洞，縮小容器能用的系統呼叫是常見的減災方向；這個漏洞能不能用 seccomp 擋，我沒有查，不能這樣對客戶說。
  - 讀了文章的前半；後面的範例與限制沒有讀完。
- 來源：https://kubernetes.io/blog/2026/12/22/kubernetes-v1-38-seccomp-profiles-from-oci-registries-alpha/ （2026-12-22）。讀了文章的前半。

### Intel 公布自家產品的後量子密碼時程：Xeon 6 已用在韌體驗證與記憶體加密，2030 年所有新平台都要有

- 類別：新標準與規範
- 這是什麼：iThome 2026-12-23 的報導。Intel 說明自家處理器導入後量子密碼（PQC）的進度與時程：伺服器處理器 Xeon 6 已經把 PQC 用在韌體簽章的驗證與記憶體加密，目標是 2030 年以前所有新平台都整合完成。
- 原理：
  - 已經做的：Xeon 6 用 PQC 做韌體簽章驗證（開機時確認韌體沒被改過）與記憶體加密。
  - 接下來：下一代伺服器處理器 Diamond Rapids 會擴大範圍；個人電腦的 Core Ultra Series 3 與 Series 4 也在時程裡。
  - 目標：2030 年以前，所有新平台都整合 PQC。
  - 效能：PQC 的運算用處理器既有的 AVX2、AVX-512、AES-NI 指令集與 QAT 加速器來加速。
- 用在哪裡：對談 PQC 的客戶，這是「硬體這一層什麼時候準備好」的參考點。
  - 和 GCM、QSE 的關係：QSE 盤點的是應用程式與網路裡用到的密碼演算法，GCM 管金鑰與憑證；韌體與硬體這一層不在它們的範圍，但客戶規劃時程時會一起問。
  - 2030 這個年份和各國主管機關的 PQC 過渡時程接近，可以放進同一張時程表對照；這是我的觀察，報導沒有這樣寫。
  - 採購新伺服器的客戶可以問供應商：韌體驗證用的是哪一種演算法。
  - 只讀了 iThome 的報導，Intel 的原文沒有打開；用的是哪幾個演算法我沒有記下來，不寫。
- 來源：https://www.ithome.com.tw/news/181612 （2026-12-23）。讀了報導；Intel 的原文沒有打開。
