# 晨報 2026-12-23（星期三）｜摘要

**今天最需要注意的一件事**：OpenShift Compliance Operator 有 CVE-2026-152697（CVSS 9.9）：能建立其自訂資源的使用者，可借 Operator 的權限做叢集層級的動作。金融業客戶常裝，照訂閱更新。 → [產品動態](products.md)

## 產品動態

26 項：有更新 6、無更新 18、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [OpenShift](../../products/openshift.md) | Compliance Operator 的安全更新 RHSA-2026:119814（CVE-2026-152697，CVSS 9.9）；TALM 的 CVE-2026-155150 修正補到 4.22 與 5.0（2026-12-21）；叢集版本沒有變 | 看情況。有裝 Compliance Operator 或 TALM 的客戶要更新 Operator；4.17 的 TALM 還沒有看到公告 |
| [CI/CD](../../products/cicd.md) | OpenShift Pipelines 1.23.6（修 CVE-2026-151698，CVSS 8.5）、OpenShift GitOps 1.23.1／1.22.8／1.21.12 的安全更新（2026-12-22，Important）；Harbor 兩份新公告（最高 CVSS 7.5），2.15.3 修正 | 要。用這三個工具的客戶照訂閱或版本線更新；Harbor 2.13、2.14 線還沒有修正版 |
| [Vault](../../products/vault.md) | 2.2.3 發布（2026-12-21，修補版），含多項安全修正；allowed_parameters 與憑證登入的 OCSP 有兩個會改變行為的變更 | 要排。升級前先對 allowed_parameters 的政策與 cert auth 的 OCSP 設定；Agent、Proxy 一起更新 |
| [GCM](../../products/gcm.md) | 第二份第三方函式庫的安全公告 node/7301840（2026-12-21，High，2 個 CVE，CVSS 都是 7.5），影響 2.0.2 到 2.0.3，修正是升到 QSCM 2.1.0.0 | 看情況。和昨天的公告同一個修正版；2.1.0 的文件還沒有上線 |
| [Concert](../../products/concert.md) | 文件站新增 3.1.0.4（Release date 2026-11-30，頁面 2026-12-22 更新）：Concert Workflows 的外部 S3 儲存多了 CW_ENDPOINT_STYLE 與 CW_CA_CERT 兩個選用設定 | 看情況。只有用 Concert Workflows 搭配外部 S3 儲存的客戶需要 |
| [Bob](../../products/bob.md) | IDE 2.4.0（Bob Desktop 工作區、任務跨 Desktop／IDE／Shell 同步）與 Shell 2.2.0（`--sandbox` 沙箱、`/review`、`/rollback`），頁面都只標 December 2026 | 要看。下次展示前先更新重跑；沙箱的實際行為要讀文件並實測 |

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：release notes 要登入才看得到，沒有公開的安全公告頁。

## CVE 重大新聞

3 則，都沒有標【與我們的產品線相關】；CISA KEV 筆數和昨天相同，沒有新增。→ [完整內容](cve.md)

- Samba 12月17日修補 15 個漏洞，CVE-2026-125632（匿名 SMB 就能讀出記憶體裡的密碼雜湊）與 CVE-2026-135113（AD 網域控制站的 LDAP 可被遠端執行程式）報導寫 CVSS 9.8；修在 4.25.4、4.24.11、4.23.15
- Apple 12月21日發布 27.3.1：MobileBackup 的 CVE-2026-145459 已被用於針對特定人士的攻擊，另修 WebKit 的 CVE-2026-145443 與 BoringSSL 的 CVE-2026-114015（8.1）
- CISA KEV 本週到期 3 筆：WhatsApp（CVE-2026-23871）與 F5 AI Guardrails（CVE-2026-144435）是今天 12-23，PAN-OS（CVE-2026-0342）是 12-24

## 新知識

3 則。→ [完整內容](knowledge.md)

- Kubernetes v1.38：kubectl 的個人偏好設定檔 kuberc 升到 stable，可以替旗標設預設值（例如 delete 要確認）、限制憑證外掛
- 法國 ANSSI 12月18日的過渡建議：ECC 至少 384 位元、RSA 至少 3072 位元，儘快導入混合式後量子金鑰交換；憑證先換大參數，CA 現在就要規畫
- PyMilvus 供應鏈攻擊：攻擊者透過專案的自動化帳號改原始碼，讓既有的發布流程經 Trusted Publishing 發出帶竊密程式的 3.0.6；上架約 30 分鐘，程式有 bug 沒有送出資料

## 深入主題

3／9 OpenShift 平台（OpenShift、3scale）：OLMv0 的角色聚合：裝一個 Operator，為什麼一般專案的管理者就多了權限。→ [完整內容](deep-dive.md)

## 台灣 IT 重大事件

2 則。→ [完整內容](taiwan.md)

- 四家上市櫃公司 12月21日到 22日發資安重大訊息：展碁國際（經銷商訂閱平台的資料庫被異常存取）、美好證券、同致（主動中斷對外連線）、國巨（雲端資料庫疑似被侵入）
- TWCERT/CC：AI Agent 普及讓 API 金鑰外洩升高，引用 GitGuardian 的數字（AI 服務憑證外洩年增 81%、MCP 設定檔裡 2,117 筆仍有效），建議集中管理、設定期限、自動輪替

## 全世界 AI 新功能及重大事件

2 則。→ [完整內容](ai.md)

- OpenAI 12月21日推出資安模型 GPT-6.2 Cyber，可自主找漏洞、修補並驗證，先開放給部分 Daybreak Red 客戶；同時放寬三款通用模型的資安任務限制
- Anthropic 發布 Claude Opus 5.6 與 Sonnet 5.6：沿用阻擋寫漏洞利用程式的分類器，Defense Access 等級的誤判至少減少 60%；另新增阻擋 LLM 預訓練研究的分類器，引發批評

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 110 個來源今天都打開過；1 個失敗：NeuVector 在 SUSE 文件站的舊網址回 404。
- Compliance Operator 的公告不在 OpenShift Container Platform 的篩選結果裡，晚了一天才看到；要不要加來源，等 George 決定。
- GCM 改名為 IBM Quantum Safe Cryptography Manager（QSCM）：晨報今天仍寫 GCM，2.1.0 的文件頁仍然找不到；產品名稱要不要改，等 George 決定。
- 今天寫出編號的 CVE 共 17 個，都查了 NVD、KEV、EPSS；公告裡其餘的沒有逐一查證，沒有寫出編號。
- Samba 的 CVE-2026-125632：報導寫 CVSS 9.8，NVD 上只有 Red Hat 給的 7.5，兩個都照來源寫。
- Harbor：公告寫最新版是 v2.15.4，來源頁先前記的是 v2.15.5，對不起來，產品頁不改。
- CI/CD 的 JFrog 仍讀不到版號；等 George 決定要不要調整規則（2026-12-14 提出）。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
