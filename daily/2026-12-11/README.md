# 晨報 2026-12-11（星期五）｜摘要

**今天最需要注意的一件事**：Red Hat 的 RHSB-2026-022 確認 CVE-2026-133354（CVSS 9.9）也影響 OpenShift 4，4.x 的修補還沒出；有 namespace edit 或 admin 權限的租戶可能提升到 cluster-admin；5.0.4 的既有叢集還要另外套 OLMConfig。 → [產品動態](products.md)

## 產品動態

26 項：有更新 5、無更新 19、無法確認 1、無公開來源 1。CI/CD 有六個工具更新，各寫一列，所以下表共 10 列。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [OpenShift](../../products/openshift.md) | RHSB-2026-022（Updated December 10, 2026）：CVE-2026-133354（CVSS 9.9）也影響 OpenShift 4，4.x 修補還沒出；另有 4.15.72 與 4.13.74 的安全更新（2026-12-10） | 要。OpenShift 4 先盤點 7 個有提權路徑的 operator 與有 namespace edit、admin 權限的人；5.0.4 的既有叢集要另外套 `OLMConfig`，套之前先看 RoleBinding |
| [Concert](../../products/concert.md) | IBM 兩張安全公告（10 December 2026）：Concert Workflows 85 個 CVE，修正版 3.0.1.1；CVE-2025-56005（CVSS 9.8）影響到 3.1.0.3，修正是 3.1.0.4-patch01 | 要。所有現有安裝都在第二張的範圍內；修補從 IBM Entitled Registry 取得，離線環境要先鏡像映像 |
| [NKP](../../products/nkp.md) | Nutanix 安全公告 #0062（Critical，Dec 09, 2026），受影響產品列「All Products」，主題是 CVE-2026-98432「TCP Ghost」；NKP 版本仍是 2.19 | 先讀公告。公告的 PDF 沒有讀，NKP 實際受不受影響還不知道；請登入 Nutanix Support Portal 讀 #0062 全文 |
| [JBoss EAP](../../products/jboss-eap.md) | 容器映像 errata RHBA-2026:112924（2026-12-10），EAP 8.1 for RHEL 9 映像的錯誤修正；EAP 版本仍是 8.1 Update 9.1 | 不急。用官方 EAP 8.1 映像的，下次重建映像時用新的基底；VM 上的安裝不用動 |
| [CI/CD/GitLab](../../products/cicd.md) | Patch Release 19.6.3、19.5.10、19.4.12（December 9, 2026）：30 項安全修正，最高是 CVE-2026-109113（CVSS 8.5） | 要。自建 GitLab 的排這一版，各升到自己那條線的修補版 |
| [CI/CD/GitHub Actions](../../products/cicd.md) | runner v2.339.0（2026-12-10）：更新內建的 Docker、Buildx、dotnet SDK 與 Node | 自架 runner 且關掉自動更新或在離線環境的，排入例行更新；其餘不用動 |
| [CI/CD/Argo CD](../../products/cicd.md) | v3.6.6、v3.5.12、v3.4.18（2026-12-10）：Helm 升到 4.3.3 修 GHSA-93vf-7wpc-3qjq；`values.schema.json` 用外部 `$ref` 的 chart 會同步失敗 | 要，但升級前先在測試環境檢查有沒有 chart 用到外部 `$ref` |
| [CI/CD/Flux](../../products/cicd.md) | v2.10.2（2026-12-10）：Helm 升到 v4.3.3 修三個安全公告，加上 OCI layer digest 驗證 | 排入例行更新；用外部 `$ref` 的 chart 建議先在測試環境確認 |
| [CI/CD/Sonatype Nexus Repository](../../products/cicd.md) | 3.99.2（December 10, 2026）：三項錯誤修正 | 不急。已經在 3.99 線的，下次維護時升到 3.99.2 |
| [CI/CD/OpenShift GitOps](../../products/cicd.md) | v1.22.6、v1.21.10、v1.20.14 安全更新（2026-12-10，Important）：修 CVE-2026-77299 與 CVE-2026-78659（CVSS 都是 7.5） | 要。更新設成手動核准的要去核准 InstallPlan；離線環境要先鏡像新的 operator 映像 |

無法確認：

- Software Risk Manager (SRM)：release notes 要登入才看得到，沒有公開的安全公告頁。

## CVE 重大新聞

5 則，前兩則與我們的產品線相關（JBCS httpd、OpenShift 的 RHCOS）；CISA KEV 今天新增 3 筆（CVE-2026-147577、CVE-2026-136858、CVE-2026-0342）。→ [完整內容](cve.md)

- 【與我們的產品線相關】CVE-2026-137827：Apache HTTP Server 的 mod_http2 重大漏洞，可能遠端執行程式；2.4.72 已修，Red Hat 列 JBCS httpd 受影響、還沒有修補
- 【與我們的產品線相關】CVE-2026-143204、CVE-2026-143466：Linux TCP/IP 兩個本機提權漏洞「Use-After-Rebirth」，一般使用者可以拿到 root，攻擊程式已公開；RHEL 與 OpenShift 的 RHCOS 還沒有修補
- CVE-2026-147577：Fortinet FortiManager 與 FortiAnalyzer 不需登入就能遠端執行，CVSS 9.6，已被利用並列入 CISA KEV
- CVE-2026-142748（NemesIIS）後續：嘗試利用從 126 次增加到 12,390 次以上，攻擊者偷走 machine key，只裝修補擋不住再次進入
- CVE-2026-52910：Linux kernel 的 BPF reuseport 競爭條件被列入 CISA KEV，10 月有人在 LLM 輔助的攻擊裡試著用它

## 新知識

4 則：架構與實務 1 則、原廠新功能 1 則、新工具與開源專案 1 則、新攻擊手法與防禦技術 1 則。今天是星期五，有本週回顧（36 則）與本週動手題。→ [完整內容](knowledge.md)

- Linkerd 的 federated anchors：多叢集共用一張 trust anchor 時，中間多放一層「叢集 anchor」，憑證輪替就能一個叢集一個叢集做
- Cloudflare Cloud Workload Security（beta）：在雲端 API 的請求路徑上放一個代理，不合政策的建立請求當場擋下
- Cloudflare 的 security-audit skill 新版：給 AI coding agent 用的資安稽核流程，主張「修掉被依賴的規則，不是只修那個 bug」
- Red Hat 與 IBM 的 Lightwell：補了 1,000 多個沒有 CVE 編號的開源漏洞，重點是把修補 backport 回企業實際在跑的舊版本

## 台灣 IT 重大事件

5 則。→ [完整內容](taiwan.md)

- 資安院呼籲儘速修補 ASP.NET 的 CVE-2026-142748（NemesIIS）：列出暫時緩解做法與要檢查的日誌，Windows Server 2012 沒有修補
- TVN-202612005：中菲電腦的電腦特權帳號管理系統有兩個高風險漏洞，1.0.1.5 以前的版本要更新到 5.0.0.0
- 衛福部公布醫療資安韌性四大布局：四個區域韌性中心、中央 SOC、「資安十全十美」20 項要求與三份指引
- Shadowserver：全球 34,836 台 Exchange 暴露在零時差漏洞 CVE-2026-145693 之下，台灣 559 台，排第 14
- 技鋼的 GAIFA AI 算力中心在土城啟用：裸機出租，兩櫃 GB300 NVL72 共 144 顆 GPU，資料 7 天內清除

## 全世界 AI 新功能及重大事件

5 則，都和我們的產品線沒有直接關係。→ [完整內容](ai.md)

- OpenAI 公布 ChatGPT 的用電與用水：每次請求平均 2.9 Wh，中位數 0.33 Wh，九成的請求在 2.7 Wh 以下
- OpenRouter 2026 年度報告：agent 用掉 79% 的 token，開放權重模型的占比從 31% 升到 78%，每百萬 token 的價格降 84%
- Google AI Ultra 訂閱可以用在七個第三方 coding agent：試行到 2027-01-09，額度另外計算
- Google 的 SynthID Detector 更新：同時檢查 C2PA 內容憑證與多家廠商的浮水印，Verify AI API 的圖片功能正式推出
- Meta 的 Muse AI 在臺灣上線：整合進 Facebook 與 Messenger，代理操作要經過 Sentinel 核准

## 清單維護

- 來源清單今天沒有修正，沒有送 PR。
- 109 個來源都重新打開過，13 個的比對紀錄有改。
- 更正昨天的數字：CISA KEV 加入日期 2026-12-09 的是 6 筆不是 4 筆，多出 CVE-2026-52910 與 CVE-2026-23871；今天共 1824 筆。
- Rancher 文件站的安全公告頁表格仍是空的（連續八天）；v2.16.0 的 release notes 網址仍回 404。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
