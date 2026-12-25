# 新知識｜2026-12-26

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 3 則：一則架構與實務（OpenTelemetry 的追蹤經過訊息佇列會不會斷的實測），兩則攻擊手法與防禦（Adoptium 簽章金鑰外洩、wolfSSL 的用戶端憑證驗證可以繞過）。

### 訊息經過 Kafka 或 RabbitMQ 之後，追蹤還接得起來嗎：9 種 OpenTelemetry 設定實測，5 種在收訊息那一端斷掉

- 類別：架構與實務
- 這是什麼：CNCF 部落格 2026-12-25 的文章，作者是 Signadot 的 Joe Horsnell。他用 8 種程式語言、9 種 OpenTelemetry 設定，對 Kafka 3.9.1 與 RabbitMQ 3.13 實測：一筆請求的追蹤資訊（trace context）與隨附資料（baggage）經過訊息佇列後，收訊息的服務還能不能接上同一條追蹤。結果是 2026-12-14 測的。
- 原理：
  - 背景：HTTP 呼叫時，追蹤編號放在標頭裡一路帶下去。訊息佇列多了一段「先放進去、之後才被取出」，送的一端要把追蹤資訊寫進訊息標頭，收的一端要讀出來並接回去，兩端都做對才接得起來。
  - 送訊息這一端：9 種設定裡 8 種做對。
  - 收訊息這一端：9 種裡有 5 種至少在一種佇列上丟掉追蹤或 baggage。
  - 完全不改程式（zero-code）就全部通過的只有兩種：Java（agent 2.34.0）與 Node.js（auto-instrumentations 0.84.1）。
  - Go 與 Rust：要自己動手接（hand-wired）才通過。
  - Python：用 confluent-kafka 時，收的一端開了新的追蹤，baggage 也不見；用 pika（RabbitMQ）則通過。
  - .NET：Kafka 的收訊息端開了新的追蹤。
  - 文章歸納的兩個原因：有些函式庫預設用 span link（只標示「有關聯」，不是父子關係），追蹤圖上看起來就是斷的；poll 型的 API（程式主動去拉一批訊息）沒有明確的「處理這一筆」的範圍，自動埋點不知道該把追蹤掛在哪裡。
- 用在哪裡：客戶說「追蹤到 Kafka 就斷了」的時候，這篇是可以對照的清單。
  - 和 Instana 的關係：Instana 可以收 OpenTelemetry 的資料。服務如果是用 OpenTelemetry SDK 埋點，上面的斷點會原樣出現在 Instana 的追蹤圖上。Instana 自己的 agent 對這些語言的表現，文章沒有測，我不延伸。
  - 和 Confluent Platform、MQ 的關係：文章測的是 Kafka 與 RabbitMQ，沒有測 IBM MQ；原理（追蹤資訊放在訊息標頭、收的一端要接回去）相同，但結果不能直接套用。
  - POC 時可以加一個驗證項目：送一筆訊息，確認消費端的 span 和生產端在同一條追蹤上。Java 的服務（WebSphere Liberty、JBoss EAP 上的）依這篇的結果最不需要擔心。
  - 讀了文章；沒有自己重跑測試，數字都是文章的。
- 來源：https://www.cncf.io/blog/2026/12/25/when-opentelemetry-context-survives-a-message-broker-and-when-it-doesnt/ （2026-12-25）。讀了文章；沒有自己重跑測試。

### Adoptium 的簽章金鑰從公開的 CI 紀錄外洩：Temurin JDK 17 的下載連結被指到外部主機 4 分鐘，偽造的簽章驗得過

- 類別：新攻擊手法與防禦技術
- 這是什麼：The Hacker News 2026-12-25 的報導。Eclipse Adoptium 是發行 Temurin（免費的 OpenJDK 建置版）的專案。12月24日，它的 marketplace 簽章金鑰外洩，有人用專案的機器人帳號把一個 JDK 的下載連結短暫指到外部主機。
- 原理：
  - 金鑰怎麼外洩的：CI 的機密在公開的 GitHub Actions 紀錄裡被印成十進位數字。GitHub 會自動遮蔽紀錄裡的機密字串，但換一種表示法印出來就遮不到。
  - 接著發生的事：adoptium-bot 帳號把 Temurin JDK 17.0.21.1+2（Linux x64）在 marketplace 的連結指到外部主機，時間是 12月24日 15:26:50 到 15:31:00（UTC），4 分鐘多一點。
  - 偽造的簽章用外洩的 marketplace 簽章金鑰驗得過；這把金鑰是幾個小時前才外洩的。
  - 沒有被動到的部分：正式發行的檔案沒有被改。發行檔另外用 GPG 簽章，是不同的金鑰；檢查碼（checksum）也沒有變。
  - Adoptium 的處置：19:10（UTC）證實，更換機密，並把 API 下線。報導刊出時沒有恢復的時間表；靠這個 API 下載 JDK 的流程與 CI 可能會失敗。
  - 規模：StepSecurity 數到 11 個儲存庫、61 個 commit。通報者是 SafeDep。
  - 報導引用 Datadog 六月的抽樣：正式環境的 Java 服務有 35% 用 Temurin。
- 用在哪裡：這是「CI 紀錄把機密印出來」直接變成供應鏈事件的例子，和我們的 Java 中介軟體客戶有關。
  - 客戶的建置流程如果是每次從 Adoptium 的 API 抓 JDK，現在可能會失敗。先確認抓的是哪裡的檔案、有沒有驗證 GPG 簽章與檢查碼。
  - 12月24日 15:26 到 15:31（UTC）之間，如果有流程從 marketplace 的連結抓了這一版 Linux x64 的 JDK 17，要回頭檢查那個檔案。
  - WebSphere Liberty 與 JBoss EAP 的客戶多半用 IBM Semeru 或 Red Hat build of OpenJDK，不是 Temurin；但開發機、CI 映像裡混用 Temurin 的情況很常見。這是我的經驗判斷，不是報導的內容。
  - 對 CI/CD 的提醒：遮蔽機密只認得原樣的字串。不要在紀錄裡印出機密的任何變形（編碼、轉成數字、分段），公開儲存庫的 Actions 紀錄任何人都看得到。
  - 離線（air-gapped）環境把 JDK 放在內部倉庫、固定版本與檢查碼，這一類事件影響不到；這也是離線做法的好處之一。
  - 只讀了 The Hacker News 的報導，Adoptium 的公告沒有打開。
- 來源：https://thehackernews.com/2026/12/leaked-adoptium-key-used-to-sign.html （2026-12-25）。讀了報導；Adoptium 的公告沒有打開。

### wolfSSL 有三個繞過用戶端憑證驗證（mTLS）的問題，都沒有 CVE 編號：要更新到 5.9.6

- 類別：新攻擊手法與防禦技術
- 這是什麼：The Hacker News 2026-12-25 的報導。研究人員 Abhinav Agarwal 在 wolfSSL（常用在嵌入式設備與網通設備的 TLS 函式庫）找到三個問題，都能讓沒有合法憑證的用戶端通過雙向 TLS（mTLS）的檢查。三個都沒有 CVE 編號。
- 原理：
  - mTLS 是什麼：一般的 TLS 只有伺服器出示憑證；mTLS 是用戶端也要出示憑證，伺服器用自己信任的 CA 清單驗證。內部服務之間、API 閘道常用它當身分驗證。
  - 測試環境：用 wolfSSL 編譯的 nginx 1.28.1，設定 `ssl_verify_client on`。
  - 問題一：用戶端自己送來的 CA 憑證會留在信任清單裡。受影響 4.2.0 到 5.9.4，修在 5.9.6。
  - 問題二：伺服器自己憑證鏈上的憑證，被當成可以簽發用戶端憑證的信任來源。受影響 3.11.0 到 5.9.2，修在 5.9.4。
  - 問題三：TLS 1.3 恢復工作階段（session resumption）時，接受了沒有證明過的用戶端身分。受影響 5.2.0 到 5.9.2，修在 5.9.4。
  - 三個都修好的版本是 5.9.6。
  - 報導特別說明：這些結果只針對用 wolfSSL 的組合，不代表用 OpenSSL 的 nginx 有同樣的問題。
- 用在哪裡：沒有 CVE 編號的漏洞，弱點掃描與 SCA 工具可能對不到；這一則是提醒這個盲點。
  - 我們代理的中介軟體與平台（JBCS httpd、OpenShift 的 ingress、Vault）用的是 OpenSSL 或 Go 的 TLS，不是 wolfSSL，不在這份研究的範圍內。
  - 客戶環境裡會出現 wolfSSL 的地方是設備：網通、IoT、嵌入式裝置的韌體。客戶如果用 mTLS 保護設備的管理介面或設備對平台的連線，要問設備廠商用的版本。
  - Black Duck SCA 這類工具主要靠 CVE 與原廠公告比對；沒有 CVE 的問題要看工具有沒有收這一筆。Black Duck 有沒有收，我沒有查。
  - 只讀了 The Hacker News 的報導，研究人員的原文與 wolfSSL 的更新紀錄沒有打開。
- 來源：https://thehackernews.com/2026/12/researcher-finds-3-wolfssl-client.html （2026-12-25）。讀了報導；研究人員的原文與 wolfSSL 的更新紀錄沒有打開。
