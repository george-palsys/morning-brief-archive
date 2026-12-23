# 深入主題｜2026-12-24

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

## 4／9 事件串流（Confluent Platform）：KRaft：Kafka 不再需要 ZooKeeper 之後，叢集的中繼資料是誰在管

今天是第四篇深入主題，接著昨天的主題線 3，輪到主題線 4。

### 為什麼現在看

- 本主題線近期沒有新消息，這篇寫原理。Confluent Platform 的來源今天和昨天相同：release notes 最上面仍是 8.4（最新 patch 8.4.1），安全公告清單最上面也沒有變。
- 選這個題目的理由：Confluent Platform 從 8.0 起只支援 KRaft 模式，ZooKeeper 已經移除。客戶環境裡還有不少 7.x 的叢集，升級到 8.x 之前一定會碰到「先把 ZooKeeper 換成 KRaft」這一步。
- 這一步不是改一個設定就好。它改的是叢集裡「誰說了算」的那一層，所以要先懂原理，才看得懂遷移文件為什麼分成那麼多階段。

### 核心機制

**一、中繼資料是什麼，以前放哪裡**

- Kafka 的資料（訊息）放在 broker 上。但叢集還需要另一種資料：有哪些 topic、每個 partition 的 leader 是哪一台 broker、有哪些 ACL 與設定。這些叫中繼資料（metadata）。
- 以前中繼資料存在 ZooKeeper。ZooKeeper 是另一套獨立的系統，要另外安裝、監控、升級、設定安全性。broker 之中有一台當「控制器」，負責從 ZooKeeper 讀寫中繼資料並通知其他 broker。

**二、KRaft 怎麼做**

- KRaft 把中繼資料改成 Kafka 自己管：幾個 Kafka 節點擔任「控制器」，彼此用 Raft 協定組成一個仲裁（quorum），共同維護一份「中繼資料日誌」。
- Raft 是一種讓多台機器對「同一份紀錄的順序」達成一致的協定。每一筆變更要過半數的控制器確認才算數。
- 控制器之中有一個是現任（active），其餘是熱備援（hot standby）。現任掛掉時，其他控制器已經有同一份日誌，接手很快。
- 容錯的算法是「過半數」：3 個控制器可以壞 1 個，5 個可以壞 2 個。所以控制器的數量是奇數。
- 日誌會越來越長，所以控制器會定期做快照（snapshot），新加入或重啟的節點從快照加上後面的日誌追上來。
- Confluent 文件引用的實驗數字：KRaft 模式下做過 200 萬個 partition 的測試，是 ZooKeeper 模式上限的 10 倍。這是文件上寫的實驗室數字，不是對正式環境的保證。

**三、設定上最關鍵的一個參數**

- `process.roles` 決定一個節點是什麼角色：
  - `broker`：只當 broker。
  - `controller`：只當控制器，文件叫 isolated mode（獨立模式）。
  - `broker,controller`：兩個角色放在同一個程序，叫 combined mode。Confluent 文件明寫這只給本機實驗用，正式環境不支援。
  - 沒有設：代表 ZooKeeper 模式，8.0 以後不支援。
- 正式環境的建議：至少 3 個獨立的控制器（3 或 5 個）。每個控制器的硬體下限，文件寫的是記憶體 4 GB 以上、SSD 64 GB 以上、JVM heap 1 GB 以上。
- 用戶端（producer、consumer）的設定不受影響，它們還是連 broker。

**四、從 ZooKeeper 遷移到 KRaft**

- 適用範圍：Confluent Platform 7.5 到 7.9。8.0 以後沒有 ZooKeeper，所以遷移一定要在 7.x 做完，才能升 8.0。
- 版本的門檻（文件上寫的）：
  - 正式環境的遷移在 7.6.1 才是正式可用（GA），Confluent 建議從 7.7.0 以上開始做。
  - 7.9.x 新增「動態仲裁」：控制器名單改用 `controller.quorum.bootstrap.servers`，不再寫死在 `controller.quorum.voters`，之後增減控制器不必全部重啟。要搭配遷移使用，文件寫需要 7.9.6 以上，7.9.0 到 7.9.5 有已知問題。
- 遷移分五個階段，文件說整個過程叢集不用停機：
  - 階段 1：原本的 ZooKeeper 模式。
  - 階段 2：另外建好 KRaft 控制器。
  - 階段 3：混合模式，把 ZooKeeper 裡的中繼資料載入 KRaft 控制器。
  - 階段 4：雙寫，中繼資料同時寫到 KRaft 與 ZooKeeper。這個階段還可以退回 ZooKeeper。
  - 階段 5：只剩 KRaft，拿掉 ZooKeeper。到這一步就不能退回了。
- 檢查工具：7.7.5、7.8.5、7.9.2 以上有 `kafka-migration-check`，可以在遷移前做 preflight-check，遷移中看 status。
- 遷移後要把某台 broker 從叢集登記中移除時，指令是：

```
kafka-cluster unregister --bootstrap-controller <host:port> --id <broker-id>
```

### 和我們產品線的關係

- 客戶問「能不能直接從 7.x 升到 8.x」時，答案取決於叢集現在是不是 KRaft 模式。還在 ZooKeeper 的要先遷移，而且遷移有最低版本的門檻，可能要先升到 7.7 以上的 7.x。實際要走哪幾步，以 Confluent 的升級文件為準，我今天只讀了遷移與 KRaft 的頁面。
- 架構規劃上多了一組機器：獨立的控制器至少 3 台。原本 ZooKeeper 的 3 或 5 台機器，遷移完成後可以收掉，但遷移期間兩邊都要在。
- 用 Ansible 或 Confluent for Kubernetes 部署的環境，控制器的設定方式不一樣，今天沒有讀這兩份文件。
- 我們是代理商，遷移由客戶或原廠服務執行；我們能做的是在 POC 與安裝文件裡把控制器的節點數、硬體下限與版本門檻寫清楚。
- 目前 Confluent Platform 最新的是 8.4（內含 Apache Kafka 4.4），最新 patch 是 8.4.1。

### 原文

- Confluent 文件，KRaft Overview：https://docs.confluent.io/platform/current/kafka-metadata/kraft.html
- Confluent 文件，KRaft Configuration：https://docs.confluent.io/platform/current/kafka-metadata/config-kraft.html
- Confluent 文件，Migrate from ZooKeeper to KRaft：https://docs.confluent.io/platform/current/installation/migrate-zk-kraft.html
- Confluent Platform Release Notes：https://docs.confluent.io/platform/current/release-notes/index.html

讀了 KRaft Overview、KRaft Configuration 與遷移頁的主要段落，以及 release notes 的最上面一段。這幾頁的日期沒有記下來，所以這一篇的來源日期留空。各階段的詳細步驟與退回檢查清單沒有逐條讀；Ansible 與 Confluent for Kubernetes 的做法沒有讀；沒有實際做過遷移，以上都是文件上的說法。
