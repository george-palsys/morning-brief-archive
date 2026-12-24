# 深入主題｜2026-12-25

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

## 5／9 容器安全與 Kubernetes 平台（NeuVector、Rancher / RKE2、NKP）：PID 上限：一個 Pod 把節點的行程數用光會怎樣，Kubernetes v1.38 怎麼讓每個 Pod 有自己的上限

今天是第五篇深入主題，接著昨天的主題線 4，輪到主題線 5。

### 為什麼現在看

- Kubernetes 部落格在 2026-12-23 發表文章，介紹 v1.38 的 alpha 功能「每個 Pod 的 PID 上限」（Per-Pod PID Limits）。
- 本主題線的三個產品今天都沒有新的版本或公告（NeuVector 5.7.0、Rancher 與 RKE2 的版本清單、NKP 2.19 都和昨天相同），所以用這篇文章講一個平常不太會注意、出事時卻很難查的資源：行程編號（PID）。
- 客戶開始在叢集裡跑 CI runner 與 AI 代理的沙箱。這類工作負載會自己生出很多子行程，是 PID 用光最常見的來源。

### 核心機制

**一、PID 為什麼是一種會用光的資源**

- Linux 上每一個行程與執行緒都要占一個編號。一台機器能發的編號有上限。
- 編號用光時，新的行程生不出來，錯誤訊息是 `fork: retry: Resource temporarily unavailable`。這時連 kubelet、容器執行環境、SSH 都可能受影響，整台節點看起來像當掉。
- CPU 與記憶體有 requests 與 limits 可以設，PID 以前沒有對應到 Pod 的欄位。一個寫壞的程式，或刻意的 fork bomb（不斷複製自己的程式），就能拖垮同一台節點上的其他 Pod。

**二、現有的做法：節點層級的 podPidsLimit**

- kubelet 有一個設定 `podPidsLimit`，文章寫從 Kubernetes 1.14 就有。它替節點上的每個 Pod 設同一個上限。
- 實際的限制是寫在 Pod 的 cgroup 裡的 `pids.max`，由 Linux 核心執行。
- 缺點是所有 Pod 都一樣。設高了，擋不住亂生行程的 Pod；設低了，本來就需要很多行程的基礎元件（文章舉的例子是 Fluent Bit 這類記錄收集器與 service mesh 的 proxy）會被誤傷。

**三、v1.38 新增的做法：每個 Pod 自己設**

- 功能開關是 `PerPodPIDLimit`，alpha，要在 kube-apiserver 與 kubelet 兩邊都打開。
- Pod 的寫法是在 Pod 層級的資源欄位加一項：

```
spec:
  resources:
    limits:
      pids: 512
```

- 只有 limits，沒有 requests；寫 `requests.pids` 或寫在容器層級都會被拒絕。
- 數值要在 128 到 16384 之間。文章說下限 128 是量過有 exec probe 與 PreStop hook 的多容器 Pod 之後訂的；超過 16384 的工作負載不能用這個欄位，仍然靠節點層級的設定。
- kubelet 取「Pod 的上限」與「節點的 podPidsLimit」兩者較小的值。文章的例子：
  - 節點 4096、Pod 寫 512：`pids.max` 是 512。
  - 節點 4096、Pod 寫 8192：被壓到 4096，並產生一個 `PIDLimitCapped` 的警告事件。
  - 節點設成 -1（不限制）：直接用 Pod 寫的值。
- Pod 裡所有容器共用這一個額度。
- 幾個要知道的限制：
  - 需要 cgroup v2 的 Linux 節點；cgroup v1 與 Windows 節點在准入時就會拒絕。
  - 不影響 QoS 等級，排程器也不會拿它來算節點放不放得下。
  - 就地調整資源（in-place resize）時這個欄位不能改。
  - 開了 `hostPID: true` 的 Pod 也適用。
- 排程：節點用 Node Declared Features（`node.status.declaredFeatures`）宣告自己支援，排程器只把用到這個欄位的 Pod 放到支援的節點。

**四、怎麼確認真的生效**

- 文章的做法是到節點上讀 Pod 的 cgroup。先取得 Pod 的 UID 與所在節點：

```
kubectl get pod agent-sandbox -o jsonpath='{.metadata.uid}{"\n"}{.spec.nodeName}{"\n"}'
```

- 再到那台節點上，在 `/sys/fs/cgroup` 底下找到名稱含這個 UID 的目錄，讀裡面的 `pids.max`。Pod 寫 512，就應該讀到 512。
- 看有沒有被節點的設定壓低：

```
kubectl get events --field-selector involvedObject.name=agent-sandbox,reason=PIDLimitCapped
```

### 和我們產品線的關係

- 這是 alpha 功能，預設是關的。RKE2、NKP、OpenShift 什麼時候帶到 v1.38、能不能開這個功能開關，今天沒有查；正式環境不會開 alpha 功能，現階段是「知道有這件事」。
- 今天就能用的是節點層級的 `podPidsLimit`。客戶的叢集設了多少、有沒有設，是做健檢或 POC 時可以順手看的一項；各發行版的預設值我沒有逐一查，不寫數字。
- 和 NeuVector 的關係：NeuVector 在執行期看的是行程的行為（哪個行程可以在容器裡跑）與網路；PID 上限是核心層的數量限制。一個管「能不能跑」，一個管「能跑多少」，兩者互補。NeuVector 能不能偵測 fork bomb，我沒有查，不寫。
- 多租戶叢集（幾個團隊共用一座叢集）最需要這個：某一個團隊的 CI 工作把節點的 PID 用光，其他團隊的服務也會跟著出事，而且從 CPU、記憶體的監控圖上看不出原因。
- 文章舉的使用情境：AI 代理的沙箱與 CI runner 設成比較低的值（例子用 256、512），記錄收集器與 mesh proxy 保留節點的完整額度。

### 原文

- Kubernetes 部落格，Kubernetes v1.38: Per-Pod PID Limits（2026-12-23）：https://kubernetes.io/blog/2026/12/23/kubernetes-v1-38-per-pod-pid-limits/

讀了文章的大部分（功能說明、數值範圍、驗證方式）；最後面的後續規劃沒有讀到。沒有實際建叢集測試，以上都是文章上的說法。三個產品（NeuVector、Rancher / RKE2、NKP）對這個功能的支援情況今天沒有查。
