# 晨報 2026-12-09（星期三）｜摘要

**今天最需要注意的一件事**：HashiCorp 公告 CI 系統出現疑似惡意活動（HCSEC-2026-64），簽章與發布用的憑證是否被存取還在調查。這幾天不要升級或重新下載 Vault，Terraform 先關自動升級。另外 Instana 自建版有 CVSS 9.8 的公告。 → [產品動態](products.md)

## 產品動態

26 項：有更新 6、無更新 18、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [Vault](../../products/vault.md) | 安全公告 HCSEC-2026-64（December 7, 2026）：HashiCorp 的 CI 系統出現疑似惡意活動，沒有 CVE 編號；Vault 版本仍是 2.2.2 | 要。這幾天不要升級或重新下載 Vault，離線安裝包沿用已核對過的；Terraform 確認有 lock file、先關自動升級；用公告的 3 個 IP 與 2 個網域查紀錄 |
| [MQ](../../products/mq.md) | 三則安全公告（2026-12-08）：內含的 Liberty 有 5 個 CVE（REST API and Console），IBM i 上 Advanced Message Security 用的 OpenSSL 有 15 個 CVE | 要確認。公告網頁要登入，修正版本沒有讀到；請能登入 IBM 支援網站的同事確認 fix pack 版號後再排修補 |
| [Instana](../../products/instana.md) | 自建版安全公告 node/7299558（2026-12-08）：libarchive 的 CVE-2026-5121，CVSS 9.8，Build 1.0.285 到 1.0.327 受影響 | 要。自建版升到 build 1.0.329；離線環境先把映像搬進去 |
| [CI/CD](../../products/cicd.md) | Sonatype Nexus Repository 3.99.1（December 8, 2026），三項問題修正，沒有列安全性修正；其餘 11 個工具無更新 | 不急。3.97.0 到 3.99.0 遇過 service account token 回 401 的再升 |
| [JBoss EAP](../../products/jboss-eap.md) | 三張容器映像 errata（2026-12-08）：8.1、8.2、7.4 ELS 的映像重新建置，EAP 版本仍是 8.1 Update 9.1 | 用官方 EAP 映像的，下次重建應用程式映像時帶到新基底；VM 上的 EAP 不受影響 |
| [OpenShift](../../products/openshift.md) | 只多一張 4.19 工具映像的 errata（RHBA-2026:109838），沒有新的 z-stream；CVE-2026-139281 仍沒有 OpenShift 修補 | 今天不用動作；CVE-2026-139281 明天繼續看 |

無法確認：

- Software Risk Manager (SRM)：release notes 要登入才看得到，沒有公開的安全公告頁。

## CVE 重大新聞

5 則，都不是我們代理的產品；CISA KEV 今天新增 1 筆（CVE-2026-145693）。→ [完整內容](cve.md)

- CVE-2026-145693 後續：Exchange Server 的 Outlook on the web 零時差漏洞列入 CISA KEV，美國聯邦機關期限是 2026-12-10，仍沒有正式修補
- CVE-2026-120171、CVE-2026-120164：SAP 12 月修補日，SAP Commerce Cloud 與 SAP BTP Kyma Runtime 各有一個 CVSS 10.0，另有 5 個 9.1 以上
- CVE-2026-136858：JetBrains TeamCity On-Premises 可被冒充成已授權的建置代理，CVSS 9.1，公開約一天就出現嘗試利用
- CVE-2026-118148：Active Directory 網域服務提權漏洞的概念驗證程式公開，可把別台主機的服務帳號接到攻擊者的電腦物件上
- CVE-2026-123780：OpenSSL 4.1.1 修補 16 個漏洞，TLS 交握可被用來耗盡伺服器記憶體

## 新知識

6 則：原廠新功能 1 則、架構與實務 2 則、新攻擊手法與防禦技術 2 則、新工具與開源專案 1 則。今天是星期三，沒有本週回顧與動手題。→ [完整內容](knowledge.md)

- 【與我們的產品線相關】AWS KMS 支援 ML-KEM 金鑰：用後量子的金鑰封裝取代 RSA 金鑰傳輸，多了 Encapsulate 與 Decapsulate 兩個 API
- 【與我們的產品線相關】CNCF：語言 runtime 算應用程式的一部分還是平台的一部分？三種放法與各自的修補責任
- Red Hat：coding agent 產出的速度超過人工審查時，自動合併的權限要「一類一類賺來」
- 【與我們的產品線相關】Linux kernel 一個 9 年的老問題可以搶走別人服務的 TCP port（CVE-2026-143532）；kernel 兩週內發出約 2,300 則 CVE 通知
- 攻擊者用 LLM 輔助入侵 Apereo CAS 單一登入：第三次入侵時不到六分鐘就逆向出專屬的加密類別，拿走約 9,000 組 TOTP 種子
- SGLang 1.0：LLM 推論服務框架出正式版，路由器改用 Rust 重寫，管理 API 要金鑰

## 台灣 IT 重大事件

2 則，查得到出處的只有這兩則，沒有湊數。→ [完整內容](taiwan.md)

- 金管會提出金融業四大優先資安檢視重點：明年第 1 季底前逐步汰除網銀與行動銀行非約定轉帳的簡訊 OTP，服務帳號與 API 金鑰要盤點造冊
- TWCERT/CC 公布傑印資訊「機關電子公布欄系統」兩個重大漏洞（CVE-2026-146462、CVE-2026-146463），不需登入就能改資料庫與上傳網頁後門

## 全世界 AI 新功能及重大事件

5 則，都和我們的產品線沒有直接關係。→ [完整內容](ai.md)

- OpenAI、微軟、Nvidia、Notion 發起 Interoperable Context 計畫：讓不同 AI 代理共用知識庫、文件、指令與技能
- 英國就業及退休金部遭未經授權存取、部分線上服務關閉，大臣在國會表示攻擊者利用 AI 工具協助
- Google 發表影像模型 Nano Banana 3：圖片可以拆成圖層做非破壞性編輯，能輸出 SVG
- 美國檢方起訴三人：買進約 25 億美元的伺服器設備（含 Nvidia B200 與 H200 GPU），轉賣給 Megaspeed 供中國使用
- 紐約時報控告 SpaceXAI：指 Grok 用它受著作權保護的內容訓練

## 清單維護

- 來源清單今天沒有修正，沒有送 PR。
- 109 個來源都重新打開過，9 個的比對紀錄有改。
- MQ 三則公告的網頁轉到 IBM 登入頁，沒有登入，修正版本沒有讀到。
- Rancher 文件站的安全公告頁表格仍是空的（連續六天）；v2.16.0 的 release notes 網址仍回 404。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
