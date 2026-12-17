# 產品動態｜2026-12-18

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

上一份晨報是 2026-12-17，這一份是那之後的變化。26 項：有更新 4、無更新 20、無法確認 1、無公開來源 1。有更新的 4 項是 Rancher / RKE2、OpenShift、CI/CD（OpenShift Pipelines）、Palsys One，各寫一則，共 4 則。

今天前三則是安全公告。第一則：Rancher 公布三個 Fleet 的漏洞，其中 CVE-2026-144836 讓一般的 Rancher 使用者拿到 local 叢集的管理權，修正版已經發布（v2.16 線除外）；同一則也寫 RKE2 文件新列出的兩個修補版。第二則：OpenShift 4.12、4.14、4.18 三條較舊的版本線有安全更新，4.12.106 是 Critical；5.0 到 4.19 今天沒有新的修補版。第三則：OpenShift Pipelines 1.24.5。

第四則是 Palsys One 底層的 HCL AppScan on Cloud 更新 DAST 引擎，新增偵測 Ruby2Shell 的測試。

CVE-2026-133354（OLM，9.9）同時出現在第二則與第三則。JFrog Artifactory 仍然讀不到 Self-Managed 的版號，寫在第三則與最下面的各工具狀態裡。

### Rancher / RKE2：Rancher 公布三個 Fleet 的漏洞（CVE-2026-144836 是 Critical，一般使用者可以拿到 local 叢集的管理權），修正版是 Rancher v2.16.1、v2.15.5、v2.14.9、v2.13.13、v2.12.17；RKE2 文件列出 v1.37.3+rke2r1 與 v1.35.11+rke2r1

→ [產品頁](../../products/rancher-rke2.md)

- 類別：新版本與安全公告
- 內容：
  - Rancher 文件站的安全公告頁，表格先前連續十四天是空的，今天恢復了，最上面多了三筆，日期都是 16 December 2026，三筆的 Resolution 都寫「Rancher v2.16.1, v2.15.5, v2.14.9, v2.13.13, and v2.12.17」。三筆都是 Fleet 的漏洞（Fleet 是 Rancher 的 Continuous Delivery，也就是 GitOps 的那個元件）。
  - CVE-2026-144836：Fleet 的 agent management controller 會不加限制地接受使用者提供的 kubeconfig secret，沒有特權的 Rancher 使用者可以把權限提升到 local 叢集（Rancher 自己所在的那個叢集）的管理權。rancher/fleet 在 GitHub 上的公告 GHSA-qx96-p7vp-3ghj 把它列為 Critical，CVSS 4.0 是 9.4，並寫只要有預設的 `user` global role 就夠。
  - CVE-2026-144837：Fleet 的 GitRepo bundle 有路徑穿越，會洩漏 namespace 裡的 secret 與 service account 的憑證。GHSA-mqcf-vhxv-j92f，High，CVSS 4.0 是 8.4。
  - CVE-2026-144838：已註冊的下游叢集，它的 agent 可以改自己叢集的狀態，進而讀到管理叢集上其他 namespace 的 Secret。GHSA-4f2x-g5vm-q6x9，High，CVSS 4.0 是 8.4。
  - Fleet 自己的修正版（依 GitHub 公告）：v0.17.1、v0.16.5、v0.15.10、v0.14.14、v0.13.19。
  - Rancher 的版本：rancher/rancher 的 GitHub Releases 在 2026-12-17 列出 v2.15.5、v2.13.13、v2.12.17，v2.14.9 是 2026-12-16 深夜（UTC）。v2.16.1 在我讀的時候還沒有出現在 Releases 清單上，最新的正式版仍是 v2.16.0（2026-11-30）。SUSE 文件站的 release notes 選單已經有 v2.15.5 與 v2.12.17；v2.15.5 的頁面寫它是最新的修補版、屬於 Prime 版本，內容是維護更新與 bug 修正，頁面上沒有找到發布日期。
  - RKE2：SUSE 文件站的 v1.37.X 頁面今天列出 v1.37.3+rke2r1（對應 Kubernetes v1.37.3），v1.35.X 頁面列出 v1.35.11+rke2r1，兩個的日期都寫 Dec 02 2026。上一次讀到的是 v1.37.2+rke2r1 與 v1.35.10+rke2r1（Nov 05）。日期是兩週前，是文件今天才補上，還是先前就有而我沒有比對出來，無法判斷。
  - rancher/rke2 的 GitHub Releases 另有 v1.37.4+rke2r1、v1.36.8+rke2r1、v1.35.12+rke2r1（2026-12-17），都標示為預先發行版，不算新版本。
- 對我們的影響：用 Rancher 管叢集的客戶，這一則今天要處理，尤其是 Rancher 帳號開給很多人的環境。
  - CVE-2026-144836 的條件是「有一個 Rancher 帳號」，不需要管理員權限。多團隊共用一套 Rancher、開發人員各有帳號的環境風險最高。local 叢集的管理權等於整套 Rancher 的管理權，下游叢集也都在它手上；後面這一句是我依 Rancher 的架構做的推論。
  - 更新到 v2.15.5、v2.14.9、v2.13.13 或 v2.12.17（看客戶在哪一條線）。用 v2.16 的客戶要等 v2.16.1，我讀的時候 GitHub 上還沒有。
  - 就我的了解 Fleet 是跟著 Rancher 一起裝的，沒有在用 Continuous Delivery 功能的客戶也有這個元件；這一點今天沒有另外查文件，也沒有看到公告寫暫時的緩解方式。
  - 離線環境的客戶要先把新版 Rancher 的映像同步進私有 registry。v2.15.5 與 v2.12.17 的頁面寫的是 Prime 版本，映像來源以 SUSE 的說明為準。
  - RKE2 的 v1.37.3+rke2r1 與 v1.35.11+rke2r1 是一般的修補版，照平常的節奏排；release notes 的內容今天沒有逐條讀。
  - 今天沒有實際升級 Rancher 或 RKE2，也沒有重現這三個漏洞。
- 來源：https://ranchermanager.docs.rancher.com/reference-guides/rancher-security/security-advisories-and-cves （16 December 2026）；rancher/fleet 的公告 https://github.com/rancher/fleet/security/advisories/GHSA-qx96-p7vp-3ghj （2026-12-17），另兩份的網址是把最後的編號換成 GHSA-mqcf-vhxv-j92f、GHSA-4f2x-g5vm-q6x9；Rancher 版本 https://github.com/rancher/rancher/releases ；RKE2 https://documentation.suse.com/cloudnative/rke2/latest/en/release-notes/v1.37.X.html （Dec 02 2026）。讀了 Rancher 文件站表格的三筆、GitHub 上三份公告的等級、分數與修正版、Releases 清單、RKE2 兩頁的版本與日期。rancher/fleet 的公告不在來源清單裡，是為了核對等級與分數另外查的。

### OpenShift：Red Hat 在 2026-12-17 發布 4.12.106（RHSA-2026:113734，Critical）、4.18.64 與 4.14.81 的安全更新，都是較舊的版本線；5.0 到 4.19 今天沒有新的修補版

→ [產品頁](../../products/openshift.md)

- 類別：安全公告
- 內容：
  - Red Hat Product Errata 在 2026-12-17 列出 OpenShift Container Platform 的五份安全公告，都屬於較舊的版本線。
  - RHSA-2026:113734「OpenShift Container Platform 4.12.106 bug fix and security update」，等級 Critical。列的 CVE 是 CVE-2026-52910、CVE-2026-52929、CVE-2026-81003、CVE-2026-89480、CVE-2026-90011、CVE-2026-99362、CVE-2026-99567、CVE-2026-139281。公告內文的 Security Fix(es) 一段寫的是 None，CVE 是列在公告的 CVE 清單裡。
  - RHSA-2026:113735「4.12.106 bug fix and security update」，等級 Important。列的 CVE 是 CVE-2026-133354、CVE-2026-140094、CVE-2026-19706、CVE-2026-33814、CVE-2026-39821、CVE-2026-39830、CVE-2026-66138、CVE-2026-82976。
  - RHSA-2026:113736「4.12.106 security and extras update」，等級 Important，列 CVE-2026-33814。
  - RHSA-2026:115818「4.18.64 security and extras update」，等級 Important。列的 CVE 是 CVE-2025-47907、CVE-2026-33814、CVE-2026-78669、CVE-2026-97687、CVE-2026-97689。
  - RHSA-2026:113728「4.14.81 security and extras update」，等級 Important，列 CVE-2026-33814。這一份是套件的公告，它提到映像檔在 RHSA-2026:113727，那一份沒有打開。
  - 我查了 Red Hat CVE 頁面的幾個：CVE-2026-139281 是 kernel 的問題，IPv6 fragment header 的 offset 被截斷，可以繞過防火牆規則，等級 Critical，CVSS 9.1；CVE-2026-99362 是 kernel 的 nfsd 處理特製的 SEQUENCE 複合請求時越界寫入，等級 Critical，CVSS 9.4；CVE-2026-133354 是 Operator Lifecycle Manager（OLM）的問題，等級 Important，CVSS 9.9；CVE-2026-33814 是 Go 的 HTTP/2 遇到異常的 SETTINGS_MAX_FRAME_SIZE 會被阻斷服務，等級 Important，CVSS 7.5；CVE-2026-90011 是 8.1；CVE-2026-52910、CVE-2026-52929、CVE-2026-81003、CVE-2026-99567 都是 7.8；CVE-2026-89480 是 Moderate，7.0。其餘的 CVE 沒有查。
  - 5.0、4.22、4.21、4.20、4.19 這五條線今天沒有新的修補版，最新仍是昨天晨報寫的 5.0.6、4.22.27、4.21.47、4.20.51、4.19.60。
  - 同一天另有一份 RHBA-2026:113737（4.12.106 的 OLM metadata），以及幾份 5.0 與 4.22 的 extras 類 RHBA，都只看了清單，沒有打開。
  - OpenShift 文件站入口昨天打不開，今天恢復了，轉到 5.0 的文件；release notes 今天沒有重新讀。
- 對我們的影響：還在 4.12、4.14、4.18 的客戶今天要看這一則；已經在 5.0 到 4.19 的客戶今天沒有新的修補版要排。
  - 4.12 的客戶：4.12.106 那一份是 Critical，裡面有兩個 kernel 的 Critical（CVE-2026-139281 可以繞過防火牆規則、CVE-2026-99362 在 nfsd）。節點有對外提供 NFS 服務、或是靠節點上的封包過濾做隔離的環境，優先排。
  - 4.12、4.14、4.18 這三條線目前是哪一種支援階段，今天沒有查 Red Hat 的生命週期頁，客戶問到時要另外確認，不要憑印象回答。
  - CVE-2026-133354（OLM，9.9）今天同時出現在 OpenShift 4.12 與 OpenShift Pipelines 1.24.5 的公告裡，見下一則 CI/CD。這個 CVE 在 5.0 到 4.19 的各條線修了沒有，我沒有查。
  - 離線環境的客戶要先把新版的映像同步進私有 registry 再升級。
  - 今天沒有實際安裝這些修補版，各份公告涵蓋哪些映像檔也沒有逐一比對。
- 來源：https://access.redhat.com/errata/RHSA-2026:113734 （2026-12-17）；https://access.redhat.com/errata/RHSA-2026:113735 、https://access.redhat.com/errata/RHSA-2026:113736 、https://access.redhat.com/errata/RHSA-2026:115818 、https://access.redhat.com/errata/RHSA-2026:113728 （都是 2026-12-17）。讀了 Red Hat Product Errata 的清單、五份公告的標題、等級與 CVE 清單，以及上面列出分數的那十個 CVE 的 Red Hat CVE 頁面；其餘 CVE 沒有查，RHSA-2026:113727 與各份 RHBA 沒有打開。

### CI/CD：Red Hat 發布 OpenShift Pipelines 1.24.5（RHSA-2026:117886、RHSA-2026:117908，Important），修補 CVE-2026-151698（8.5）與 CVE-2026-133354（9.9）等 8 個 CVE

→ [產品頁](../../products/cicd.md)

- 類別：安全公告
- 內容：
  - OpenShift Pipelines：Red Hat Product Errata 在 2026-12-17 列出三份 1.24.5 的安全公告。RHSA-2026:117886 與 RHSA-2026:117908 的等級是 Important；RHSA-2026:118008 的等級欄是 None，只列 CVE-2026-116591。
  - RHSA-2026:117886 與 RHSA-2026:117908 列的 CVE 是這 8 個：CVE-2026-116587、CVE-2026-116591、CVE-2026-133354、CVE-2026-151698、CVE-2026-46600、CVE-2026-78661、CVE-2026-78669、CVE-2026-84445。哪一份列了哪幾個，我沒有分開記。
  - CVE-2026-151698：Red Hat 的 CVE 頁面寫的是 OpenShift Pipelines operator（上游是 tektoncd operator）的權限問題，等級 Important，CVSS 8.5，公開日 2026-12-09。頁面標題後半被截掉，細節沒有讀到。
  - CVE-2026-133354：Operator Lifecycle Manager（OLM）的問題，等級 Important，CVSS 9.9，公開日 2026-12-08。今天 OpenShift 4.12.106 的公告也列了它，見上一則。
  - 同一天另有 RHEA-2026:117682（OpenShift Pipelines 1.25.0 的另一份 enhancement 公告），1.25.0 昨天已經寫過，不算今天的新版本。文件站入口今天轉到 1.24 的文件。
  - OpenShift GitOps：Red Hat Product Errata 多了 RHEA-2026:117397（v1.23.0 的 CLI 工具）與 RHBA-2026:117058，都不是新版本，1.23.0 昨天已經寫過，今天當成無更新。
  - Argo CD：三條線仍是 v3.6.7、v3.5.13、v3.4.19，沒有新的版本或公告。另外，CISA 在 2026-12-16 把 Argo CD 的舊漏洞 CVE-2024-37152 加進 KEV，見 [CVE](cve.md) 第四則；這不是新的公告，不算今天的更新。
  - GitHub Actions：actions/runner 最新仍是 v2.339.1。GitHub Changelog 12 月 16、17 日的幾篇是 Copilot 與資安功能，不是 Actions 的。
  - GitLab 仍是 19.6.4；Jenkins LTS 仍是 2.580.3；Tekton Pipelines 仍是 v1.18.1；Nexus Repository 仍是 3.99.2。JFrog Artifactory 的 Self-Managed 版號仍然要登入才看得到。
- 對我們的影響：用 OpenShift Pipelines 的客戶今天要看；其他 CI/CD 工具今天沒有新版本。
  - OpenShift Pipelines 1.24 線的客戶：排更新到 1.24.5。operator 是從 OperatorHub 更新的，離線環境要先把新版的 operator catalog 與映像同步進來。
  - 1.25 與 1.23 兩條線有沒有同樣的修正，今天的清單上沒有看到對應的安全公告，我沒有進一步查。已經升到 1.25.0 的客戶要留意後續公告。
  - CVE-2026-151698 是 operator 的權限問題，細節我沒有讀到，沒辦法說哪一種設定風險比較高。
  - 今天沒有實際安裝 1.24.5。
- 來源：https://access.redhat.com/errata/RHSA-2026:117886 （2026-12-17）；https://access.redhat.com/errata/RHSA-2026:117908 、https://access.redhat.com/errata/RHSA-2026:118008 （都是 2026-12-17）。讀了 Red Hat Product Errata 的清單、三份公告的等級與 CVE 清單，以及 CVE-2026-151698、CVE-2026-133354 的 Red Hat CVE 頁面（前者只讀到標題前半、等級與分數）；其餘六個 CVE 沒有查，RHEA 與 RHBA 沒有打開內文。

### Palsys One：HCL AppScan on Cloud「New on December 17, 2026」，DAST 引擎更新到 10.13.1，新增偵測 Ruby2Shell（CVE-2026-132825）的侵入式測試

→ [產品頁](../../products/palsys-one.md)

- 類別：新功能
- 內容：
  - HCL AppScan on Cloud 的 What's new 頁面最上面多了「New on December 17, 2026」，上一次讀到的最上面一筆是「New on December 15, 2026」。
  - DAST 引擎：Dynamic analysis engine 更新到 10.13.1。
  - Vulnerable Component database 更新到 1.15，多了 53 個 CVE 的檢查，頁面點名的有 Java4Shell 與 NGINX2Shell。
  - Ruby2Shell 的測試：新增一個獨立的侵入式（invasive）DAST 測試，用來偵測 Ruby2Shell（CVE-2026-132825）。Complete 與 Invasive 兩個測試政策預設會開；自訂政策要自己把「Ruby String Case Conversion Heap Buffer Overflow (Ruby2Shell, CVE-2026-132825)」這個測試打開。
  - 另有新的安全規則，頁面沒有逐條列出。
  - AppScan 360° 的 What's new 頁面今天沒有變動，仍是 2.2.0。
- 對我們的影響：Palsys One 的底層是 HCL AppScan 的雲端掃描。有兩件事要讓客戶知道：第一，Ruby2Shell 的測試是侵入式的，對正式環境的網站跑之前要先評估，頁面沒有寫這個測試對目標系統會造成什麼影響。第二，用自訂測試政策的客戶不會自動得到這個測試，要自己打開。這一樣是偵測不是修補，有 Ruby 應用程式的客戶還是要更新 Ruby。SAST 與 IAST 有沒有對應的規則，頁面這一筆沒有寫。
- 來源：https://help.hcl-software.com/appscan/ASoC/appseccloud_whats_new_cm.html （New on December 17, 2026）。讀了這一筆的全部內容；今天沒有實際跑掃描，Ruby2Shell 測試的效果與對目標系統的影響沒有測。

#### 今日無更新

20 項，名單與各產品目前的版本見 [26 項產品現況](../../products/README.md)。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。沒有嘗試登入。

以下是個別來源或個別項目沒能確認，或有變動但不算產品更新，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- Rancher / RKE2：v2.16.1 在讀的時候還沒有出現在 GitHub Releases；有沒有暫時的緩解方式沒有看到；RKE2 兩個版本的日期是 Dec 02 2026，是文件今天才補上還是先前沒有比對出來無法判斷；RKE2 的 release notes 內容沒有逐條讀。
- OpenShift：4.12、4.14、4.18 目前的支援階段沒有查；RHSA-2026:113727 與各份 RHBA 沒有打開；各份公告涵蓋哪些映像檔沒有逐一比對；文件站入口今天恢復了，release notes 沒有重新讀。
- CI/CD：JFrog Artifactory 的 Self-Managed 版號要登入才看得到，今天仍無法確認；CVE-2026-151698 的細節沒有讀到；1.25 與 1.23 兩條線有沒有同樣的修正沒有查。
- Palsys One：今天沒有實際跑掃描，Ruby2Shell 測試的效果與對目標系統的影響沒有測；SAST 與 IAST 有沒有對應的規則，頁面這一筆沒有寫。
- JBCS httpd：Red Hat 文件站的 JBCS 文件今天列出「2.4.62 Service Pack 9 Release Notes」（昨天還只列到 Service Pack 8）。SP9 昨天的晨報已經依 Red Hat Product Errata 寫過，今天只是文件補上，不算今天的更新；release notes 的內容今天沒有讀。
- JBCS httpd：CISA 在 2026-12-16 把 Apache HTTP Server 的舊漏洞 CVE-2024-38474 加進 KEV，寫在 [CVE](cve.md) 第四則；JBCS 是哪一個 Service Pack 修的，今天沒有查。
- OpenShift 與 Rancher / RKE2：Linux kernel 的 CVE-2026-145930（Dirty Wrap）和節點的 kernel 有關，寫在 [CVE](cve.md) 第三則；今天沒有讀到 Red Hat 或 SUSE 對它的公告。
- QSE：文件站的 What's new 頁仍只列到 2.3.3.2，IBM 安全公告查詢最上面仍是 node/7300655，當成無更新。
- Vault：最新仍是 2.2.2，當成無更新。HashiCorp 的安全公告清單用一般方式讀回 429，改用瀏覽器開，最上面仍是 HCSEC-2026-64。
- NKP：Nutanix 安全公告清單最上面仍是 #0066，產品更新頁最新仍是 NKP 2.19，當成無更新。各份 PDF 今天沒有重新下載比對。
- CI/CD/Argo CD：Releases 頁另有 v3.7.0-rc1，是預先發行版，不算新版本。
- CI/CD/OpenShift GitOps：Red Hat Product Errata 多了 RHEA-2026:117397（v1.23.0 的 CLI 工具）與 RHBA-2026:117058，不是新版本，當成無更新；文件站入口仍轉到 1.23 的文件。
- CI/CD/Nexus Repository：發行說明頁的長度和昨天略有不同，版本清單相同，最新仍是 3.99.2，當成無更新。
- NeuVector：舊的 SUSE 文件網址仍回 404，讀的是 https://open-docs.neuvector.com/releasenotes/5x ，最新仍是 5.7.0。
- Confluent Platform：安全公告頁用一般方式讀回 403，改用瀏覽器開，最新仍是 8.4.1，清單最上面和昨天相同。
- WebSphere Application Server、WebSphere Liberty、MQ 等 IBM 產品：IBM 安全公告的 10 個查詢結果都和昨天相同。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：OpenShift Pipelines；無法確認的：JFrog Artifactory（Self-Managed 的發行說明要登入才看得到）。
