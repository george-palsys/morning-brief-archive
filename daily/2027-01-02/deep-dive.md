# 深入主題｜2027-01-02

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

## 4／9 事件串流（Confluent Platform）：share group 的 dead-letter queue：Confluent Platform 8.4（Kafka 4.4）怎麼處理一直處理失敗的訊息

今天是第二輪的第四篇深入主題，接著昨天的主題線 3，輪到主題線 4。上一次寫這條主題線是 2026-12-24（KRaft）。

本主題線今天沒有新消息：Confluent Platform 的 release notes 最上面仍是 8.4（最新的 patch 是 2027-01-01 晨報寫過的 8.4.2），安全公告清單也和昨天相同。所以這一篇寫原理，材料是 8.4 release notes 裡關於 share group 的段落。

### 為什麼現在看

- Kafka 傳統的 consumer group 是「一個 partition 同一時間只給群組裡的一個 consumer」。要當成工作佇列用（很多 worker 搶同一批訊息、各自確認）並不順手。share group 就是為這種用法設計的；release notes 寫 share group 從 Kafka 4.2 起可以使用。
- 佇列式的用法一定會碰到「這一筆怎麼處理都失敗」的訊息。在 8.4 之前，release notes 的說法是這種訊息會卡住群組，或者被丟掉。
- Confluent Platform 8.4 內含 Kafka 4.4，帶進了 KIP-1191：給 share group 用的 dead-letter queue（以下寫 DLQ）。客戶從 MQ 類產品的思維來看 Kafka 時，「毒訊息去哪裡」幾乎是第一個問題，這一版開始有內建的答案。

### 核心機制

依 release notes 的描述，KIP-1191 做的事是：share group 裡一再處理失敗的訊息，搬到一個 DLQ 主題，而不是擋住群組或消失。

設定分三層，我讀到的共五個：

- 主題層級：`errors.deadletterqueue.group.enable`，預設 false。要讓某個主題的訊息可以進 DLQ，先在主題上打開。
- 群組層級：`errors.deadletterqueue.topic.name`，指定這個 share group 的 DLQ 主題名稱。
- 群組層級：`errors.deadletterqueue.copy.record.enable`，決定要不要把原本的訊息內容複製到 DLQ。
- 叢集層級：`errors.deadletterqueue.auto.create.topics.enable`，預設 false。DLQ 主題不存在時要不要自動建立。
- 叢集層級：`errors.deadletterqueue.topic.name.prefix`，預設 `dlq.`。DLQ 主題名稱要用的前綴。

前提條件：叢集裡每一台 broker 都要支援 `share.version=2`。也就是滾動升級到一半、還有舊版 broker 的時候，這個功能不能用。

幾個從設定可以讀出來的設計：

- 預設全部不啟用。升級到 8.4 不會自己多出 DLQ 主題，行為和之前一樣。
- 名稱前綴是叢集層級的設定，群組只能在這個前綴底下選名稱。這讓管理者可以用前綴寫 ACL，限制誰能讀 DLQ；這一句是我從設定推論的用途，release notes 沒有這樣寫。
- 「複製訊息內容」是獨立的開關。關掉時 DLQ 裡放的是什麼（例如只有原訊息的位置），release notes 沒有讓我讀到，不寫。

同一版另一個和 share group 有關的變動是 KIP-1323：`kafka-share-groups` 指令新增 `--to-offset`、`--to-current`、`--export`、`--from-file` 四個選項，用來把既有 consumer group 的消費位置搬到 share group。意思是從 consumer group 改用 share group 時，不用從頭或從最新開始，可以接著原本的位置。

release notes 沒有讓我讀到的：一筆訊息失敗幾次才會進 DLQ、次數由哪個設定決定；DLQ 裡的訊息帶哪些標頭；DLQ 主題自己的保留期限怎麼設。這些要看 KIP-1191 的原文或產品文件。

### 和我們產品線的關係

- Confluent Platform 是我們代理的產品。客戶評估「用 Kafka 取代或補充傳統佇列」時，8.4 是第一個可以說「share group 有內建 DLQ」的版本。
- 和 IBM MQ 的對照：MQ 的 dead-letter queue 是佇列管理員層級的既有機制；Kafka 這邊是新功能、預設關閉、分三層設定。兩者的行為細節不一樣，不要向客戶說「和 MQ 的一樣」。這一句是提醒，不是原廠說法；MQ 的文件今天沒有為了這篇去對照。
- 升級順序上的提醒：要用這個功能，得等整個叢集都升到支援 `share.version=2` 的版本。POC 環境如果是混合版本，測不到。
- Kafka Connect 很早就有自己的 DLQ 設定（給 sink connector 用），和這次 share group 的 DLQ 是兩套機制。這一句出自我的記憶，今天沒有查文件。
- 我們是代理商：這一篇可以用在產品介紹與 POC 測試項目的設計（例如「故意送一筆處理不了的訊息，確認它進了 DLQ 主題」）；客戶的應用程式要不要改用 share group，是客戶開發團隊的決定。

### 原文

- Confluent Platform Release Notes（8.4，內含 Kafka 4.4）：https://docs.confluent.io/platform/current/release-notes/index.html

讀的是 release notes 頁上 8.4 的段落（KIP-1191、KIP-1323 與同一版的其他項目）。頁面沒有標發布日期。KIP-1191 與 KIP-1323 的原文、share group 的產品文件都沒有打開；沒有實際安裝或測試過這個功能。
