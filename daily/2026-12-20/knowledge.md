# 新知識｜2026-12-20

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 3 則：架構與實務 1 則、新攻擊手法與防禦技術 1 則、新工具與開源專案 1 則，今天沒有選到新標準與規範、原廠新功能。第一則和我們在 OpenShift、RKE2 上掛憑證與金鑰的做法有關；第二則是我們自己上 GitHub 找解法時會遇到的風險；第三則裡的後量子簽章和 QSE、GCM 是同一個題目。每一則實際讀了原文的哪些部分，寫在該則的最後。

### Kubernetes v1.38：ConfigMap、Secret 這類 volume 裡的檔案可以直接指定擁有者 UID（Beta，預設開啟），不必再用 root 的 initContainer 去 chown

- 類別：架構與實務
- 這是什麼：Kubernetes 官方部落格 Friday, December 18, 2026 的文章。Pod 把 ConfigMap 或 Secret 掛成檔案時，檔案的擁有者一向是 root。有些軟體會檢查金鑰檔的擁有者，不是自己就不啟動，文章舉的例子是 MongoDB replica set 的 key file 與 SSHD 的 host key。
- 原理：
  - v1.38 把 configMap、secret、downwardAPI、projected 這四種 volume 的檔案擁有者（UID）欄位升到 Beta，feature gate 是 AtomicWriteVolumeUserFields，文章寫預設開啟。
  - 寫法：在 volume 這一層設 defaultUser，裡面所有檔案建立時的擁有者就是這個 UID；在個別 item 設 user，只管那一個檔案，而且優先於 defaultUser。
  - 以前的做法是加一個用 root 跑的 initContainer 去執行 chown。
  - 為什麼舊做法行不通：叢集如果強制 restricted 這一級的 Pod Security Standard，所有容器（包括 init 與 sidecar）都必須以非 root 執行、放掉所有 capabilities，那個 initContainer 根本跑不起來。
  - 對應的提案是 KEP-5936。
- 用在哪裡：OpenShift 預設的 SCC 本來就不讓一般工作負載用 root，客戶把軟體搬上平台時，「金鑰檔的擁有者不對」是常見的卡關點。
  - 我們裝在 OpenShift 或 RKE2 上的東西，有些會把憑證或金鑰用 Secret 掛進去（例如 Vault PKI 簽出來的憑證）。以後遇到軟體挑檔案擁有者，可以先看平台的 Kubernetes 版本有沒有這個欄位。
  - 要 v1.38 才是 Beta 且預設開啟。OpenShift 與 RKE2 目前各線對應到哪一個 Kubernetes 版本、有沒有開這個 feature gate，我沒有查；RKE2 的 v1.38 今天只看到 release candidate。
  - OpenShift 的 SCC 會替 Pod 指定隨機的 UID，和這裡手動指定的 UID 怎麼互動，文章沒有寫，要實際試過才知道。
  - 今天沒有實際設定過。
- 來源：https://kubernetes.io/blog/2026/12/18/kubernetes-v1-38-atomic-write-volume-user-fields-beta/ （2026-12-18）。讀了文章全文；KEP-5936 與 Volumes 文件沒有打開。

### 假的修正方法：攻擊者在 GitHub 的錯誤回報底下留言，照著原文的錯誤訊息編出「解法」，要使用者貼一行 PowerShell 指令

- 類別：新攻擊手法與防禦技術
- 這是什麼：BleepingComputer December 19, 2026 的報導。攻擊者到開源專案的 GitHub issue（錯誤回報）底下回覆，假裝遇到同一個問題並且已經解決，附上一行要貼進 PowerShell 的指令，執行後會安裝惡意程式。報導看到的專案包括 OpenAI 的 Codex 與 Anthropic 的 Claude Code。
- 原理：
  - 規模：一位不具名的研究人員告訴 BleepingComputer，找到 50 則惡意留言，來自 36 個帳號，分布在 45 個 repository。BleepingComputer 自己看過的是 Codex、Claude Code、Bambu Studio 與 v2rayN 上的留言，四則都指向同一個網域；Audacity 上的一則已經被維護者刪掉。
  - 手法：每一則回覆都是針對那一個 issue 寫的，會沿用原回報裡的錯誤字串與版本號，編一個根本原因，再說「這樣修就好了」。有的在幾分鐘內就出現。v2rayN 那一則，原回報是中文，假回覆是英文，但正確引用了中文內容與 log 的細節。研究人員認為留言可能是 AI 產生的，報導寫這一點沒有證實。
  - 指令：要使用者打開 PowerShell 貼上一行指令。指令把網域名稱拆成幾段再組起來，所以網域不會以明文出現；組出來之後下載內容並直接在記憶體裡執行。每則留言拆的方式不一樣。
  - 偵測：報導寫，寫稿當時 VirusTotal 上有 7 家資安廠商標記這個網域，超過 50 家（包括 Google Safe Browsing）判定是乾淨的。
  - 後續：依 ThreatFox 的紀錄，那個網域只回應 PowerShell 的 user agent，給的是一段編碼過的 loader，再從第二台伺服器下載一個 ZIP，裡面的 runtime.exe 偽裝成 Microsoft Sysinternals 的 WinObj。最終的惡意程式是什麼，BleepingComputer 還沒有確定。
  - 報導寫至少有一個案例，提出回報的開發者看起來真的執行了那行指令。
- 用在哪裡：我們自己每天都在做這件事：安裝或 POC 卡住了，上 GitHub 的 issue 找有沒有人遇過，看到有人說「這樣就好了」就照做。
  - 給同事的規則可以很簡單：issue 留言裡要你貼進 PowerShell 或 shell 的一行指令，尤其是會從網路下載再執行的，不要貼。要用的修正只取自專案維護者的回覆、release notes 或原廠文件。
  - 在客戶環境裡更要守這一條。離線環境本身擋得住下載，但同事的筆電通常是連網的，而且上面有客戶的連線資訊。
  - 這種留言的特徵不是「看起來很假」，而是寫得很對題。不能靠內容像不像真的來判斷，要看是誰回的、帳號的歷史、指令在做什麼。
  - 報導沒有列出完整的 45 個 repository，我們常用的專案在不在裡面，我不知道。
- 來源：https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/ （December 19, 2026）。讀了報導的前半（手法、指令與網域的部分）；後半沒有讀完；ThreatFox 的紀錄沒有打開。

### Go 1.28 第一個候選版本：改善平行編譯，建置速度通常快約 20%；驗證模組校驗資料庫時預設多驗一個後量子簽章 ML-DSA-44

- 類別：新工具與開源專案
- 這是什麼：iThome 2026-12-18 的報導。Go 開發團隊釋出 Go 1.28 的第一個候選版本（release candidate，正式版之前給大家試的版本），報導寫正式版預計 2027 年 2 月發布。Kubernetes、Vault、Rancher、Argo CD 這些我們常接觸的工具都是用 Go 寫的。
- 原理：
  - 建置速度：報導寫通常提升約 20%，目的檔（object file）平均縮小約 20%。
  - 怎麼做到的：以前編譯器要把一個套件整個編完，依賴它的套件才能開始。新版加了「提前匯出」（Early Export），型別檢查一做完就把下游需要的資訊交出去，下游可以同時開始編。
  - 建置快取：除了定期清理，還會看快取長大的情形清掉沒有重複使用的項目；在 Linux 上會偵測磁碟是不是快滿了。
  - 標準函式庫新增 simd 與 simd/archsimd 兩個套件，支援 SIMD 向量運算。
  - 語言規則：放寬複合字面值可以省略型別的情況；整數直接轉成字串的部分寫法，以前是 go vet 警告，現在變成編譯錯誤，go fix 有對應的規則可以幫忙改。
  - 供應鏈：Go 的工具在驗證官方模組校驗資料庫 sum.golang.org 的簽章時，除了原本的 Ed25519，預設還要驗後量子的 ML-DSA-44。
- 用在哪裡：對我們有兩個用處：一個是後量子密碼的實例，一個是之後看到上游工具升級 Go 版本時知道會發生什麼事。
  - ML-DSA-44 這一點可以放進 QSE、GCM 的說明裡：後量子簽章不只是將來的規劃，主流程式語言的工具鏈已經預設在驗。昨天晨報寫的 Istio 是金鑰交換這一側，這一則是簽章這一側。
  - 整數轉字串的寫法變成編譯錯誤：客戶自己用 Go 寫的程式升到 1.28 可能編不過，要先跑 go fix。Coverity 對 Go 1.28 的支援到哪裡，今天沒有查。
  - 現在還是候選版本，不要建議客戶用在正式環境。
  - 只讀了 iThome 的報導，Go 官方的發行說明沒有打開；「約 20%」是報導轉述的數字，沒有自己量過。
- 來源：https://www.ithome.com.tw/news/181467 （2026-12-18）。讀了報導全文；Go 官方的發行說明沒有打開。

