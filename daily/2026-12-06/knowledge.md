# 新知識｜2026-12-06

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 5 則：新標準與規範 1 則、新工具與開源專案 1 則、原廠新功能 1 則、新攻擊手法與防禦技術 1 則、架構與實務 1 則。每一則實際讀了原文的哪些部分，寫在該則的最後。今天是星期日，沒有本週回顧與動手題。

### Chrome 預定 2027-03-15 起不再信任用 ECDSA P-256 金鑰的 CA：看的是憑證鏈上每一張 CA 憑證的金鑰，不是網站自己的金鑰

- 類別：新標準與規範
- 這是什麼：The Hacker News 在 2026-12-05 報導，Google 在 12-04 公布 Chrome 的計畫：從 2027 年 3 月 15 日起，憑證鏈裡只要有一把 CA 金鑰用的是 ECDSA P-256（secp256r1），Chrome 就不再信任，使用者會看到整頁的警告。報導引用公告的原文是「stop trusting Certification Authority (CA) keys using ECDSA P-256 (secp256r1)」。這是 12-02 起後量子密碼一連串事件的後續，但報導寫 Chrome 的公告沒有提到美國政府的警告，只說因為急迫性升高而加快後量子的工作，並且表示目前沒有針對 P-256 的實際攻擊。
- 原理：
  - 一張網站憑證要被瀏覽器信任，靠的是一條鏈：網站憑證由中繼 CA 簽，中繼 CA 由根 CA 簽。每一層都有自己的金鑰與演算法，彼此可以不同。
  - 這次的規則看的是「鏈上的 CA 金鑰」。網站自己的金鑰用 P-256 不會觸發；反過來，網站金鑰與根 CA 都不是 P-256，只要中間有一張中繼 CA 是 P-256，一樣會被擋。報導舉的例子是 Google Trust Services 的 WE1 中繼 CA：它的金鑰是 P-256，上面的根用的是 P-384。所以要檢查的是整條鏈的每一張憑證，只看根或只看網站金鑰都不夠。
  - 影響面：報導引用憑證透明度查詢服務 ctlogs.dev 的統計，2026 年 11 月新簽發的 TLS 憑證有 6.293 億張，其中 1.732 億張（27.5%）由金鑰是 P-256 的 64 個簽發 CA 簽出。這個數字算的是憑證張數、不是網站數，只算一個月的新簽發，而且只看直接簽發的那一層，該服務自己說是下限。簽發量大的有 Google Trust Services、ZeroSSL、SSL.com 與 Sectigo。
  - 另外兩件建議的事是分開的工作，不能代替換鏈：把網站自己的伺服器金鑰從 P-256 換掉，以及啟用混合式金鑰交換 X25519MLKEM768 來保護連線內容。
  - 其他單位的動作（都出自同一篇報導）：Google Trust Services 改以鏈到 GTS R1 的 RSA 憑證為預設；Let's Encrypt 的 ECDSA 根與中繼用的是 384 位元金鑰，並建議 ACME 用戶端新憑證預設用 384 位元 ECDSA 與 3072 位元 RSA；Mozilla 沒有宣布自己的不信任日期。長期的解法是新的憑證格式 Merkle Tree Certificates（MTC），但趕 3 月的期限不需要它。
  - 公告沒有寫的：哪些 Chrome 版本與平台會執行、警告能不能略過、企業有沒有例外、期限之前簽發的憑證怎麼算。
- 用在哪裡：和 Vault PKI、Guardium Cryptography Manager、Quantum Safe Explorer 直接相關，OpenShift 與 Rancher 的對外 ingress 憑證、JBCS httpd 與 WebSphere Liberty 前面掛的憑證也都在範圍內。客戶對外網站現在就可以做的是把每個站台的整條憑證鏈拉出來，逐張看 CA 憑證的金鑰演算法與曲線（例如 `openssl s_client -connect <主機>:443 -showcerts` 取得整條鏈，再用 `openssl x509 -noout -text` 逐張看 Public Key Algorithm 與曲線名稱）；這正是 GCM 與 QSE 做密碼盤點時該多列的一欄。要分清楚的一點：報導講的是公開受信任的 CA 與一般網站，企業自己用 Vault PKI 建的內部 CA（由管理者自行加進信任清單的那種）算不算在內，報導沒有寫，Chrome 的公告原文今天也沒有打開，不能對客戶說內部 CA 不受影響或一定受影響。可以先做的是查出內部的根與中繼 CA 有沒有用 P-256，有的話把換發排進計畫。
- 原文：Google Chrome to Distrust P-256 CA Keys in March 2027 Amid Growing Cryptography Concerns（The Hacker News，2026-12-05） https://thehackernews.com/2026/12/google-chrome-to-distrust-p-256-ca-keys.html 。全文讀完。Chrome 的公告原文、ctlogs.dev 的統計、Google Trust Services 的事件通知、Mozilla 與 Let's Encrypt 的文章都沒有打開，以上內容都是這篇報導的轉述；括號裡的 openssl 指令是我們加的檢查方式，報導沒有寫。

### AWS Credential Daemon（credsd）開源：AWS CLI 的長期憑證不再以明文放在 `~/.aws/`，改由本機的背景服務用硬體保護的金鑰封存，只發短效的 session

- 類別：新工具與開源專案
- 這是什麼：AWS 在 2026-12-04 的 Security Blog 宣布開源 AWS Credential Daemon（credsd），同時在 AWS CLI 提供 preview 的整合，也支援本機的 AI coding agent 與 Strands Box（執行 agent 用的沙箱）。
- 原理：
  - 要解的問題：AWS CLI 與 SDK 一直把靜態 access key、SSO token、session 快取以明文寫在 `~/.aws/` 底下，只靠作業系統的檔案權限隔開不同的使用者。同一個使用者帳號底下跑的 AI agent，作業系統分不出它和本人，所以它拿得到本人所有的憑證；文章並提到延長登入 session 現在最長可以設到 90 天。文章列了三個風險：agent 拿到的權限遠超過手上這件工作需要的；agent 會讀不受信任的內容，可能被 prompt injection 騙去濫用或外洩憑證；明文檔案被複製走就能重複使用。
  - 做法：credsd 是本機的背景服務。長期的 refresh token、簽章金鑰與靜態 IAM access key 交給它，用機器的安全硬體或 keychain 持有的金鑰加密存放，檔案被複製走也不能用。需要時由它在背景更新 session，發出短效憑證；文章寫，不論憑證來源是哪一種，從 daemon 拿回來的一定是 session，不會是長期憑證。靜態 access key 封存後，是由 daemon 向 AWS STS 換 GetSessionToken 的臨時憑證。
  - 稽核：每一次索取憑證都在本機留紀錄，包含核心回報的 uid、process ID 與執行檔路徑。
  - 使用方式不變：照常用 `aws login` 與 `aws configure`；第一次登入時 CLI 問一次要不要把 session 交給 credsd 封存。安裝指令是 `aws configure credential-daemon install`。profile 裡只剩 `credential_storage = daemon` 與 `credential_daemon = <名稱>` 兩個不是機密的設定。preview 期間，其他 SDK 與工具用 `credential_process` 的 profile 接上來。
  - 文章自己講明的限制：只封存憑證，擋的是「從硬碟讀走長期憑證」；agent 如果直接以本人的身分執行、沒有隔離，還是可以向 CLI 或 SDK 要到短效憑證，用本人完整的權限做事。要再往下擋，要搭配沙箱：Strands Box 的對外閘道向 credsd 要短效 session，在請求離開沙箱時才簽章（SigV4），沙箱裡的 agent 只看得到假的金鑰。
  - preview 的範圍：macOS 與 Linux；`aws login` 與新 profile 的 `aws configure` 已經可用，`aws sso login` 與整批搬移的 `aws configure migrate-credentials` 寫的是 coming soon。
- 用在哪裡：和 Vault、CI/CD 與 Bob 這幾條線的話題相關，但它是 AWS 自己的工具，不在我們代理的產品裡。可以用在兩個地方：第一，客戶開始讓工程師在筆電上跑 AI coding agent（包含 Bob）時，「開發機上的明文憑證」是一定會被問到的風險，這篇把風險與解法講得很完整，可以當說明材料；同樣的道理也適用在 `~/.kube/config`、Vault token 這些放在家目錄的憑證，不過那些不在 credsd 的範圍內，文章沒有提。第二，文章的思路和 Vault 的動態憑證一樣：長期憑證不落地，用的時候才發短效的。Windows 有沒有支援，文章讀到的部分只寫 macOS 與 Linux。
- 原文：Introducing AWS Credential Daemon（AWS Security Blog，2026-12-04） https://aws.amazon.com/blogs/security/introducing-aws-credential-daemon/ 。讀了前半到 Strands Box 整合的開頭（約全文的六成）；後面的沙箱設定範例、preview 範圍與限制的完整清單沒有讀完。

### Gemini API 可以在對話中途更換 system instruction 與工具，而且不讓 prompt cache 失效（preview）

- 類別：原廠新功能
- 這是什麼：Google 在 2026-12-03 宣布，Gemini API 的 Interactions API 新增 `system_input` 這種步驟，目前是 preview。應用程式可以在任何一輪對話前面插入新的系統指示或工具異動。
- 原理：
  - 背景：長時間執行的 agent 會跑幾十到幾百輪，中途規則、權限與可用的工具會變。過去只有兩種做法，各有缺點。一是把新規則放在使用者訊息裡，這樣不會動到快取，但它的權重不如最上層的 system instruction，使用者也可以模仿這種寫法；二是直接改寫 system instruction 或工具清單，這會讓 prompt cache 失效，模型要重新處理整段對話，成本與延遲都增加。
  - 為什麼會失效：prompt cache 靠的是「前面的 token 完全一樣」。system instruction 與工具宣告都在 prompt 的最前面，一改，後面全部對不上。
  - 新做法：`system_input` 是附加在目前這一輪的邊界上，前面的 token 都沒有變，所以快取可以繼續用。文章寫它和最上層的 system instruction 有同樣的權威，優先於使用者訊息；之後整個 session 都有效；和先前的指示衝突時，模型以較新的為準。
  - 用法：呼叫時在 `previous_interaction_id` 帶上一輪的 ID，把 `system_input` 放在 `user_input` 的正前面，每一輪只能有一個；最上層的 `system_instruction` 與工具清單要保持不變。工具用 `added_tools` 與 `removed_tools` 增減，同一步驟裡先處理移除、再處理新增，所以可以原地換掉一個工具的定義。目前只支援 function tool，不支援 MCP server 的工具。
  - 稽核：把一輪對話取回來時，每個 `system_input` 會照順序和 `user_input`、`model_output` 排在一起。文章舉的例子是中途送進「正式環境凍結部署，只建議唯讀的診斷，不允許再上版」。
- 用在哪裡：和我們的產品線沒有直接關係，是做 agent 應用的人會用到的 API 設計。值得知道的原因有兩個。第一，它把「誰說的話算數」做成 API 的結構：系統指示有獨立的通道，不和使用者輸入混在一起，這是防 prompt injection 的基本做法，客戶評估任何 agent 平台時都可以問「中途改規則走的是哪一個通道」。第二，文章的例子（部署凍結時把寫入類的工具拿掉）就是 CI/CD 與維運 agent 的實際情境：權限要能在執行中收回，而且收回的動作要留在紀錄裡。其他廠商的 API 有沒有對應的功能，今天沒有查。
- 原文：Mid-conversation system instructions in the Gemini API（Google，2026-12-03） https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-mid-conversation-updates/ 。讀了前半到工具異動的說明；程式碼範例與最後的限制說明沒有讀完。

### CRI-O 不再支援「還原單一容器」：checkpoint 裡存的是行程當時的權限，還原時不會照目的地 Pod 的安全設定重新套用

- 類別：新攻擊手法與防禦技術
- 這是什麼：CRI-O 專案在 2026-12-04 的 CNCF 部落格說明：容器層級的還原（container-level restore）在所有仍支援的 CRI-O 版本都不再支援；建立 checkpoint 仍然支援。CRI-O 是 Kubernetes 在每個節點上用來跑容器的 runtime，OpenShift 用的就是它。
- 原理：
  - 兩個動作：checkpoint 是把執行中容器的狀態（行程的記憶體與執行狀態）存成一個封存檔，授權的使用者可以透過 kubelet 的 checkpoint API 要求；restore 是用這個封存檔把行程重建出來，從存檔的那一刻繼續跑。底層用的是 CRIU（Checkpoint/Restore In Userspace）。
  - 在 Kubernetes 裡怎麼還原：把封存檔包成一個帶特殊 annotation 的容器映像，寫在 Pod 的 image 欄位。CRI-O 認出這是 checkpoint 映像，就還原行程而不是正常啟動。也就是說，它走的是一般「建立容器」的路，沒有專用的還原 API。
  - 問題在哪：一般的映像只提供檔案系統與設定，行程是新啟動的，會套用 Pod 宣告的安全設定。checkpoint 還多了序列化的執行狀態：行程記憶體、暫存器、開著的資源與安全屬性。還原時重建的是「存檔裡的」憑證（credentials）、Linux capabilities 與 seccomp 狀態，不是目的地容器要求的 security context。結果是一個在 Kubernetes 設定上看起來受限制的工作負載，實際上帶著設定沒有允許的權限在跑。
  - 為什麼不修而是停止支援：CRIU 的安全模型本來就明寫「交給它的映像檔必須是可信任的」，真實性、完整性與機密性由整合它的 runtime 或調度系統負責。CRI-O 現有的整合走一般映像的流程，無法確認 checkpoint 是誰做的、有沒有被改過、裡面存的權限在目的地是不是被允許。文章說這不是 CRIU 的漏洞，是 CRI-O 的整合守不住這條信任邊界；光叫使用者「只還原可信任的映像」不算是可以強制執行的邊界。
  - 設定：`[crio.checkpoint_restore]` 區段的 `container_level_enabled` 有三個值。`checkpoint_only` 是預設值，只能建立 checkpoint、不能還原；`checkpoint_restore` 兩者都開；`none` 兩者都關。這個設定與預設值是在 CRI-O 1.35.9、1.36.6、1.37.0 加入的。1.35 與 1.36 分支更早的修補版，只要節點上有裝 CRIU，還原預設是開的。舊的 `enable_criu_support = false` 也會把兩者都關掉。文章提醒：設定檔、命令列參數或發行版自己的設定都可能蓋掉預設值，要看每個節點實際生效的設定；找不到 `criu` 執行檔時，CRI-O 會直接停用這個功能。
  - 之後：只發生在這個不支援功能裡的問題，CRI-O 不再當成漏洞處理；能繞過「已停用」而走到還原的問題仍然算。專案正在做 Pod 層級的 checkpoint 與還原（KEP-5823），要有明確的授權、保護 checkpoint 檔案、驗證還原後的工作負載符合被授權的設定，目前還不是支援的功能。
- 用在哪裡：和 OpenShift 直接相關，因為 OpenShift 節點的 container runtime 是 CRI-O。兩件事要分開說。第一，可以學到的觀念：Pod 的 security context、SCC、admission policy 這些管控檢查的都是「宣告的設定」，前提是行程從頭啟動；從記憶體狀態還原的行程不走這條路。客戶如果在評估用 checkpoint 做 live migration 或加快啟動，這是要先知道的限制；用 checkpoint 做鑑識分析不受影響。第二，還沒有確認的事：OpenShift 各版本內含的 CRI-O 是不是已經帶 `checkpoint_only` 這個預設、節點上有沒有裝 CRIU、Red Hat 對這個功能的支援立場，今天都沒有查 Red Hat 的文件，不能對客戶說 OpenShift 受影響或不受影響。文章提到的兩份 CRI-O 安全公告（security context 繞過與 checkpoint 寫檔）也沒有打開，沒有 CVE 編號可以寫。
- 原文：CRI-O ended support for container-level restore（CNCF Blog，2026-12-04） https://www.cncf.io/blog/2026/12/04/cri-o-ended-support-for-container-level-restore/ 。讀了大部分內文（摘要、背景、原因、設定、通報範圍、後續方向）；確認設定用的指令輸出範例與 Pod 層級設計的後半沒有讀。

### Red Hat 部落格的主權 AI 四個問題：模型跑在哪、誰能呼叫它、它碰得到什麼、你能不能搬走

- 類別：架構與實務
- 這是什麼：Red Hat 在 2026-12-04 刊出的部落格文章，作者是合作夥伴 Codvo，講他們從 2026 年 6 月起在 Red Hat OpenShift Service on AWS（ROSA）叢集上跑 AI agent、模型也放在同一個叢集裡的經驗，以及他們現在對每個設計都會問的四個問題。
- 原理：
  - 他們做了什麼：一份 324 KB 的飛機租賃合約走完 11 個 agent 階段，每一次模型呼叫都由同一個叢集裡、跑在 Red Hat OpenShift AI 上的 IBM Granite 回答；到 8 月通過 16 項端到端檢查的全部 16 項；用一張 NVIDIA T4 GPU，一次模型呼叫約 2 秒。
  - 核心的教訓：把模型搬進自己的環境只關掉一條往外的路。文章列的其他路：檢索可能呼叫外部代管的 embeddings 服務；「負載高時退回雲端」的設定會把門重新打開；追蹤用的 SDK 會回報資料；叢集會從公開的 registry 拉映像；agent 會呼叫外部工具。他們自己有一個示範版本就把推理與 embeddings 送到外部 API，直到加了一個把這些路關掉的 sovereign mode。
  - 四個問題與各自對應的管控：
    - 模型跑在哪：IBM Granite 用 vLLM、經由 KServe 跑在叢集裡，外部模型的 API key 不設定。
    - 誰能呼叫它：每個工作負載一個 namespace，用 NetworkPolicy 只放行核准的 namespace 連到共用的模型服務。文章自己註明：這只管哪些 namespace 連得到模型服務，本身不會把各工作負載的資料彼此隔開；每個團隊各自的認證與計量還在規劃，沒有做。
    - 它碰得到什麼：agent 只能把動作提交到人工核准的佇列，前面有角色權限控管與只能附加的稽核紀錄。文章承認這一題只答了一部分：稽核紀錄記的是 agent 做了什麼，不是網路管控，不能證明沒有東西離開叢集；他們的叢集還留著對外連線，也沒有量過整個叢集的對外流量，所以不宣稱零外流。
    - 你能不能搬走：模型是 Apache 2.0 授權的 IBM Granite；agent 的程式寫在不綁定供應商的介面上（模型、向量搜尋、儲存），整套用 Helm chart 安裝。
  - 文章引用的數字：IBM 2026 年對 1,000 位主管的調查，68% 說跨地區符合資料落地與主權要求是挑戰，71% 說更換 AI 供應商或模型很困難，只有 7% 認為自己對 AI 的掌控是進階的。
- 用在哪裡：和 OpenShift 直接相關，也碰到 NeuVector、Instana 與 Vault。金融業與公部門客戶談 AI 落地時，幾乎都會從「模型要放在自己機房」開始，這篇可以用來把問題問完整：除了模型，embeddings、追蹤、映像來源、agent 呼叫的外部工具，每一條都是往外的路，離線（air-gapped）環境要逐條確認。文章對自己的限制寫得很清楚（NetworkPolicy 不等於資料隔離、稽核紀錄不等於沒有外流），引用時要一起帶上，不要只講結論。它是在 ROSA 上做的，搬到客戶自己的機房與離線環境是文章說的「下一步」，還沒有做；數字也只是單一夥伴的單一案例。
- 原文：Prove it in the region, run it in the enclave: 4 questions for sovereign AI（Red Hat Blog，2026-12-04） https://www.redhat.com/en/blog/prove-it-region-run-it-enclave-4-questions-sovereign-ai 。讀了前半到四個問題與三種方案比較的開頭；後面的方案比較、結論與文中提到的另一篇開發者文章沒有讀。日期用的是 Red Hat Blog RSS 上的 2026-12-04；頁面內嵌的資料寫發布日 2026-11-04、修改日 2026-12-04，兩個日期不一致，照實記下。
