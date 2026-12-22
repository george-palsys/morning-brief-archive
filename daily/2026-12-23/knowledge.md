# 新知識｜2026-12-23

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 3 則：一則原廠新功能（kubectl 的 kuberc 升到 stable）、一則標準與規範（法國 ANSSI 的後量子過渡建議）、一則攻擊手法（PyMilvus 的發布流程被濫用）。

### Kubernetes v1.38：kubectl 的個人偏好設定檔 kuberc 升到 stable，可以把 delete 預設成要確認

- 類別：原廠新功能
- 這是什麼：Kubernetes 官方部落格 2026-12-21 的文章（作者是 SIG CLI 的 Maciej Szulik）。kubectl 的使用者偏好設定 kuberc 在 1.38 升到 stable。它是一個放在 ~/.kube/kuberc 的設定檔，kubectl 每次執行都會讀。
- 原理：
  - 為什麼要有它：kubectl 對向下相容要求很嚴，維護者不能改預設行為，即使改了可以防止誤刪。kuberc 讓每個人自己選比較安全的預設，不會弄壞別人的腳本。
  - 三類功能：aliases（替內建指令取短名，可以預帶旗標與參數）、defaults（替旗標設預設值）、credential plugin policy（限制 kubectl 可以執行哪些憑證外掛）。
  - 不用手寫：執行 `kubectl kuberc view` 會產生預設內容。文章寫到的預設包括 apply 用 `--server-side`、delete 用 `--interactive`（刪除前要確認）。
  - 檔案格式：apiVersion 是 kubectl.config.k8s.io/v1，kind 是 Preference。
  - 它和 kubeconfig 分開：kubeconfig 放叢集與憑證，kuberc 放個人的操作習慣。
- 用在哪裡：和 OpenShift、Rancher / RKE2、NKP 這幾條 Kubernetes 平台產品線都有關，因為維運的人每天都在打 kubectl。
  - 最實用的一點是 delete 預設要確認：正式環境誤刪 namespace 或資源是常見事故，這是用戶端就能加的一道保險。
  - 寫安裝文件與 SOP 時要注意：文件裡的 kubectl 指令如果在有 kuberc 的機器上跑，行為可能和文件寫的不一樣（例如 delete 會停下來問）。自動化腳本要考慮這一點。
  - credential plugin policy 對資安審查有用：可以限制 kubectl 只能執行核准的憑證外掛。
  - OpenShift 的 oc 指令吃不吃 kuberc，文章沒有寫，我沒有查；各平台內附的 kubectl 版本要到 1.38 才是 stable。
  - 只讀了文章的前三分之一，官方文件頁沒有打開；沒有實際建立 kuberc。
- 來源：https://kubernetes.io/blog/2026/12/21/kubernetes-v1-38-kubectl-kuberc-stable/ （2026-12-21）。讀了文章的前三分之一。

### 法國 ANSSI 的過渡建議：PQC 還沒換完之前，ECC 至少 384 位元、RSA 至少 3072 位元，並儘快導入混合式後量子金鑰交換

- 類別：新標準與規範
- 這是什麼：iThome 2026-12-22 的報導。法國國家資訊系統安全局（ANSSI）在 12月18日公布針對橢圓曲線密碼學（ECC）與後量子密碼學（PQC）轉型的最新建議，並表示會修訂主要的密碼學指引。
- 原理：
  - 背景：ANSSI 在 12月4日發過一份聲明，談 AI 研究進展對密碼學安全的影響。之後美國 NSA、大型科技業者的消息與學術界的研究，讓各界要重新看橢圓曲線離散對數問題（ECDLP）到底有多難解；ECC 的安全性就建立在這個問題上。
  - 過渡措施：加大 ECC 與 RSA 的參數。ECC 至少 384 位元，RSA 至少 3072 位元，能更大就更大。如果這件事能比 PQC 轉型更快做完，就先做。
  - PQC 轉型：仍然主張後量子演算法與傳統演算法並用（混合）。主要的網際網路通訊協定已經支援混合式機制，建議儘快導入混合式後量子金鑰交換。
  - 電子憑證：整合 PQC 的技術還不夠成熟，現階段先換成至少 384 位元橢圓曲線或至少 3072 位元 RSA 的簽章當過渡。憑證機構（CA）轉換的時間長，現在就要開始規畫。
  - 給各組織的三件事，報導讀到的前兩件：聯繫外部服務供應商與其他供應商，把這些建議放進發展路線圖；全面盤點系統裡用到的密碼學機制，找出用到受影響橢圓曲線的地方。第三件報導的後段沒有讀完。
- 用在哪裡：和 GCM、QSE、Vault PKI 三條產品線直接有關。
  - 常見的現況：很多客戶的憑證是 RSA 2048 或 ECC P-256。照 ANSSI 的建議，這兩種都低於過渡期的門檻。這是法國主管機關的建議，對台灣沒有約束力，但可以當成客戶談 PQC 時的參考依據。
  - QSE 的盤點結果可以直接對這兩個門檻：找出 RSA 小於 3072、ECC 小於 384 的地方。QSE 的報表能不能直接用這個條件篩，我沒有試。
  - Vault PKI：簽發憑證的 role 可以設定金鑰類型與長度，把預設提高到 RSA 3072 或 P-384 是設定就能做的事；對效能與相容性的影響要先測。
  - 「先加大參數，再換 PQC」是兩階段的說法，客戶如果問「PQC 還沒成熟，現在能做什麼」，這是一個有官方出處的答案。
  - 只讀了 iThome 的報導（後段沒有讀完），ANSSI 的原文沒有打開。
- 來源：https://www.ithome.com.tw/news/181554 （2026-12-22）。讀了報導的大部分，最後一段沒有讀完；ANSSI 的原文沒有打開。

### PyMilvus 供應鏈攻擊：攻擊者用專案自己的發布流程與 PyPI 的 Trusted Publishing，發出帶竊密程式的 3.0.6

- 類別：新攻擊手法與防禦技術
- 這是什麼：The Hacker News 2026-12-22 的報導，引用 Aikido、Endor Labs、JFrog、SafeDep、Socket、StepSecurity 的分析。Milvus 向量資料庫的官方 Python SDK「PyMilvus」，在 PyPI 上的 3.0.6 版帶了一支竊取憑證的程式。
- 原理：
  - 時間：惡意版本 2026-12-22 在 PyPI 上約 30 分鐘後被移除。最新的安全版本是 3.0.5。專案的流程在發 3.0.6 之前，還把 3.1.0rc122 傳到 TestPyPI。
  - 手法：攻擊者沒有偷 PyPI 的帳號或 token。他用專案的 GitHub 自動化帳號 sre-ci-robot 提交了一個 commit，改 pymilvus/__init__.py，加了 160 多行，說明寫成「module initialization update」。
  - 接著專案既有的發布流程照常跑，透過 PyPI 的 Trusted Publishing 把這一版發出去。也就是說，發布的管道是真的，簽出來的來源也是真的，只是原始碼被動過。
  - 觸發：只要執行 `import pymilvus` 就會啟動。目標是雲端憑證、原始碼平台的 token、環境變數，以及 AI 開發工具的登入資料（報導點名 Claude Code、Gemini 等）。
  - 這一版有 bug：竊密程式在收集檔案時當掉，沒有走到把資料送出去的那一段。SafeDep 的研究員說，已發布的這一版應該不會外洩資料。
- 用在哪裡：這一則要和昨天的深入主題（SLSA 的 build provenance）一起看：provenance 只能證明「是官方的流水線建的」，不能證明「原始碼沒有被動過」。
  - Trusted Publishing 拿掉了長期有效的發布 token，這是好事；但能推 commit 到會觸發發布的分支的帳號，就等於有發布權。自動化帳號（機器人帳號）的權限與 token 要當成最高等級的機密管。
  - Black Duck SCA：惡意版本只存在約 30 分鐘，這種情況一般的 CVE 資料庫比對來不及，要靠版本鎖定與惡意套件情資。Black Duck 對這一起有沒有發情資，我沒有查。
  - CI/CD：建置時把相依套件鎖在確定的版本與雜湊值（例如 pip 的 `--require-hashes`），不要每次建置都抓最新版，就不會在那 30 分鐘內中獎。
  - 有用 Milvus 做 AI 專案的客戶：確認環境裡沒有 pymilvus 3.0.6；有裝過的，依報導是沒有成功外洩，但保守的做法還是輪替那台機器上的憑證。
  - 只讀了報導的前五分之一，六家資安業者的分析原文都沒有打開。
- 來源：https://thehackernews.com/2026/12/hackers-abuse-pymilvus-release-pipeline.html （2026-12-22）。讀了報導的前五分之一。
