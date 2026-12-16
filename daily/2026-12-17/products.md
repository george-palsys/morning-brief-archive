# 產品動態｜2026-12-17

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

上一份晨報是 2026-12-16，這一份是那之後的變化。26 項：有更新 6、無更新 18、無法確認 1、無公開來源 1。有更新的 6 項是 JBCS httpd、OpenShift、WebSphere Application Server、WebSphere Liberty、CI/CD（Argo CD、OpenShift GitOps、OpenShift Pipelines、GitHub Actions）、JBoss EAP，各寫一則，共 6 則。

今天前五則都是安全公告。第一則：Red Hat 發布 JBCS httpd 2.4.62 SP9，修補 mod_http2 的 CVE-2026-137827（9.8）。第二則：OpenShift 五條版本線各出一個新的修補版。第三則：IBM 發布兩份影響 WebSphere Application Server traditional 9.0 與 8.5 的安全公告，其中 CVE-2026-137661 不用驗證就能刪除任意檔案，目前只有 interim fix。第四則：WebSphere Liberty 再兩份安全公告，連同昨天的兩份，這兩天共四份。第五則：Argo CD 補發四份安全公告，其中兩份是 Critical。

第六則是 JBoss EAP 容器映像的 bug fix 公告，EAP 本身沒有新版本。

IBM 的 node/7300800（CVE-2026-148670）同時影響 traditional 與 Liberty，所以第三則與第四則都寫到它。JFrog Artifactory 仍然讀不到 Self-Managed 的版號，寫在第五則與最下面的各工具狀態裡。

### JBCS httpd：Red Hat 在 2026-12-16 發布 2.4.62 SP9（RHSA-2026:115150、RHSA-2026:115147，Critical），修補 CVE-2026-137827（mod_http2，9.8）與 CVE-2026-130807（mod_ssl，7.5）

→ [產品頁](../../products/jbcs-httpd.md)

- 類別：安全公告
- 內容：
  - Red Hat Product Errata 在 2026-12-16 列出兩份公告：RHSA-2026:115150 與 RHSA-2026:115147，標題都是「Red Hat JBoss Core Services Apache HTTP Server 2.4.62 SP9 security update」，等級都是 Critical。公告寫 SP9 取代 SP8。
  - 兩份公告列的 CVE 是 CVE-2026-137827 與 CVE-2026-130807。
  - CVE-2026-137827：Red Hat 的 CVE 頁面標題帶「[Minor Incident]」。mod_http2 在查詢主機名稱時有競爭條件，會造成 heap 損壞，Red Hat 寫可能做到遠端執行程式。等級 Critical，CVSS 是 9.8。觸發條件有兩個要同時成立：啟用 HTTP/2，而且設定會做反向 DNS 查詢（例如 `Require host`，或 `HostnameLookups On`）。緩解方式是停用 HTTP/2。Red Hat 另有一篇說明文章 https://access.redhat.com/kb/7150986 。
  - CVE-2026-130807：mod_ssl 在連線關閉時的 use-after-free，和 HTTP/2 一起用時才會遇到。等級 Important，CVSS 是 7.5。
  - 先前幾天的晨報寫過 CVE-2026-137827「JBCS 受影響、還沒有修補」，今天的 SP9 就是那個修補。
  - 兩份公告哪一份是 RPM、哪一份是壓縮檔（zip）的安裝方式，我沒有核對。
  - Red Hat 文件站的 JBCS 文件今天仍只列到 Service Pack 8，SP9 的 release notes 還沒有上架。
- 對我們的影響：用 JBCS httpd 當 JBoss EAP 前端的客戶，這一則今天要處理。
  - 先確認兩個觸發條件：httpd 有沒有載入 mod_http2 並開 `Protocols h2`，以及設定裡有沒有 `Require host` 或 `HostnameLookups On`。兩個都有的，風險最高。
  - 兩個條件都有、又不能馬上更新的：先照 Red Hat 的緩解方式停用 HTTP/2。停用後前端只走 HTTP/1.1，對效能的影響要客戶自己評估。
  - 更新到 2.4.62 SP9。SP9 取代 SP8，離線環境的客戶要先從 Red Hat Customer Portal 下載新的套件。
  - 只有一個條件成立的客戶，依 Red Hat 的說明不在 CVE-2026-137827 的觸發範圍，但 CVE-2026-130807（Important）同樣在 SP9 修，還是要排更新。
  - SP9 今天沒有實際安裝，也沒有 release notes 可以對照有沒有其他行為變動。
- 來源：https://access.redhat.com/errata/RHSA-2026:115150 （2026-12-16）；https://access.redhat.com/errata/RHSA-2026:115147 （2026-12-16）。讀的是 Red Hat Product Errata 的清單、兩份公告的等級與 CVE 清單，以及 Red Hat 對 CVE-2026-137827、CVE-2026-130807 的 CVE 頁面；說明文章 kb/7150986 沒有打開，SP9 今天沒有實際安裝。

### OpenShift：Red Hat 在 2026-12-16 發布 5.0.6、4.22.27、4.21.47、4.20.51、4.19.60 五份 Important 安全公告，都帶核心的 CVE-2026-139120（9.8）

→ [產品頁](../../products/openshift.md)

- 類別：安全公告
- 內容：
  - Red Hat Product Errata 在 2026-12-16 列出五條版本線的新 z-stream，標題都是「bug fix and security update」，等級都是 Important，下面逐份列出。
  - RHSA-2026:115074：OpenShift Container Platform 5.0.6，CVE 清單共 15 個：CVE-2026-52910、CVE-2026-80909、CVE-2026-80971、CVE-2026-89619、CVE-2026-89652、CVE-2026-89801、CVE-2026-89803、CVE-2026-89899、CVE-2026-89968、CVE-2026-90000、CVE-2026-90001、CVE-2026-90230、CVE-2026-98853、CVE-2026-99567、CVE-2026-139120。對應的 RPM 公告是 RHBA-2026:115073。
  - RHSA-2026:115013：OpenShift Container Platform 4.22.27，CVE 清單和 5.0.6 那一份相同，共 15 個。對應的 RPM 公告是 RHBA-2026:115012。
  - RHSA-2026:115044：OpenShift Container Platform 4.21.47，CVE 清單共 4 個：CVE-2026-52910、CVE-2026-90003、CVE-2026-99567、CVE-2026-139120。對應的 RPM 公告是 RHBA-2026:115043。
  - RHSA-2026:115054：OpenShift Container Platform 4.20.51，CVE 清單和 4.21.47 那一份相同，共 4 個。對應的 RPM 公告是 RHBA-2026:115053。
  - RHSA-2026:115060：OpenShift Container Platform 4.19.60，CVE 清單和 4.21.47 那一份相同，共 4 個。對應的 RPM 公告是 RHBA-2026:115059。
  - 同一天另有五份 RHBA：RHBA-2026:115076（5.0.6）、RHBA-2026:115015（4.22.27）、RHBA-2026:115046（4.21.47）、RHBA-2026:115055（4.20.51）、RHBA-2026:115061（4.19.60）。內容沒有逐份打開。
  - Red Hat 的 CVE 頁面對 CVE-2026-139120 的說明：Linux 核心 blk-mq 的競爭條件，等級 Important，CVSS 是 9.8。攻擊者要能控制 NVMe/TCP 的 target，或是在儲存網路的路徑上。緩解方式是不要載入 nvme-tcp 模組。
  - 另外三個：CVE-2026-99567 是核心 assoc_array 的漏洞，7.8；CVE-2026-52910 是核心 bpf reuseport 的 use-after-free，7.8，本機沒有特權的使用者可以觸發；CVE-2026-90003 是核心 futex 的漏洞，Moderate，4.7。
  - 文件站的 OpenShift 入口今天打不開（連續轉址，試了兩次），文件有沒有跟著更新沒有確認。
- 對我們的影響：客戶的 OpenShift 5.0、4.22、4.21、4.20、4.19 五條版本線都有新的修補版，昨天的目標版本要各往上加一版。
  - 本週已經在準備 5.0.5、4.22.26、4.21.46、4.20.50、4.19.59 的客戶：還沒開始更新的，目標可以直接改成今天這一版，省一次維護時段；已經更新完的，今天這一版排下一次。
  - CVE-2026-139120 的分數是 9.8，但 Red Hat 給的等級是 Important，原因是攻擊者要能控制 NVMe/TCP 的 target 或站在儲存網路的路徑上。節點有用 NVMe over TCP 接外部儲存的客戶要優先看；沒有用的，可以依 Red Hat 的緩解方式確認 nvme-tcp 模組沒有載入。客戶的節點實際有沒有載入，要到現場確認。
  - 離線安裝的客戶：鏡像同步的清單以各份公告為準。
  - 各份公告實際涵蓋哪些映像檔，我沒有逐一比對；修補版今天沒有實際安裝。
- 來源：https://access.redhat.com/errata/RHSA-2026:115074 （2026-12-16）。其餘各份的網址是把最後的編號換成各自的 RHSA 或 RHBA 編號。讀的是 Red Hat Product Errata 的清單、五份 RHSA 的等級與 CVE 清單，以及 Red Hat 對 CVE-2026-139120、CVE-2026-99567、CVE-2026-52910、CVE-2026-90003 的 CVE 頁面；其餘 CVE 沒有逐一查，RHBA 沒有逐份打開，修補版今天沒有實際安裝。

### WebSphere Application Server：IBM 在 2026-12-15 發布兩份影響 traditional 9.0 與 8.5 的安全公告，CVE-2026-137661（不用驗證就能刪除任意檔案，9.1）與 CVE-2026-148670（SSRF，8.7），目前只有 interim fix

→ [產品頁](../../products/websphere-application-server.md)

- 類別：安全公告
- 內容：
  - node/7300780（2026-12-15，IBM 標示 Critical）：WebSphere Application Server 的 Missing Authentication for Critical Functionality，CVE-2026-137661。IBM 的說明是遠端攻擊者可以因為缺少驗證而刪除任意檔案，造成阻斷服務。CVSS 3.1 的 base score 是 9.1，分數來源是 IBM，向量是 AV:N/AC:L/PR:N/UI:N，也就是從網路上、不用帳號、不用使用者配合。
  - 這一份受影響的是 WebSphere Application Server 9.0 與 8.5，沒有列 Liberty。修正方式：V9.0.0.0 到 9.0.5.29 裝 APAR DT508542 的 interim fix，或更新到 9.0.5.30 以後（預計 1Q2027）；V8.5.0.0 到 8.5.5.31 裝 DT508542 的 interim fix，或更新到 8.5.5.32 以後（預計 1Q2027）。公告特別寫「Please see DT508542 for additional manual instructions」，裝完 interim fix 還有手動步驟。Workarounds 寫沒有。
  - node/7300800（2026-12-15，IBM 標示 High）：WebSphere Application Server 與 WebSphere Application Server Liberty 的 Server-Side Request Forgery，CVE-2026-148670。CVSS 3.1 是 8.7，分數來源是 IBM，向量是 AV:N/AC:H/PR:N/UI:N/S:C/C:H/I:H/A:N。
  - 這一份 traditional 的部分：V9.0.0.0 到 9.0.5.29 與 V8.5.0.0 到 8.5.5.31 裝 APAR DT508966 的 interim fix，或等 9.0.5.30、8.5.5.32（都是預計 1Q2027）。Workarounds 寫沒有。Liberty 的部分寫在下一則。
  - 公告的說明文字只寫到 Liberty 要啟用 sipServlet-1.1 才受影響；traditional 要在什麼設定下才受影響，公告沒有寫。
  - 昨天 IBM 的兩份公告只影響 Liberty，traditional 列為無更新；今天這兩份的受影響版本明確列了 9.0 與 8.5。
- 對我們的影響：還在用 WebSphere Application Server traditional（WAS ND 9.0 或 8.5）的客戶，今天有兩個 interim fix 要評估，其中一個是 Critical。
  - CVE-2026-137661 不用帳號就能從網路上刪檔案，修正版 fix pack 要到 2027 年第一季，現在只能裝 interim fix。interim fix 要先升到它要求的最低 fix pack 等級，客戶如果停在很舊的 fix pack，要先升 fix pack 才裝得上。
  - DT508542 另外有手動步驟，內容我沒有打開 APAR 頁面看。到客戶端前要先讀 APAR，不要只裝 interim fix 就當成做完。
  - 背景說明：interim fix 是 IBM 針對單一 APAR 發的小修補，用 IBM Installation Manager 安裝，裝在既有的 fix pack 上面；之後升到已經包含這個修正的 fix pack 時，Installation Manager 會處理掉舊的 interim fix。
  - 哪個元件、哪個連接埠會被打到，公告沒有寫，所以不能對客戶說「管理主控台沒對外就沒事」。
  - interim fix 今天沒有實際下載或安裝。
- 來源：https://www.ibm.com/support/pages/node/7300780 （2026-12-15）；https://www.ibm.com/support/pages/node/7300800 （2026-12-15）。兩份公告都讀了漏洞說明、受影響版本與修正方式；APAR DT508542 與 DT508966 的頁面沒有打開，interim fix 今天沒有實際下載。

### WebSphere Liberty：IBM 在 2026-12-15 再發布兩份安全公告，Apache James Mime4J 的 CVE-2026-85111（CVSS 4.0 8.7）、CVE-2026-85108（7.5）與 SSRF 的 CVE-2026-148670（8.7），目前只有 interim fix

→ [產品頁](../../products/websphere-liberty.md)

- 類別：安全公告
- 內容：
  - 昨天的晨報寫過 node/7300748 與 node/7300691。IBM 的查詢結果今天多了兩份同樣標 2026-12-15 的公告，昨天沒有看到。
  - node/7300776（2026-12-15，IBM 標示 High）：Liberty 受 Apache James Mime4J 的兩個「Allocation of Resources Without Limits or Throttling」漏洞影響，解析 MIME 訊息時可以造成阻斷服務。CVE-2026-85111 的 CVSS 4.0 base score 是 8.7，分數來源是 security@apache.org；CVE-2026-85108 的 CVSS 3.1 是 7.5，分數來源是 CISA ADP。
  - 這一份受影響的是 Liberty 17.0.0.3 到 26.0.0.11，而且要啟用 restfulWS-3.0、restfulWS-3.1 或 restfulWS-4.0 其中一個 feature。修正方式是裝 APAR DT507377 的 interim fix，或更新到 Liberty 27.0.0.1 以後的版本（預計 1Q2027）。Workarounds 寫沒有。
  - node/7300800（2026-12-15，IBM 標示 High）：Server-Side Request Forgery，CVE-2026-148670，CVSS 3.1 是 8.7，分數來源是 IBM。Liberty 17.0.0.3 到 26.0.0.11 在使用 sipServlet-1.1 feature 時受影響。修正方式是裝 APAR DT508963 的 interim fix，或更新到 27.0.0.1 以後（預計 1Q2027）。Workarounds 寫沒有。
  - 同一份 node/7300800 也影響 WebSphere Application Server traditional，寫在上一則。
  - Liberty 的最新版本仍是 26.0.0.11。
- 對我們的影響：Liberty 的客戶兩天內累積了四份公告、四個 interim fix（DT507490、DT508623、DT507377、DT508963），修正版 27.0.0.1 都要等到 2027 年第一季。
  - 先查 server.xml 的 featureManager：restfulWS-3.0、3.1、4.0 是 Jakarta EE 9 以後的 REST 應用常開的 feature，用到的客戶會比較多；sipServlet-1.1 是 SIP 應用才會開，一般的網頁應用不會有。
  - feature 沒有開的，那一份公告就不適用，不用裝。IBM 的公告有附一篇怎麼確認 Liberty 有沒有用到某個 feature 的說明。
  - 四個 interim fix 能不能一起裝、有沒有先後順序，公告沒有寫，我也沒有實際下載；要裝之前先看各 interim fix 下載頁上的說明。
  - 用容器跑 Liberty 的客戶，interim fix 要在建置映像檔時套用，不是在跑起來的容器裡裝。
- 來源：https://www.ibm.com/support/pages/node/7300776 （2026-12-15）；https://www.ibm.com/support/pages/node/7300800 （2026-12-15）。兩份公告都讀了漏洞說明、受影響版本與修正方式；interim fix 今天沒有實際下載。

### CI/CD：Argo CD 補發四份安全公告（兩份 Critical 9.9，可在 repo-server 執行指令），修正版是 v3.6.7、v3.5.13、v3.4.19；Red Hat 發布 OpenShift GitOps 1.22.7、1.21.11（Critical）與 1.23.0、OpenShift Pipelines 1.25.0；GitHub Actions runner v2.339.1

→ [產品頁](../../products/cicd.md)

- 類別：安全公告
- 內容：
  - Argo CD：昨天的晨報寫 v3.6.7 與 v3.4.19「沒有對應的安全公告」，這句話今天要更正。Argo CD 在 GitHub 上補發了四份安全公告（發布時間 2026-12-15T21:53Z），四份都沒有 CVE 編號，修正版都是 3.4.19、3.5.13、3.6.7。v3.5 線的 v3.5.13 是昨天晨報之後才發布的（2026-12-15T18:09Z）。
  - GHSA-32j2-vqvw-hj3m（Critical，CVSS 3.1 9.9）：Git repo 裡指向 .git 目錄的符號連結，可以讓這個 repo 在 repo-server 上執行指令；有開 Source Hydrator 的，commit-server 也會。受影響的是 1.8.0 以後的版本。
  - GHSA-43vj-mr2c-f2gw（Critical，CVSS 3.1 9.9）：Kustomize 裡 Helm release 的名稱可以寫成 `--post-renderer=/bin/sh`，讓 repo-server 執行指令。條件是攻擊者對一個 Kustomize 應用有 `applications,get` 權限、kustomize.buildOptions 有開 `--enable-helm`、用的是 Helm 3。受影響的是 2.1.0 以後的版本。
  - GHSA-fjhc-m6c2-3224（High，CVSS 3.1 8.2）：extension proxy 會把用戶端自己帶的 Argocd-User-Groups 這類標頭轉送給後端，本機帳號（含 admin）受影響。受影響的是 2.9.0 以後的版本。
  - GHSA-88wr-8qw5-5gwv（High，CVSS 3.1 8.7）：/api/badge 的 stored XSS，要有開 status badge，而且受害者要打開 badge 的網址。受影響的是 1.2.0 以後的版本。
  - Argo CD 另外發布了 v3.7.0-rc1（2026-12-16），是 pre-release，不列為新版本。
  - OpenShift GitOps：Red Hat 在 2026-12-15 發布 RHSA-2026:115665（v1.22.7，Critical，CVE 清單共 37 個，裡面有 CVE-2026-137827 與 CVE-2026-85731）與 RHSA-2026:115664（v1.21.11，Critical，CVE 清單共 30 個）；2026-12-16 發布 RHEA-2026:117123（v1.23.0，bug fix and enhancement update）與 RHBA-2026:117058（agent skills content image）。這幾份有沒有包含上面四份 Argo CD 公告的修正，公告沒有寫，我也沒有核對。文件站的 GitOps 入口今天轉到 1.23 的文件，頁面上有「work in progress」的提示。
  - OpenShift Pipelines：Red Hat 在 2026-12-16 發布 RHEA-2026:117101（Release 1.25.0）。文件站的 Pipelines 入口仍轉到 1.23 的文件，1.25 的 release notes 沒有讀到，內容沒有確認。
  - GitHub Actions：actions/runner v2.339.1（2026-12-16）。修正 Windows 上 `config.cmd --runasservice` 丟出 PlatformNotSupportedException 的問題；runner 映像檔裡的 Docker 更新到 v29.10.2；container hooks 更新到 v0.9.1，修正 k8s-novolume 的 regression。
  - JFrog Artifactory：今天仍然無法確認。發行說明入口頁打得開，但 Self-Managed 的版本資訊要登入才看得到，沒有嘗試登入。
  - GitLab（最新仍是 19.6.4）、Tekton、Jenkins、Azure DevOps Server、Flux、Harbor、Sonatype Nexus Repository（3.99.2）今天沒有新版本。
- 對我們的影響：用 Argo CD 或 OpenShift GitOps 做部署的客戶，今天這一則要看；兩份 Critical 都是讓人在 repo-server 上執行指令。
  - 自己裝 Argo CD 的客戶：更新到 v3.6.7、v3.5.13 或 v3.4.19。昨天如果依晨報當成一般修補版在排，今天要把優先順序往前排。
  - repo-server 手上有所有 Git repo 的憑證，也會產生要部署到叢集的 manifest，被執行指令的後果很大。GHSA-32j2-vqvw-hj3m 的條件是攻擊者能把內容放進 Argo CD 會讀的 repo；多團隊共用一套 Argo CD、各團隊可以自己加 repo 的環境風險最高。這一段是我依公告做的推論。
  - 有在 kustomize.buildOptions 開 `--enable-helm` 的客戶，另外受 GHSA-43vj-mr2c-f2gw 影響，可以先查 argocd-cm 這個 ConfigMap。
  - 用 OpenShift GitOps 的客戶：Red Hat 的 1.22.7、1.21.11、1.23.0 有沒有帶進這四個修正，今天沒有確認，不要先對客戶說「更新到 1.22.7 就修好了」。兩份 Critical 的 RHSA 本身就該排更新。
  - GitHub Actions runner v2.339.1 主要影響在 Windows 上把 self-hosted runner 裝成服務、或用 Kubernetes 模式跑 runner 的客戶。
  - OpenShift Pipelines 1.25.0 是新的次要版本，內容沒有讀到，先不要對客戶下結論。
- 來源：https://github.com/argoproj/argo-cd/security/advisories/GHSA-32j2-vqvw-hj3m （2026-12-15）。其餘三份的網址是把最後的編號換成各自的 GHSA 編號；Argo CD 版本 https://github.com/argoproj/argo-cd/releases ；OpenShift GitOps https://access.redhat.com/errata/RHSA-2026:115665 （2026-12-15）、https://access.redhat.com/errata/RHEA-2026:117123 （2026-12-16）；OpenShift Pipelines https://access.redhat.com/errata/RHEA-2026:117101 （2026-12-16）；runner https://github.com/actions/runner/releases/tag/v2.339.1 （2026-12-16）。讀的是四份 Argo CD 公告的摘要欄位（等級、分數、受影響版本、修正版）與說明的開頭、Red Hat Product Errata 的清單與兩份 RHSA 的 CVE 清單、runner 的 release notes；Red Hat 的 RHEA 與 RHBA 沒有打開內文，修補版今天沒有實際安裝。

### JBoss EAP：Red Hat 在 2026-12-16 發布三份容器映像的 bug fix 公告（8.2、8.1、7.4 ELS），EAP 本身沒有新版本

→ [產品頁](../../products/jboss-eap.md)

- 類別：修補更新
- 內容：
  - Red Hat Product Errata 的 JBoss EAP 篩選今天最上面多了三份 2026-12-16 的公告，都是 RHBA（bug fix advisory）。
  - RHBA-2026:117026：JBoss EAP 8.2 for RHEL 9 的容器映像。
  - RHBA-2026:117025：JBoss EAP 7.4 ELS on RHEL 8 的容器映像。
  - RHBA-2026:117023：JBoss EAP 8.1 for RHEL 9 的容器映像。
  - 三份公告的內文與 CVE 清單今天都沒有打開，改了什麼沒有確認。
  - EAP 本身沒有新的版本或安全公告，最新仍是 8.1 Update 9.1。
- 對我們的影響：只和用 Red Hat 提供的 EAP 容器映像的客戶有關，用 zip 或 RPM 安裝的客戶不受影響。
  - 在 OpenShift 上用 EAP 映像建置應用的客戶：基底映像有新版，下次重建應用映像時會拉到新的。離線環境要先把新映像同步到內部的 registry。
  - 內容沒有讀到，所以不能說這三份修了哪些漏洞。要對客戶說明前，先打開各份公告看。
  - RHBA-2026:117026 的標題出現 8.2 for RHEL 9 的容器映像；昨天文件站的版本選單上 8.2 仍標示 beta，8.2 是否已經正式發布今天沒有確認，產品現況表的版本維持 8.1 Update 9.1。
- 來源：https://access.redhat.com/errata/RHBA-2026:117026 （2026-12-16）；https://access.redhat.com/errata/RHBA-2026:117025 （2026-12-16）；https://access.redhat.com/errata/RHBA-2026:117023 （2026-12-16）。只讀了 Red Hat Product Errata 清單上的編號、標題與日期；三份公告的內文沒有打開。

#### 今日無更新

18 項，名單與各產品目前的版本見 [26 項產品現況](../../products/README.md)。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。沒有嘗試登入。

以下是個別來源或個別項目沒能確認，或有變動但不算產品更新，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- JBCS httpd：兩份公告哪一份是 RPM、哪一份是壓縮檔沒有核對；文件站仍只列到 Service Pack 8，SP9 的 release notes 還沒有上架；SP9 沒有實際安裝。
- OpenShift：各份公告涵蓋哪些映像檔沒有逐一比對；同一天的五份 RHBA 沒有逐份打開；文件站入口今天打不開（連續轉址）。
- WebSphere Application Server：APAR DT508542 的手動步驟沒有打開看；CVE-2026-148670 在 traditional 要什麼設定才受影響，公告沒有寫；interim fix 沒有實際下載。
- WebSphere Liberty：四個 interim fix（含昨天的兩個）能不能一起裝，公告沒有寫；interim fix 沒有實際下載。
- CI/CD：JFrog Artifactory 的 Self-Managed 版號要登入才看得到，今天仍無法確認；OpenShift GitOps 的新版有沒有包含 Argo CD 四份公告的修正沒有確認；OpenShift Pipelines 1.25.0 的內容沒有讀到。
- JBoss EAP：三份公告的內文與 CVE 清單沒有打開；8.2 是否已經正式發布沒有確認。
- Black Duck SCA：昨天沒有讀到的 2026.11.0「New and changed features」頁今天補讀了前面一部分（頁面 Last Updated 12/15/2026）：新增三個對應 EU CRA 符合性的報表儀表板（Risk、Vulnerability Triage、Component Health，可以 Download PDF）；弱點修補歷史預設保留 180 天；Find Components 頁與 `GET /api/search/components-in-use` 的效能改善；系統除錯資訊從 log 壓縮檔分出來，在 Admin > System Information 用 Download Debug Information 下載；snippet matching 的最小區塊大小可以設定。頁面後面約 2,000 字沒有讀。版本仍是 2026.11.0，這是補讀昨天那一則，不算今天的更新。
- QSE：文件站的 What's new 頁仍只列到 2.3.3.2，IBM 安全公告查詢最上面仍是 node/7300655，當成無更新。
- Vault：最新仍是 2.2.2，當成無更新。HashiCorp 的安全公告清單用一般方式讀回 429，改用瀏覽器開。
- NKP：Nutanix 安全公告清單最上面仍是 #0066，產品更新頁最新仍是 NKP 2.19，當成無更新。各份 PDF 今天沒有重新下載比對。
- Palsys One：HCL AppScan on Cloud 的 What's new 最上面仍是「New on December 15, 2026」，當成無更新。
- CI/CD/GitLab：最新仍是 19.6.4，當成無更新。
- CI/CD/Argo CD：Releases 頁另有 v3.7.0-rc1，是預先發行版，不算新版本。
- CI/CD/OpenShift Pipelines 與 OpenShift GitOps：文件站入口都轉到 1.23 的文件（GitOps 昨天是轉到 1.22），GitOps 1.23 的頁面標示內容還在整理；新版本是從 Red Hat Product Errata 讀到的。
- Rancher / RKE2：文件站的安全公告頁表格仍是空的（連續十四天），改用 rancher/rancher 的 GitHub Security Advisories 比對，沒有新公告。
- NeuVector：舊的 SUSE 文件網址仍回 404，讀的是 https://open-docs.neuvector.com/releasenotes/5x ，最新仍是 5.7.0。
- Confluent Platform：安全公告頁用一般方式讀回 403，改用瀏覽器開，最新仍是 8.4.1，清單和昨天相同。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：Argo CD、OpenShift GitOps、OpenShift Pipelines、GitHub Actions；無法確認的：JFrog Artifactory（Self-Managed 的發行說明要登入才看得到）。
