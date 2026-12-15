# 產品動態｜2026-12-16

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

上一份晨報是 2026-12-15，這一份是那之後的變化。26 項：有更新 7、無更新 17、無法確認 1、無公開來源 1。有更新的 7 項是 OpenShift、WebSphere Liberty、QSE、CI/CD（GitLab、Argo CD）、Black Duck SCA、JBoss EAP、Palsys One，各寫一則，共 7 則。

今天要緊的有三則。第一則：Red Hat 在 2026-12-15 對 OpenShift 5.0.5、4.22.26、4.21.46、4.19.59 再發布四份 Critical 等級的安全公告，版本號和昨天寫的一樣，但等級提高了。第二則：IBM 發布兩份 WebSphere Liberty 的安全公告，修正版要到 2027 年第一季，現在只有 interim fix。第四則：GitLab 發布 Critical 的修補版，自己架 GitLab 18.7.0 以後版本的客戶都在範圍裡。

另外四則：QSE 的安全公告與修正版 2.4.0.0；Black Duck SCA 的 release notes 換成 2026.11.0，文件容器從部署套件移除，和離線安裝文件有關；JBoss EAP 7.4 ELS 的容器映像更新；HCL AppScan on Cloud 的 IAST 加入 NemesIIS 的偵測規則。

IBM 的兩份 Liberty 公告在查詢結果裡掛在「WebSphere Application Server」名下，但受影響的只有 Liberty，所以 WebSphere Application Server（traditional）今天是無更新。JFrog Artifactory 仍然讀不到 Self-Managed 的版號，寫在第四則與最下面的各工具狀態裡。

### OpenShift：Red Hat 在 2026-12-15 對 5.0.5、4.22.26、4.21.46、4.19.59 再發布四份 Critical 等級的安全公告，CVE 清單裡有 CVE-2026-132825（ruby，9.8）與 CVE-2026-99362（核心的 nfsd，9.4）

→ [產品頁](../../products/openshift.md)

- 類別：安全公告
- 內容：
  - 昨天的晨報寫過 2026-12-14 發布的七份 Important 與 Moderate 公告。Red Hat Product Errata 在 2026-12-15 對同樣的版本號再發布一批公告，其中四份的等級是 Critical，下面逐份列出。版本號沒有變，仍是 5.0.5、4.22.26、4.21.46、4.20.50、4.19.59。
  - RHSA-2026:113675：OpenShift Container Platform 5.0.5，Critical，CVE 清單共 39 個，裡面有 CVE-2026-99362、CVE-2026-132825、CVE-2026-11622、CVE-2026-33278、CVE-2026-64531、CVE-2026-80778。對應的 RPM 公告是 RHSA-2026:113674。
  - RHSA-2026:113670：OpenShift Container Platform 4.22.26 bug fix and security update，Critical，CVE 清單共 51 個，裡面有 CVE-2026-99362、CVE-2026-132825、CVE-2026-6554、CVE-2026-33278、CVE-2026-80778、CVE-2026-80842。
  - RHSA-2026:113695：OpenShift Container Platform 4.21.46，Critical，CVE 清單共 7 個：CVE-2022-49022、CVE-2026-132825、CVE-2026-78667、CVE-2026-80951、CVE-2026-97031、CVE-2026-97687、CVE-2026-97689。
  - RHSA-2026:113700：OpenShift Container Platform 4.19.59，Critical，CVE 清單共 7 個：CVE-2022-49022、CVE-2026-132825、CVE-2026-21441、CVE-2026-47766、CVE-2026-80951、CVE-2026-97687、CVE-2026-97689。對應的 RPM 公告是 RHSA-2026:113699。
  - 同一天另有四份 Important：RHSA-2026:113694（4.21.46 的套件）、RHSA-2026:113669（4.22.26 的套件，清單裡有 CVE-2026-78667、CVE-2026-97031、CVE-2026-114613、CVE-2026-39834、CVE-2026-94440）、RHSA-2026:113688（4.20.50 security and extras，清單裡有 CVE-2026-84503、CVE-2026-33814、CVE-2026-97687、CVE-2026-97689）、RHSA-2026:113702（4.19.59 security and extras）。
  - 昨天沒看到的 4.21.46 本體公告今天看到了：RHSA-2026:113696（4.21.46 bug fix and security update，Important，發布時間是 2026-12-14），CVE 清單共 18 個。
  - 4.20.50 今天沒有看到 Critical 等級的公告。
  - Red Hat 的 CVE 頁面對兩個 Critical 的說明：CVE-2026-132825 是 ruby 在字串大小寫轉換時的 heap-based buffer overflow，Critical，CVSS 3.1 是 9.8，受影響的是 Ruby 3.3.14、3.4.13、4.0.10 之前的版本，要用到非 UTF-8 的編碼（例如 ISO-8859-1、Windows-1252）才會觸發。CVE-2026-99362 是 Linux 核心 nfsd 處理特製的 SEQUENCE compound 請求時的越界寫入，Critical，CVSS 是 9.4；Red Hat 寫 RHEL 預設不啟用 nfsd，有開 NFSv4.1 或 4.2 伺服器的才會暴露。
  - 另外兩個：CVE-2026-33278 是 unbound 的 DNSSEC use-after-free，Important，8.1，Unbound 預設不啟用；CVE-2022-49022 是 Moderate，7.1。
  - 文件站的入口今天仍是 5.0 的文件。
- 對我們的影響：客戶的 OpenShift 5.0、4.22、4.21、4.19 四條版本線，昨天排的修補版今天多了 Critical 等級的理由，版本號不變。
  - 已經照昨天的公告在準備 5.0.5、4.22.26、4.21.46、4.19.59 的客戶：目標版本不用改，優先順序可以往前排。同一個版本號有兩份以上的公告，各自涵蓋哪些映像檔，以各份公告的內容為準，我沒有逐一比對。
  - 兩個 Critical 的 CVE 都有觸發條件（ruby 要用到非 UTF-8 編碼、nfsd 要有開 NFS 伺服器）。它們在 OpenShift 叢集裡實際能不能被打到，公告沒有寫，不要對客戶說成「一定會被打」，也不要說成「沒有影響」。
  - 在 4.20 的客戶：今天沒有 Critical 的公告，維持昨天的 4.20.50。
  - 離線安裝的客戶：鏡像同步的清單以各份公告為準；RHSB-2026-022 的 OLMConfig 緩解設定仍然要套，這一點今天沒有變。
- 來源：https://access.redhat.com/errata/RHSA-2026:113695 （2026-12-15）。其餘各份的網址是把最後的編號換成各自的 RHSA 編號。讀的是 Red Hat Product Errata 的清單、各份公告的等級與 CVE 清單，以及 Red Hat 對 CVE-2026-132825、CVE-2026-99362、CVE-2026-33278、CVE-2022-49022 的 CVE 頁面；其餘 CVE 沒有逐一查，修補版今天沒有實際安裝。

### WebSphere Liberty：IBM 在 2026-12-15 發布兩份安全公告，CVE-2026-92877（JAXB 的 XXE，CVSS 4.0 8.3）與 CVE-2026-136658（錯誤訊息洩漏敏感資訊，CVSS 3.1 7.7），目前只有 interim fix

→ [產品頁](../../products/websphere-liberty.md)

- 類別：安全公告
- 內容：
  - node/7300748（15 Dec 2026）：IBM WebSphere Application Server Liberty 受 JAXB 的 XML external entity（XXE）注入漏洞影響，CVE-2026-92877。CVSS 4.0 的 base score 是 8.3，公告標示分數來源是 emo@eclipse.org。
  - 這一份受影響的是 Liberty 17.0.0.3 到 26.0.0.11，而且要啟用 jaxb-2.2、xmlBinding-3.0 或 xmlBinding-4.0 其中一個 feature。修正方式是裝 APAR DT507490 的 interim fix，或更新到 Liberty 27.0.0.1 以後的版本（公告寫預計 1Q2027）。Workarounds 寫沒有。
  - node/7300691（15 Dec 2026）：IBM WebSphere Application Server Liberty 的錯誤訊息會帶出敏感資訊，CVE-2026-136658。CVSS 3.1 是 7.7，公告標示分數來源是 IBM，攻擊者需要低權限的帳號。
  - 這一份受影響的是 Liberty 17.0.0.3 到 26.0.0.11，而且要啟用 restConnector-1.0 或 restConnector-2.0。修正方式是裝 APAR DT508623 的 interim fix，或更新到 Liberty 27.0.0.1 以後的版本（預計 1Q2027）。Workarounds 寫沒有。
  - 兩份公告在 IBM 的查詢結果裡掛在「WebSphere Application Server」這個產品名下，但受影響的版本只列 Liberty，沒有列 traditional 的 9.0 或 8.5；WebSphere Application Server（traditional）今天列為無更新。
  - Liberty 的最新版本仍是 26.0.0.11。
- 對我們的影響：客戶的 Liberty 只要在 17.0.0.3 到 26.0.0.11 之間，而且有開上面那幾個 feature，就在範圍裡。
  - 先查 server.xml 的 featureManager：有沒有 jaxb-2.2、xmlBinding-3.0、xmlBinding-4.0、restConnector-1.0、restConnector-2.0。要注意 feature 可能是被其他 feature 帶進來的，只看 server.xml 可能會漏，實際載入的 feature 以伺服器啟動時的訊息為準。
  - 修正版 27.0.0.1 要到 2027 年第一季，現在能做的只有裝 interim fix。離線環境的客戶要先從 Fix Central 把 interim fix 下載好再帶進去。
  - restConnector 是遠端管理用的 REST 介面，照理不該對外開放；有開的客戶可以順便檢查誰連得到。這是我的判斷，公告沒有這樣寫。
- 來源：https://www.ibm.com/support/pages/node/7300748 （15 Dec 2026）；第二份是 https://www.ibm.com/support/pages/node/7300691 （15 Dec 2026）。兩份公告都讀了受影響版本、修正方式與 CVSS；interim fix 今天沒有實際下載或安裝。

### QSE：IBM 在 2026-12-15 發布安全公告 node/7300655，Quantum Safe Explorer 2.2.2 到 2.3.3.2 受多個第三方元件漏洞影響，修正版是 2.4.0.0

→ [產品頁](../../products/qse.md)

- 類別：安全公告
- 內容：
  - 公告標題是「IBM Quantum Safe Explorer is affected by multiple vulnerabilities」，頁面的建立日期是 12/15/2026，IBM 的查詢清單把它的嚴重度列為 Low。
  - 頁面上不重複的 CVE 編號我數到 216 個，都是第三方元件的漏洞。我核對過編號與分數的有三個：CVE-2026-82596（3.3）、CVE-2026-56851（7.5）、CVE-2026-59171（5.9）。其餘沒有逐一查。
  - 受影響的版本是 2.2.2 到 2.3.3.2。修正方式是更新到 2.4.0.0，從 Passport Advantage 下載。
  - QSE 文件站的 What's new 頁今天仍只列到 2.3.3.2，還沒有 2.4.0.0 的說明。
- 對我們的影響：客戶 POC 或已安裝的 QSE 只要是 2.2.2 到 2.3.3.2，都在範圍裡。QSE 是掃描工具，不是對外提供服務的系統，IBM 的清單也只列 Low，不必當成緊急事件；但 2.4.0.0 已經可以從 Passport Advantage 下載，之後新做的 POC 與離線安裝包建議直接用 2.4.0.0。2.4.0.0 有哪些功能變動，文件站還沒有寫，安裝前要先看下載頁附的說明。
- 來源：https://www.ibm.com/support/pages/node/7300655 （12/15/2026）。讀了公告的受影響版本與修正方式，CVE 只核對了三個；2.4.0.0 今天沒有實際下載或安裝。

### CI/CD/GitLab：2026-12-15 發布 Critical Patch Release 19.6.4、19.5.11、19.4.13，修補 ExifTool 的 CVE-2026-151084；同一天 Argo CD 發布 v3.6.7 與 v3.4.19

→ [產品頁](../../products/cicd.md)

- 類別：新版本與安全公告
- 內容：
  - GitLab 在 December 15, 2026 發布 Critical Patch Release：19.6.4、19.5.11、19.4.13，適用 Community Edition 與 Enterprise Edition。
  - 修的是 CVE-2026-151084：ExifTool 13.20 到 13.68 之前的版本，在複製標籤時會把圖片中繼資料裡特製 JSON 物件的內容當成 Perl 程式執行。GitLab 把它列為 Critical，寫在某些條件下可能導致在 GitLab 上執行程式碼。
  - 受影響的是 GitLab CE/EE 從 18.7.0 起、19.4.13 之前的所有版本，19.5 在 19.5.11 之前，19.6 在 19.6.4 之前。
  - GitLab.com 已經修補；GitLab Dedicated 的客戶不用動作。自己編譯安裝的要把 ExifTool 更新到 13.68 以後。
  - 公告給的檢查線索：記錄檔裡出現「Workhorse ExifTool strip Perl error」。
  - Argo CD 在 2026-12-15 發布 v3.6.7 與 v3.4.19，都是修問題的版本，今天沒有看到新的 v3.5.x。release notes 列的修正包括：狀態徽章的 SVG 文字做跳脫、不再把用戶端自己帶的 Argo CD 標頭轉送給 extension 後端、拒絕隱含的 bare git repository、修正 ARGOCD_GPG_ENABLED；v3.6.7 另修 PodLogs 遇到循環 parentRefs 時的堆疊溢位；v3.4.19 另修 ApplicationSet progressive sync 的 maxUpdate 與 project destinations 裡排除式的 namespace。Argo CD 的 GitHub Security Advisories 沒有新公告。
  - 其餘工具今天都確認過、沒有更新：Jenkins、GitHub Actions、Azure DevOps、Tekton（最新仍是 v1.19.0 與 2026-12-14 的 LTS 修補版）、OpenShift Pipelines、OpenShift GitOps、Flux、Harbor、Sonatype Nexus Repository。
  - JFrog Artifactory 仍然無法確認：Self-Managed 的發行說明要登入才看得到，沒有嘗試登入；公開的 JFrog Security Advisories 頁今天沒有變動。
- 對我們的影響：自己架 GitLab（Self-Managed）的客戶，18.7.0 以後的版本都在範圍裡，這是今天 CI/CD 最要緊的一件。
  - GitLab 會用 ExifTool 清除上傳圖片的中繼資料，所以能上傳圖片的使用者就可能碰到這條路徑。實際要什麼條件才能執行程式碼，公告只寫「certain conditions」，沒有寫細節。
  - 建議客戶直接升到所在版本線的修補版（19.6.4、19.5.11 或 19.4.13）。18.7 到 19.3 的版本線公告沒有列修補版，要升到有修補的版本線。
  - 離線安裝的客戶要先把新版套件或映像檔帶進去。
  - 用 Argo CD 的客戶：v3.6.7 與 v3.4.19 沒有對應的安全公告，照一般的修補節奏排即可；用 Red Hat OpenShift GitOps 的要等 Red Hat 自己的 errata，今天沒有新的。
- 來源：https://docs.gitlab.com/releases/patches/patch-release-gitlab-19-6-4-released/ （December 15, 2026）；Argo CD：https://github.com/argoproj/argo-cd/releases （2026-12-15）。讀了 GitLab 的公告全文與 Argo CD 兩個版本的 release notes；修補版今天沒有實際安裝。

### Black Duck SCA：release notes 頁在 12/15/2026 換成 2026.11.0，文件容器從部署套件移除；離線環境的產品內說明連結改指向本機提供的 PDF

→ [產品頁](../../products/black-duck-sca.md)

- 類別：新版本
- 內容：
  - Black Duck SCA 的 release notes 頁現在顯示「Version 2026.11.0」，頁面日期是 12/15/2026；上一次讀到的是 2026.7.2。
  - Announcements 頁（同樣是 12/15/2026）寫：從 Black Duck SCA 2026.11.0 開始，專用的文件容器（documentation container）已從部署套件移除，目的是降低系統資源需求。
  - 連得到網路的部署（Connected deployments）：產品裡的說明連結會連到外部集中的文件入口，對應安裝的版本。
  - 離線的部署（Air-gapped deployments）：產品裡的說明連結會指向本地化的 PDF 文件（英文、簡體中文、日文），由網頁伺服器在本機提供。
  - 「New and changed features」那一頁今天打開後沒有取到內容，2026.11.0 的功能變動、修正項目與升級注意事項都沒有讀到。
- 對我們的影響：我們的客戶多半是離線安裝，這一版和安裝文件直接有關。
  - 文件容器移除之後，部署套件裡的容器清單會少一個。我們現有的離線安裝文件裡列映像檔、檢查容器狀態的步驟，升到 2026.11.0 時要對照新的清單改；實際少的是哪一個映像檔名稱，公告沒有寫，要以 2026.11.0 的安裝套件為準。
  - 離線環境的說明文件只有英文、簡體中文、日文的 PDF，沒有繁體中文。
  - 功能變動那一頁沒有讀到，現在還不能對客戶說 2026.11.0 多了什麼、能不能直接從 2026.7.x 升上去。明天再讀一次。
- 來源：https://docs.blackduck.com/r/blackduck/latest/black-duck-documentation/black-duck-sca-release-notes.html （頁面日期 12/15/2026）。讀了 release notes 頁的版本與 Announcements 頁；New and changed features 頁沒有取到內容，2026.11.0 今天沒有實際安裝。

### JBoss EAP：Red Hat 在 2026-12-15 發布 RHBA-2026:115233，更新 EAP 7.4 ELS on RHEL 8 的容器映像，帶進 expat 的安全修正

→ [產品頁](../../products/jboss-eap.md)

- 類別：修補
- 內容：
  - RHBA-2026:115233（2026-12-15）：標題是「updated Red Hat JBoss Enterprise Application Platform 7.4 ELS on RHEL 8 container images」。
  - 公告寫這次更新是為了帶進 RHSA-2026:114262（expat 的安全更新），涉及 CVE-2026-128241 與 CVE-2026-137992。公告列的 CVE 共 8 個，我只核對了這兩個。
  - 這是容器映像的重新建置，EAP 本身的版本沒有變。EAP 8.1 與 8.2 的映像今天沒有新的 errata。
  - EAP 最新仍是 8.1 Update 9.1；文件站版本選單上 8.2 仍標示 beta。
- 對我們的影響：只和在 OpenShift 上用 EAP 7.4 ELS 容器映像的客戶有關：可以排重新拉取映像並重新部署。用 ZIP 或 RPM 安裝在主機上的 EAP 不受這張 errata 影響，expat 是作業系統的套件，要走 RHEL 自己的更新。離線環境的客戶要先把新的映像同步進內部的 registry。
- 來源：https://access.redhat.com/errata/RHBA-2026:115233 （2026-12-15）。讀了 Red Hat Product Errata 的清單與這張 errata 的說明；新的映像今天沒有實際拉取。

### Palsys One：HCL AppScan on Cloud「New on December 15, 2026」，IAST 的 .NET agent 1.17.7 加入 CVE-2026-142748（NemesIIS）與 CVE-2026-145705（IIS2Bleed）的偵測規則

→ [產品頁](../../products/palsys-one.md)

- 類別：新功能
- 內容：
  - HCL AppScan on Cloud 的 What's new 頁面最上面多了「New on December 15, 2026」，上一次讀到的最上面一筆是「New on December 14, 2026」。
  - 這一筆只有一項，在 Interactive analysis（IAST）底下：IAST .NET agent（1.17.7）加入 CVE-2026-142748（NemesIIS）與 CVE-2026-145705（IIS2Bleed）的偵測規則。
  - AppScan 360° 的頁面今天沒有變動，最新仍是 2.2.0。
- 對我們的影響：Palsys One 的底層是 HCL AppScan 的雲端掃描。NemesIIS 是這一週被大量利用的 ASP.NET 漏洞，客戶如果有 .NET 應用程式並且用了 IAST，把 agent 更新到 1.17.7 之後就能偵測這兩個漏洞。要講清楚的是：這是偵測，不是修補，伺服器還是要裝 Microsoft 的更新。沒有用 IAST 的客戶（只用 SAST 或 DAST）這一筆沒有影響；DAST 有沒有對應的規則，頁面這一筆沒有寫。
- 來源：https://help.hcl-software.com/appscan/ASoC/appseccloud_whats_new_cm.html （New on December 15, 2026）。讀了這一筆的全部內容；1.17.7 的 agent 今天沒有實際安裝，偵測效果沒有測。

#### 今日無更新

17 項，名單與各產品目前的版本見 [26 項產品現況](../../products/README.md)。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。沒有嘗試登入。

以下是個別來源或個別項目沒能確認，或有變動但不算產品更新，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- OpenShift：同一個版本號的多份公告各自涵蓋哪些映像檔沒有逐一比對；兩個 Critical 的 CVE 在 OpenShift 叢集裡能不能被利用，公告沒有寫；4.20.50 今天沒有看到 Critical 的公告。
- WebSphere Liberty：interim fix 今天沒有實際下載或安裝；27.0.0.1 的確切日期公告只寫 1Q2027。
- QSE：文件站的 What's new 頁還沒有 2.4.0.0 的說明，功能變動無法確認；216 個 CVE 只核對了三個；2.4.0.0 沒有實際下載。
- CI/CD：JFrog Artifactory 的 Self-Managed 版號讀不到（要登入，沒有嘗試登入）；CVE-2026-151084 在 GitLab 上要什麼條件才能執行程式碼，公告沒有寫細節。
- Black Duck SCA：New and changed features 頁今天沒有取到內容，2026.11.0 的功能變動、修正項目與升級路徑都沒有讀到；被移除的映像檔名稱公告沒有寫。
- JBoss EAP：公告列的 8 個 CVE 只核對了兩個；新的映像今天沒有實際拉取。
- Palsys One：1.17.7 的 agent 今天沒有實際安裝，偵測效果沒有測；DAST 有沒有對應的規則，頁面這一筆沒有寫。
- WebSphere Application Server：IBM 的查詢把今天兩份新公告（node/7300748、node/7300691）列在「WebSphere Application Server」名下，但兩份的受影響版本只列 Liberty，沒有 traditional 的 9.0 或 8.5，當成無更新。
- Vault：HCSEC-2026-64 的頁面在 December 15, 2026 又更新一次，寫 HCP Terraform 已經完全恢復，簽章金鑰的調查沒有發現被入侵的證據，已發布的版本經驗證是真的。這是同一份公告的後續，Vault 最新仍是 2.2.2，當成無更新。
- Coverity：Polaris 更新頁「December 2026」那一筆，頁面的 Last Updated 仍是 12/14/2026；Coverity 最新仍是 2026.9.1，當成無更新。
- JBCS httpd：Red Hat Product Errata 的 JBCS 篩選最上面仍是 RHSA-2026:106969，當成無更新。
- NKP：Nutanix 安全公告清單最上面仍是 #0066，產品更新頁最新仍是 NKP 2.19，當成無更新。各份 PDF 今天沒有重新下載比對。
- CI/CD/Tekton：昨天寫的 LTS 修補版之後沒有新的 release，當成無更新。
- CI/CD/OpenShift GitOps：Argo CD 今天的 v3.6.7 與 v3.4.19 還沒有對應的 Red Hat errata，當成無更新。
- Rancher / RKE2：文件站的安全公告頁表格仍是空的（連續十三天），改用 rancher/rancher 的 GitHub Security Advisories 比對，沒有新公告。
- NeuVector：舊的 SUSE 文件網址仍回 404，讀的是 https://open-docs.neuvector.com/releasenotes/5x ，最新仍是 5.7.0。
- Confluent Platform：安全公告頁用一般方式讀回 403，改用瀏覽器開，最新仍是 8.4.1，清單和昨天相同。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：GitLab、Argo CD；無法確認的：JFrog Artifactory（Self-Managed 的發行說明要登入才看得到）。
