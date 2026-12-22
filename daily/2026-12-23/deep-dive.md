# 深入主題｜2026-12-23

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

## 3／9 OpenShift 平台（OpenShift、3scale）：OLMv0 的角色聚合：裝一個 Operator，為什麼一般專案的管理者就多了權限

今天是第三篇深入主題，接著昨天的主題線 2，輪到主題線 3。題目配合今天產品動態的第一則。

### 為什麼現在看

- 近兩週 Red Hat 連續發了幾組 Operator 的安全公告，說明裡都出現同一個詞「OLMv0 role aggregation」：
  - CVE-2026-133354（CVSS 9.9，12-17 與 12-22 的晨報寫過）。
  - CVE-2026-155240（NFD Operator，CVSS 8.5，12-22 的晨報寫過）。
  - CVE-2026-152697（Compliance Operator，CVSS 9.9，今天的產品動態）。Red Hat 的原文：需要的資源權限「may be obtained through OLMv0 role aggregation or explicit role bindings」。
- CVE-2026-155150（TALM，CVSS 9.9）的說明沒有出現這個詞，但問題的形狀一樣：Operator 用自己在 hub 上的權限做事，而不是用提出要求的租戶的權限。
- 這些公告的標題都很像（hardening update、authorization review），光看標題看不出為什麼一個「只有某個 namespace 權限」的人能影響整個叢集。要看懂，得先知道 OLM 裝 Operator 時偷偷多做了什麼。

### 核心機制

- 第一層：Kubernetes 的聚合 ClusterRole（aggregated ClusterRole）。
  - ClusterRole 可以設 aggregationRule，用標籤選取其他 ClusterRole；控制平面裡的控制器會把被選到的 ClusterRole 的規則，自動合併進這一個。
  - 內建給使用者用的 admin、edit、view 就是這種聚合角色：任何 ClusterRole 只要貼上 `rbac.authorization.k8s.io/aggregate-to-admin: "true"`（edit、view 同理），它的規則就會併進內建的 admin。
  - 這本來是給自訂資源用的正常擴充方式：裝了新的 API，專案管理者不用另外授權就能用。
- 第二層：OLMv0 在安裝 Operator 時自動產生這些 ClusterRole。依 OpenShift 文件「Role-based access control」一節，CSV 成為 Operator group 的有效成員時，OLM 會替 CRD 提供的每一種 API 資源產生 4 個 ClusterRole：
  - `<kind>.<group>-<version>-admin`：對這種資源有 `*`（全部動作），貼 `rbac.authorization.k8s.io/aggregate-to-admin: true`。
  - `<kind>.<group>-<version>-edit`：有 create、update、patch、delete，貼 `rbac.authorization.k8s.io/aggregate-to-edit: true`。
  - `<kind>.<group>-<version>-view`：有 get、list、watch，貼 `rbac.authorization.k8s.io/aggregate-to-view: true`。
  - `<kind>.<group>-<version>-view-crdview`：可以 get 對應的 CRD，貼 `rbac.authorization.k8s.io/aggregate-to-view: true`。
  - 文件寫的條件：CSV 用 AllNamespaces 安裝模式監看所有 namespace，而且沒有因為 InterOperatorGroupOwnerConflict 而失敗。
- 兩層合起來的結果：叢集管理者裝了一個 Operator（AllNamespaces 模式）之後，每一個在自己 namespace 有 admin 或 edit 的人，都自動可以在自己的 namespace 建立、修改這個 Operator 的自訂資源。沒有人另外授權，也不會出現在任何 RoleBinding 的清單裡。
- 第三層，也是真正出事的地方：Operator 自己的服務帳號通常有叢集層級的權限。它看到自訂資源就照著做，如果沒有檢查「提出這個資源的人，自己有沒有權限做這件事」，使用者就等於借了 Operator 的權限。這在資安上叫 confused deputy（被冒用的代理人）。
  - NFD：一般 namespace 的使用者建立 NodeFeature，NFD 就替他改節點的標籤（12-22 的晨報）。
  - Compliance Operator：使用者建立特製的 ComplianceRemediation，Operator 就替他套用叢集層級的資源（今天）。
- 所以修正通常是兩種：Operator 只信任自己 namespace 裡的資源（NFD 的做法，12-22 的公告原文有寫），或是 Operator 在動手前先檢查提出者的權限。Compliance Operator 這次是哪一種，公告沒有細寫，我不知道。

### 和我們產品線的關係

- OpenShift：這不是單一 Operator 的 bug，而是一類問題。Red Hat 的 CVE 標題寫「OLMv0 RBAC aggregation authorization review and hardening」，看起來是在逐一檢查各個 Operator；會不會有更多 Operator 的公告，Red Hat 沒有說，我不能推論。
- 對客戶可以先做的兩件盤點（都不用等更新）：
  - 裝了哪些 Operator、哪些是 AllNamespaces 模式：`oc get csv -A` 與 `oc get operatorgroup -A`。
  - 哪些 ClusterRole 被聚合進 edit：`oc get clusterroles -l rbac.authorization.k8s.io/aggregate-to-edit=true`。
  - 某個使用者能不能建立某種自訂資源：`oc auth can-i create complianceremediations.compliance.openshift.io -n <namespace> --as <使用者>`。
  - 這三行都沒有在實機上跑過；資源名稱以客戶環境的 CRD 為準。
- 多租戶的叢集風險最高：金融業客戶常把不同系統或不同廠商放在同一個叢集的不同 namespace，並給各自 namespace 的 admin。這正好是上面這些 CVE 的前提條件。
- CI/CD（OpenShift Pipelines）：今天的 CVE-2026-151698 走的不是角色聚合，而是 namespace 註記，但同樣是「Operator 替租戶做了租戶自己不能做的事」。
- NeuVector、Instana、Vault 這些我們代理的產品，在 OpenShift 上也有用 OLM 安裝的 Operator。它們的自訂資源被聚合給 namespace 管理者之後有沒有類似的問題，原廠沒有發公告，我沒有查，不能說有，也不能說沒有。
- 3scale 在這條主題線裡，但近期沒有新消息，這一篇沒有寫到。
- 對客戶的一句話：裝 Operator 不只是多一個服務，也會悄悄改變「誰能做什麼」；裝之前看它帶了哪些自訂資源，裝之後看誰能建立這些資源。

### 原文

- OpenShift 文件的原始檔，Operator groups 的「Role-based access control」模組（沒有日期；讀的是 GitHub 上 openshift-docs 的 main 分支，不是 docs.redhat.com 上某一版的頁面）：https://github.com/openshift/openshift-docs/blob/main/modules/olm-operatorgroups-rbac.adoc
- OLM 上游的設計文件 Operator Groups（沒有日期）：https://github.com/operator-framework/operator-lifecycle-manager/blob/master/doc/design/operatorgroups.md
- Kubernetes 文件：Using RBAC Authorization 的 Aggregated ClusterRoles 一節（頁面 Last modified August 26, 2026）：https://kubernetes.io/docs/reference/access-authn-authz/rbac/#aggregated-clusterroles
- Red Hat 的 CVE 說明：https://access.redhat.com/security/cve/CVE-2026-152697 （公開日期 2026-12-14）、https://access.redhat.com/security/cve/CVE-2026-155150 （公開日期 2026-12-09）
- RHSA-2026:119814（2026-12-20）：https://access.redhat.com/errata/RHSA-2026:119814

讀了 openshift-docs 的 RBAC 模組全文、OLM 上游設計文件的 RBAC 一節、Kubernetes 文件的 Aggregated ClusterRoles 一節開頭，以及兩個 CVE 的說明。docs.redhat.com 上對應版本的頁面沒有打開；OLM v1（新的 Operator 安裝方式）怎麼處理這件事沒有查；Red Hat 的緩解步驟（公告提到的 security bulletin）沒有讀。「confused deputy」是我用來說明的詞，不是 Red Hat 公告的用語。今天沒有在實機上驗證任何一項。
