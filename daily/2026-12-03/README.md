# 晨報 2026-12-03（星期四）｜摘要

**今天最需要注意的一件事**：IBM 在 2026-12-01 發布 Java SDK 安全公告，WebSphere Application Server 9.0、8.5 與 Liberty 都受影響：40 個 CVE，最高 9.1 有兩個。更新到 IBM SDK Java 8 SR8 FP75；WAS 8.5 套 interim fix。 → [產品動態](products.md)

## 產品動態

26 項：有更新 5、無更新 19、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [WebSphere Application Server](../../products/websphere-application-server.md) | IBM Java SDK 2026 年 10 月 CPU 安全公告（node/7298902）；40 個 CVE，最高 9.1 有兩個；WAS 9.0 與 8.5 受影響 | WAS 9.0 更新到 IBM SDK Java 8 SR8 FP75；WAS 8.5 套 DT507831 的 interim fix |
| [WebSphere Liberty](../../products/websphere-liberty.md) | 同一份公告（node/7298902）；Liberty 所有版本列為受影響 | 確認實際跑的 JDK 與版本；IBM Java 8 更新到 SR8 FP75；容器要換基底映像重建 |
| [MQ](../../products/mq.md) | 兩份安全公告（node/7293312、node/7293313）；內含的 Liberty 3 個 CVE（都是 7.5），Semeru Runtime 5 個 CVE | 9.2、9.3 LTS 套 CSU；9.4 LTS 到 9.4.0.30；10.0 LTS 到 10.0.0.6；CD 版到 10.0.1.0 |
| [Coverity](../../products/coverity.md) | Polaris 的 12 月 release notes 寫 2026.9.1 含安全更新，之前所有版本都受影響 | 升級排程往前提；升級前盤點連線對象的憑證簽發 CA |
| [CI/CD/Argo CD](../../products/cicd.md) | v3.6.4、v3.5.10、v3.4.16 修補版；v3.6.4 有一項破壞性變更，並修正 FIPS 模式的加密問題 | 用 resource.selectors 的環境升級前先看 #31038；FIPS 環境值得排 |
| [CI/CD/Sonatype Nexus Repository](../../products/cicd.md) | 3.99.0；需要 Java 25，新增 Trash and Recovery | 升級前先讀 release notes；已啟用 FIPS 的環境要先做轉換 |
| [CI/CD/GitHub Actions](../../products/cicd.md) | 2026-12-02 起受影響的公開 repo 預設封鎖 pull_request_target workflow | 公開 repo 有用這個觸發條件的，去設 event policy |

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：文件入口頁打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。

## CVE 重大新聞

5 則。今天沒有與我們的產品線相關的；CISA KEV 沒有新增。→ [完整內容](cve.md)

- CVE-2026-124827：Django4Shell，有後台 staff 權限的人可透過 RasterField 在伺服器上寫檔，可能導致遠端執行程式碼，Django 6.1.4、6.0.11、5.2.20 一次修 7 個 CVE
- CVE-2026-137285、CVE-2026-137286：HPE Networking Central On-Premises 一次修 13 個漏洞，兩個 10.0 都是寫死的帳密，2.5.8.13 修正
- 4HTTP2Shell 後續（尚無 CVE 編號）：Cacti 的漏洞出現攻擊嘗試，四天內 111 個 IP 共 1,841 次，Cacti 補充已登入的一般使用者也能利用
- CVE-2026-141380：Debian 系的 netkit telnetd 登入前可注入環境變數，daemon 以 root 執行時可遠端取得 root，通報者評 9.8
- CVE-2026-59024、CVE-2026-59039：Android 12 月安全更新修 85 個漏洞，MPEG-2 解碼器與 IMS 各有一個可遠端執行程式碼

## 新知識

5 則。→ [完整內容](knowledge.md)

- 用 PSI 看 Kubernetes 的資源爭用：CPU 使用量一樣是 2001m，壓力一個 0.33%、一個 99.63%
- 正式環境的 OpenTelemetry 教訓：多副本 collector 讓服務圖顯示 6,801 req/s，實際只有 26.2；eBPF 自動儀表讓每個請求的 CPU 多 25%
- Docker Sandboxes 的 CVE-2026-136998：使用者核准過的 kit 之後改了連線目的地，真實的 API key 會被送到新的網域，不會再問一次
- 用過期網域接管 Hugging Face 帳號：語音模型 Kokoro 的作者信箱網域沒有續約，研究人員重新註冊後重設密碼，87 秒改好權重
- Astral 發布 Python 型別檢查器 ty 1.0：用 Rust 寫，OpenAI 的中位數快 24 倍，conformance 誤報 14 個（mypy 190 個）

## 台灣 IT 重大事件

3 則。→ [完整內容](taiwan.md)

- 訂位平臺 inline 遭網路攻擊：訂位資料被存取，餐廳客戶超過 8,000 家，王品 11-29 的重訊可能就是這一起
- 日本台灣交流協會網站遭非法存取：約 5 萬筆個資外洩，部分含身分證、居留證或護照號碼
- 西柏發布資安重訊：資訊系統疑似遭駭客網路攻擊，已委請第三方資安公司調查

## 全世界 AI 新功能及重大事件

5 則。→ [完整內容](ai.md)

- IBM Research 回應 Claude 找到的格密碼演算法：理論上是重要進展，對 ML-KEM 與 ML-DSA 沒有實際威脅，建議繼續導入 NIST PQC
- Microsoft 揭露攻擊者用 AI 輔助框架 CyberStrikeAI 入侵 ISP 的 Linux 系統：下第一個指令後約 7 分鐘就查到用戶資料
- CISA 警告 Agentic Offensive Frameworks 被用來攻擊美國政府機關與關鍵基礎設施，點名 ARTEX、Cairn、PentAGI、HexStrike、Cyber Strike AI
- NVIDIA 預告 Nemotron 4：2027 年推出，Super 明年初先上，吞吐量最高 5 倍；Nemotron 3.5 Decision 12 月中釋出
- AWS re:Invent 第二天：Aurora PostgreSQL 的資料庫分支與 data groups 進預覽，DuckDB 將從 Athena 開始進到 AWS

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 今天打開 109 個來源，108 個讀得到，1 個回 404（NeuVector 在 SUSE 文件站的舊網址）。
- 109 個來源裡有 10 個的最新一筆和上一份晨報不同，其餘 99 個相同。
- Red Hat 的 errata 清單今天出現一筆標題帶「OpenShift Container Platform 5.1」的 RHBA，內文沒有打開，5.1 是不是已經 GA 無法確認。
- QSE 的 What's new 頁要不要加進來源清單，還在等 George 決定。

→ [完整內容](maintenance.md)
