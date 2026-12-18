# 新知識｜2026-12-19

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 3 則：新標準與規範 2 則、架構與實務 1 則，今天沒有選到新攻擊手法與防禦技術、新工具與開源專案、原廠新功能。第一則的後量子密碼和我們代理的 QSE、GCM 是同一個題目；第三則的 CWE Top 25 會影響 Coverity、AppScan 等工具的報表。每一則實際讀了原文的哪些部分，寫在該則的最後。

### Istio 的後量子密碼進度：1.32 起預設支援 X25519MLKEM768；mesh 內部的 mTLS 沒有曲線設定可調，要靠另一個合規政策

- 類別：新標準與規範
- 這是什麼：CNCF 2026-12-18 的部落格文章，Istio 專案說明它在後量子密碼（PQC）上的現況，以及使用者在 2027 年 1 月與 3 月前各要做什麼。X25519MLKEM768 是把傳統的 X25519 和後量子的 ML-KEM-768 併在一起用的金鑰交換方式。
- 原理：
  - 版本：文章寫 Istio 1.32 以後預設就支援 X25519MLKEM768。
  - 較舊的版本：1.26 以後可以在 gateway 上用 meshConfig.tlsDefaults.ecdhCurves 指定。
  - mesh 內部服務之間的 mTLS 沒有這個曲線設定可以調，文章說要用另外的 PQC compliance policy 來處理。
  - 文章列的第二步，期限 2027 年 1 月：把 ecdhCurves 設成 [X25519MLKEM768, P-384]。
  - 文章列的第三步，期限 2027 年 3 月：憑證改用 P-384，設定是 ECC_SIGNATURE_ALGORITHM 設為 "ECDSA"、ECC_CURVE 設為 "P384"。
  - 背景：文章引用 NSA 的通告，把 P-256、X25519、Ed25519 視為強度已經不足。通告本身我沒有打開。
- 用在哪裡：OpenShift Service Mesh 就是以 Istio 為基礎，客戶問「服務之間的加密什麼時候能抗量子」時，這一篇給了上游的時程與設定名稱。
  - 和我們代理的 QSE、GCM 是同一個題目的不同層：QSE 找程式碼與設定裡用了哪些演算法，這一篇講的是 mesh 這一層怎麼換。
  - Red Hat 的 OpenShift Service Mesh 對應到 Istio 哪一版、支不支援這些設定，我沒有查，不能直接把上游的版本號套到客戶的環境。
  - 第三步要換憑證的曲線。客戶的 mesh 憑證如果是由 Vault PKI 簽發，簽發端的 key type 也要跟著改，這是我自己的推論，文章沒有寫。
  - 文章裡 1 月與 3 月這兩個期限是對誰、依據哪一份規定，我讀到的部分沒有說清楚，不要當成法規期限轉述給客戶。
  - 今天沒有實際設定過。
- 來源：https://www.cncf.io/blog/2026/12/18/istio-pqc-update/ （2026-12-18）。讀了文章的版本說明與三個步驟；NSA 的通告與 Istio 的文件沒有打開。

### Kubernetes v1.38：Workload-Aware Scheduling 的核心功能進到 Beta，一組 Pod 可以當成一個單位排程，但預設仍是關的

- 類別：架構與實務
- 這是什麼：Kubernetes 官方部落格 2026-12-17 的文章。Workload-Aware Scheduling 是讓排程器把「一組要一起跑的 Pod」當成一個單位來看，而不是一個一個各自排。最典型的用途是 AI 訓練與批次運算：十個 Pod 要全部排得進去才有意義，只排進七個等於白佔資源。
- 原理：
  - v1.38 升到 Beta 的：topology-aware scheduling（KEP-5732，考慮節點拓撲來放一組 Pod）與 CompositePodGroup（KEP-6012）。
  - 先前在 v1.37 就已經是 Beta 的：gang scheduling（KEP-4671，整組一起排或都不排）與對應的 preemption（KEP-5710）。
  - 和現有工作負載的整合：Job 的整合（KEP-5547）是 Beta；Deployment 的整合（KEP-6276）是 Alpha。
  - 預設是關的：文章寫相關的 feature gate 預設停用，scheduling.k8s.io/v1beta1 這個 API 也預設不開，要用的人得自己打開。
- 用在哪裡：客戶在 OpenShift 或 RKE2 上跑 GPU 工作負載時，常另外裝 Kueue 或 Volcano 來做整組排程。這一篇說明上游的排程器自己開始內建這件事。
  - 現在還不到可以建議客戶用的階段：Beta、預設關閉，而且要 v1.38。客戶手上的 OpenShift 與 RKE2 對應到哪一個 Kubernetes 版本、有沒有開放這些 feature gate，我沒有查。
  - 對我們有用的是方向：客戶規劃 AI 平台、問「要不要另外裝排程器」時，可以說上游正在把這個能力收進來，但目前仍要靠外加的元件。
  - 它和 Kueue、Volcano 之間是取代還是互補，文章我讀到的部分沒有寫。
  - 今天沒有實際開啟過這些功能。
- 來源：https://kubernetes.io/blog/2026/12/17/kubernetes-v1-38-workload-aware-scheduling/ （2026-12-17）。讀了文章裡各個 KEP 的階段與預設狀態；各個 KEP 的內文沒有打開。

### MITRE 公布 2026 年 CWE Top 25：第一次把 KEV 與 EPSS 算進排名，XSS 仍是第一，OS 指令注入從第 9 升到第 2

- 類別：新標準與規範
- 這是什麼：iThome 2026-12-18 的報導。CWE Top 25 是 MITRE 每年公布的「最危險的 25 種軟體弱點類型」排行，很多弱點掃描工具的報表與政府、金融業的規範都會引用它。報導寫今年的榜單在 12/16 公布。
- 原理：
  - 資料量：今年分析了 81,550 筆 CVE 紀錄，報導寫去年是 39,080 筆。
  - 算法改了：第一次把 KEV（已知被利用的漏洞清單）與 EPSS（預測漏洞被利用機率的分數）納入計分，所以實際被攻擊的弱點類型排名會往前。
  - 前三名：XSS（CWE-79）第 1；OS Command Injection（CWE-78）第 2，去年是第 9；SQL injection 第 3。
  - 升最多的：CWE-306（重要功能缺少身分驗證）從第 21 升到第 4；CWE-284（存取控制不當）從第 19 升到第 5；CWE-94（程式碼注入）從第 10 升到第 6。
  - 降最多的：CSRF 從第 3 掉到第 44；CWE-787（越界寫入）從第 5 降到第 12；CWE-125（越界讀取）從第 8 降到第 20。
- 用在哪裡：我們代理的 Coverity、AppScan、Seeker、Black Duck 的報表都有依 CWE Top 25 分類的檢視，客戶的稽核與委外合約也常寫「不得有 CWE Top 25 的弱點」。榜單換了，同一份程式碼的合規結果就可能不一樣。
  - 客戶問「為什麼今年掃出來的 Top 25 項目變多或變少」時，可以用這一篇說明：算法加了 KEV 與 EPSS，排名變動很大，不是工具壞掉。
  - 各家工具什麼時候把內建的 Top 25 對照表更新成 2026 版，今天沒有查。在工具更新前，報表上寫的 Top 25 還是舊榜單，交付文件要寫明是哪一年的版本。
  - CSRF 掉出 25 名之外不代表可以不管，客戶合約如果另外引用 OWASP 的清單，還是要修。
  - 只讀了 iThome 的報導，MITRE 的原始頁面沒有打開，完整的 25 項沒有逐一核對。
- 來源：https://www.ithome.com.tw/news/181487 （2026-12-18）。讀了報導全文；MITRE 的原始頁面沒有打開。

