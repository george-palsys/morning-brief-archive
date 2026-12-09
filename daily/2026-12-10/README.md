# 晨報 2026-12-10（星期四）｜摘要

**今天最需要注意的一件事**：Red Hat 在 2026-12-08 一次發布 OpenShift 九條版本線的安全更新，裡面有三個 CVSS 9.9 的漏洞，其中兩個是低權限使用者可以把叢集元件的高權限 token 騙到自己的端點。 → [產品動態](products.md)

## 產品動態

26 項：有更新 3、無更新 21、無法確認 1、無公開來源 1。CI/CD 有三個工具更新，各寫一列，所以下表共 5 列。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [OpenShift](../../products/openshift.md) | 九張安全更新 errata（2026-12-08）：5.0.4、4.22.25、4.21.45、4.20.49、4.19.58、4.18.62、4.16.77、4.14.80、4.12.105；CVE-2026-126533、CVE-2026-141373 是 CVSS 9.9，5.0.4 另有 CVE-2026-133354（CVSS 9.9） | 要。排進客戶的修補計畫，多租戶的叢集優先；來不及升級的先照 Red Hat 的緩解方法限制對外連線；5.0 的既有叢集另外要設定 OLMConfig |
| [Vault](../../products/vault.md) | HCSEC-2026-64 後續（Updated Date December 9, 2026）：Vault 發布檔完整性已驗證，自建的 Vault 不受影響；HCP Terraform 發現未經授權的存取並暫停服務；Vault 版本仍是 2.2.2 | 可以放寬。有需要時可以下載安裝檔，照常核對雜湊值與簽章；「暫時不要自動升級」再維持幾天；有用 HCP Terraform 的等原廠通知 |
| [CI/CD/Jenkins](../../products/cicd.md) | Security Advisory 2026-12-09：12 個外掛共 18 個 CVE，Git client Plugin 的 CVE-2026-148490 是 High（OS 指令注入） | 要。先升 Git client Plugin 到 6.7.2；其餘 11 個外掛照實際安裝的清單對一次 |
| [CI/CD/Azure DevOps](../../products/cicd.md) | Azure DevOps Server Patch 10（December 8, 2026）：安全性修正，Search 加上驗證 | 自建並啟用 Search 的要排；裝完必須重新設定 Search，驗證才會生效 |
| [CI/CD/Sonatype Nexus Repository](../../products/cicd.md) | 3.98.4（December 8, 2026）加強 proxy 請求的安全檢查，3.98.5（December 9, 2026）修正 Conda 套件問題；最新版本線仍是 3.99.1 | 不急。還停在 3.98 線又有設 proxy repository 的，升到 3.98.5 或 3.99.1 |

無法確認：

- Software Risk Manager (SRM)：release notes 要登入才看得到，沒有公開的安全公告頁。

## CVE 重大新聞

5 則，都不是我們代理的產品；CISA KEV 今天新增 4 筆（CVE-2026-142748、CVE-2026-131530、CVE-2026-145717、CVE-2026-144435）。→ [完整內容](cve.md)

- CVE-2026-142748（NemesIIS）：傳統 ASP.NET 不需登入、一個 HTTP 請求就能遠端執行程式，CVSS 9.8，已被利用，CISA KEV 到期日 2026-12-12
- Microsoft 12 月例行更新：一次修 1,329 個 CVE；Exchange 零時差漏洞 CVE-2026-145693 這個月仍沒有修
- CVE-2026-131530：Cisco Secure Email Gateway 收到一封特製的信就可能被以 root 執行指令，已被利用，沒有替代的緩解方法
- CVE-2026-145717：F5 BIG-IP APM 啟用 VDI profile 時，不需登入就能讓 TMM 執行攻擊者的程式碼，已列入 CISA KEV
- CVE-2026-126124：Ivanti ITSM 的 CVSS 10 漏洞公開隔天，誘捕系統就看到疑似的嘗試利用

## 新知識

6 則：新標準與規範 2 則、架構與實務 1 則、新攻擊手法與防禦技術 1 則、原廠新功能 1 則、新工具與開源專案 1 則。今天是星期四，沒有本週回顧與動手題。→ [完整內容](knowledge.md)

- 【與我們的產品線相關】Chrome 與 Edge 從 2027-03-15 起不再信任用 ECDSA P-256 金鑰的 CA 憑證
- ENISA 成為 CVE 計畫第三個頂層根機構，與 CISA、MITRE 並列
- 【與我們的產品線相關】Red Hat：後量子密碼怎麼開始做，重點是「密碼敏捷性」與三個步驟
- gVisor 四個漏洞可以串起來逃出沙箱，在預設設定下讀寫主機的磁碟
- Red Hat AI 3.6 的 AI gateway：一個入口管多家模型供應商的流量，多數功能還是 Technology Preview
- GitHub 的 `gh secure`：一行指令替公開的 repository 打開五項基本安全設定

## 台灣 IT 重大事件

2 則，查得到出處的只有這兩則，沒有湊數。→ [完整內容](taiwan.md)

- TWCERT/CC 公布中華電信 HiCOS PKI Smart Card 的指令注入漏洞（CVE-2026-148140）：使用者開一個惡意網頁，本機就會被執行指令；3.2.5 到 3.2.8 受影響，更新到 3.2.9
- TWCERT/CC 公布奇勤科技 CI-T10 會議攝影機的重大漏洞（CVE-2026-148486）：預設沒有開啟驗證，不需登入就能改設定與重啟

## 全世界 AI 新功能及重大事件

5 則，都和我們的產品線沒有直接關係。→ [完整內容](ai.md)

- Anthropic 更新使用政策：禁止用 Claude 研發破解主流密碼技術的方法，資安驗證計畫的研究人員也不例外
- 微軟發布 AI 安全白皮書：呼籲美國國會在 2027 年上半年通過 AI 安全法案，提出五項建議
- Google 在 Workspace 推出 Gemini「minis」：使用者自己的子代理，有自己的電子郵件地址與 Google Drive 帳號
- Google 將在 12 月 15 日終止 Gemini 4 Argon，上線才兩個月；API 請求自動改導到 Carbon
- Eclipse 基金會推出 AI Registry 測試版：不綁廠商的 AI 代理元件登錄服務

## 清單維護

- 來源清單今天沒有修正，沒有送 PR。
- 109 個來源都重新打開過，7 個的比對紀錄有改。
- IBM 安全公告查詢裡 WebSphere 的 968 筆公告日期欄位整批變成 2026-12-07，公告編號沒有變，當成無更新。
- Rancher 文件站的安全公告頁表格仍是空的（連續七天）；v2.16.0 的 release notes 網址仍回 404。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
