# 深入主題｜2026-12-27

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

## 7／9 Java 中介軟體（JBoss EAP、JBCS httpd、WebSphere Application Server、WebSphere Liberty、MQ）：Liberty 停機時的靜止期（quiesce）：30 秒是怎麼算的，26.0.0.11 起可以調長

今天是第七篇深入主題，接著昨天的主題線 6，輪到主題線 7。

### 為什麼現在看

- 本主題線近期沒有新消息，這篇寫原理。五個產品今天都沒有新的版本或公告：JBoss EAP 仍是 8.1 Update 9.1，JBCS httpd 仍是 2.4.62 SP9，WebSphere Application Server 仍是 9.0.5.29 與 8.5.5.31，WebSphere Liberty 仍是 26.0.0.11，MQ 的兩個文件頁沒有變。
- 選這個題目的原因：26.0.0.11 是目前最新的 Liberty 版本，它改了一個存在很久的固定值，停機時的靜止期（quiesce）。這個值以前寫死 30 秒，改不了。
- 客戶把 Liberty 搬到 OpenShift 或 Kubernetes 之後，停機不再是一年幾次的維護作業。每次部署、每次節點維護、每次自動擴縮都會停掉一些 Pod。停機時怎麼收尾，直接影響使用者會不會看到錯誤。

### 核心機制

**一、靜止期是什麼**

- 伺服器收到停止的要求後，不會馬上結束。它先進入靜止期：不再接新的工作，讓已經進來的工作做完。
- 靜止期結束還沒做完的工作會被放棄，伺服器照樣停下來。對使用者來說，就是請求做到一半被切斷。
- 26.0.0.11 之前，這段時間固定是 30 秒。交易比 30 秒長的應用（批次、大檔案上傳、長查詢）沒有辦法靠設定避開。

**二、新的設定：`quiesceTimeout`**

- 位置：`server.xml` 最外層的 `<server>` 元素上的屬性。文章提到，在 beta 的時候它原本放在 `<executor>` 上，正式版移到 `<server>`。
- 最小值是 30 秒。設得比 30 秒短，或寫了看不懂的值，會用預設的 30 秒，並記一筆警告 CWWKG0111W。
- 寫法是時間長度：可以用 h、m、s、ms 組合，例如 `2m`、`1m30s`、`90s`。只寫數字時單位是秒，`120` 就是 120 秒。
- 可以動態更新：改了設定不用重新啟動伺服器就生效。

範例：

```xml
<server description="example" quiesceTimeout="2m">
    ...
</server>
```

**三、兩個階段，以及為什麼總長可能到 1.5 倍**

- 第一階段（pre-phase）：通知註冊在這個階段的 `ServerQuiesceListener`。最主要的動作是通道框架（channel framework）停止接受新的連線。這個階段可以用到整段設定的時間。
- 第二階段（default phase）：通知其餘的 listener，並等執行緒池裡的工作做完。這個階段用的是第一階段剩下的時間。
- 例外：如果第一階段用掉超過一半的時間，第二階段會重新拿到「設定值的一半」。所以最壞的情況是 1 倍加 0.5 倍，總共 1.5 倍。
- 換算：設定 `2m`，實際等待最長可能到 3 分鐘。算外層的逾時（下面第五點）要用 1.5 倍算。

**四、怎麼從紀錄看夠不夠**

- CWWKE1100I：開始等待，訊息裡寫最多等幾秒。
- CWWKE1101I：靜止期順利結束，工作都做完了。
- CWWKE1102W：時間到了還沒做完。看到這一筆，就是該把時間調長的訊號。
- CWWKE1106W：有幾個停機動作沒有完成。
- CWWKE1107W：有幾個執行緒沒有結束。
- 實務上的做法：先在測試環境用現行的 30 秒停機幾次，看有沒有 CWWKE1102W；有的話再依應用最長的交易時間調整。

**五、在容器平台上要一起看的設定（這一段是我的對應，文章沒有寫）**

- Kubernetes 停掉 Pod 時先送 SIGTERM，等 `terminationGracePeriodSeconds`（預設 30 秒）之後送 SIGKILL。
- 如果 Liberty 的 `quiesceTimeout` 設成 2 分鐘，Pod 的寬限時間還是預設的 30 秒，Liberty 等不到 2 分鐘就會被強制結束，設定等於沒有用。
- 所以寬限時間要比「quiesceTimeout 的 1.5 倍」再長一點。這個數字怎麼留餘裕、Liberty Operator 有沒有對應的欄位，我沒有查文件，也沒有實際測試。
- 前面如果有負載平衡器或 JBCS httpd，它們自己的連線排空時間也要對得上，否則新的請求還會被送到正在停機的伺服器。這一點今天也沒有查各產品的文件。

**六、同一版的另一個安全性變更**

- 表單登入的錯誤頁網址現在會驗證轉址的目的地。可以用 `<webAppSecurity/>` 的 `wasReqURLRedirectDomainNames` 列出允許的網域。
- 影響的是用 `error_page` 參數或 `loginErrorURL` 指定錯誤頁的應用。目的地不在允許清單時會記錯誤 CWWKS9134E。
- 升級到 26.0.0.11 之後如果表單登入的錯誤頁打不開，先查這一筆。
- 文章另外有一張這一版修掉的 CVE 表；那些編號我今天沒有逐一查證，這裡不寫。

### 和我們產品線的關係

- WebSphere Liberty：直接相關。26.0.0.11 是我們產品現況表上的最新版本。有長交易的客戶升級後可以評估要不要調 `quiesceTimeout`。
- WebSphere Application Server（傳統版）：這個屬性是 Liberty 的，傳統版的停機逾時是另一套設定，今天沒有查，不能直接套用。
- JBoss EAP：EAP 有自己的暫停與優雅停機機制（suspend），概念相同、設定不同。今天沒有查 EAP 的文件，細節不寫。
- JBCS httpd：在 Liberty 或 EAP 前面當反向代理時，後端停機期間它還會不會送新請求過去，要看它的設定。今天沒有查。
- MQ：連到 MQ 的應用停機時，做到一半的訊息處理靠交易回復，不是靠靜止期；靜止期夠長可以減少回復的次數。這是一般原則，文章沒有提 MQ。
- 我們是代理商：這份內容可以用在安裝文件或 POC 的停機測試項目，例如「滾動更新時進行中的請求有沒有被切斷」。要不要調、調多少，由客戶依自己的交易時間決定。

### 原文

- Open Liberty 部落格，Configurable quiesce timeout and security enhancements in Open Liberty 26.0.0.11（2026-11-03）：https://openliberty.io/blog/2026/11/03/26.0.0.11.html

讀了文章。Liberty 的設定參考文件、WebSphere Liberty（商用版）的文件都沒有打開。Kubernetes 寬限時間預設 30 秒查了 Kubernetes 的文件（https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/ ），只核對了這一個數字。沒有實際測試。文章寫的是 Open Liberty，WebSphere Liberty 同版號通常帶同樣的功能，但我今天沒有在 IBM 的文件上確認這一項。
