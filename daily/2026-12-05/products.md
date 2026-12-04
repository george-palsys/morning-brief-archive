# 產品動態｜2026-12-05

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

上一份晨報是 2026-12-04，這一份是那之後的變化。26 項：有更新 1、無更新 23、無法確認 1、無公開來源 1。

### Bob：Bob Shell 2.1.0 出現在 changelog，加入 `/login`、`/logout`、SessionStart 與 SessionEnd hook，`bob run` 多了逐一檢查 shell 指令的 `--command-security`

→ [產品頁](../../products/bob.md)

- 類別：新版本
- 內容：Bob Shell 的 changelog 頁最上面一筆從 2.0.9 換成 2.1.0，頁面標的日期只到月份，寫「November 2026」，沒有寫是哪一天；上一份晨報（2026-12-04 02:27 蒐集）看到的還是 2.0.9。changelog 列的內容：
  - 登入與登出：新增 `/login` 與 `/logout`。`/login` 可以走瀏覽器登入，也可以寫成 `/login <api-key>` 直接帶 API key。
  - Hook：SessionStart hook 會在第一個 prompt 之前執行，啟動、接續（resume）先前的 session、`/clear` 之後都會跑；另外新增 SessionEnd hook。
  - 啟動時帶 prompt：`bob` 或 `bob chat` 後面可以直接接第一個 prompt；用管線（pipe）送進來的文字會和它合併。
  - 終端機畫面：顯示經過的時間與費用；Bob 追問的問題改用表單的方式呈現。
  - `bob run` 新增 `--command-security`：每一個 shell 指令執行前都會先檢查，subagent 下的指令也包含在內，被標記的指令會擋下來；檢查沒辦法完成時也會擋。changelog 同時寫明，沒有加這個旗標時 `bob run` 會略過這項檢查。
  - `--workspace` 可以給本機路徑或 URI；`--config-dir` 可以指定放 skills 與 modes 的本機目錄。
  - 沒有變的：Bob IDE 仍是 2.3.0；Bob Blog 與 RSS 最新一篇仍是 2026-11-04 的「How the Bob model router works」；IBM 安全公告以「IBM Bob」查，最新仍是 node/7296453（2026-11-12）。
- 對我們的影響：有在 CI 或排程裡用 `bob run` 跑無人值守工作的，這一版最值得看的是 `--command-security`：它預設不開，要自己加上旗標才會檢查；而且檢查做不完也會擋指令，加上去之前先在測試環境跑一次，確認原本的流程不會被擋住。SessionStart 與 SessionEnd hook 可以拿來在每次開始與結束時載入團隊規則或留紀錄，對要做稽核軌跡的金融業客戶是可以示範的點。`/login <api-key>` 會讓 API key 出現在輸入的內容裡，示範或錄影時改用瀏覽器登入比較安全（這一點是我們的提醒，changelog 沒有寫）。離線（air-gapped）環境能不能用瀏覽器登入，changelog 沒有寫，要實測。
- 來源：https://bob.ibm.com/docs/shell/changelog （頁面寫 November 2026，沒有寫日）。

#### 今日無更新

23 項，名單與各產品目前的版本見 [26 項產品現況](../../products/README.md)。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。GitHub 上的部署用 Helm chart（codedx/srm-k8s）最新仍是 v1.91.0（2026-11-17），它只是 chart 的版本紀錄，看不到 SRM 本身改了什麼，所以無法判斷有沒有新版。

以下是個別來源或個別項目沒能確認，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- Bob：2.1.0 是哪一天發布的，changelog 只寫到月份；Bob Blog 沒有對應這一版的文章。
- OpenShift：errata 清單今天最上面多了 RHSA-2026:103508（OpenShift Container Platform 4.18.61 bug fix and security update，發布時間換算台灣時間是 2026-12-04 05:05），它和昨天已經寫過的 RHSA-2026:103509 是同一個 4.18.61，不算新的更新；這一張的 CVE 清單今天沒有打開。同一個查詢還帶出 RHBA-2026:108010（Custom Metrics Autoscaler 2.20.2）與 multicluster engine 2.8.13 的 RHSA-2026:107884、RHBA-2026:107982，都不是 OpenShift Container Platform 本體，沒有算成更新。
- OpenShift：Linux kernel 的 CVE-2026-139281（Red Hat 評 Critical、9.1）在 Red Hat 的 CVE 資料裡把 OpenShift Container Platform 4 的 RHCOS 列為受影響（Affected），但今天還沒有看到 OpenShift 自己的修補 errata，所以產品狀態仍是無更新；這個漏洞寫在今天的 [CVE](cve.md) 第一則。
- NKP：Nutanix 公告清單今天變成 66 筆，最上面兩筆的日期是 Dec 04, 2026：#0067（High，清單列的產品是 AHV、AOS、PC）與 #0065（High，清單列的產品是 Nutanix Cloud Manager (NCM) 2.1.x，CVE-2026-123158）。清單上這兩筆都沒有列 NKP，當成無更新；兩份 PDF 今天沒有打開，PDF 裡有沒有 NKP 那一列沒有確認。
- Black Duck SCA：release notes 頁用一般方式讀只有一行字，改從文件站的出版品清單確認最新仍是 2026.7.2。
- Rancher / RKE2：Rancher 文件站的安全公告頁今天仍然打得開、表格是空的，沒有任何一筆可以比對；比對紀錄維持上一次讀到的 CVE-2026-88809（2026-10-29）。GitHub 上 rancher/rancher 的 Security Advisories 讀得到，最新一批仍是 2026-10-29 的那一批。
- Rancher / RKE2：v2.16.0 的 release notes 網址仍回 404，v2.16 是不是已經 GA 無法確認。
- NeuVector：舊的 SUSE 文件網址仍回 404，改讀 open-docs.neuvector.com，最新仍是 5.7.0。
- CI/CD（Harbor）：GitHub 上 goharbor/harbor 的 Security Advisories 今天讀到的第一筆是 GHSA-jw3v-7jvc-pfmx（2026-10-06），比對紀錄裡記的是 GHSA-x955-mxjx-g5cj（2026-10-28）；今天讀到的清單裡沒有比 2026-10-28 更新的，當成無更新，比對紀錄不改。
- JBoss EAP：Customer Portal 的 8.1 Update 9.1 release notes 文章內文需要訂閱，沒有讀。

昨天留下的兩件今天對上了：Concert 的 IBM 安全公告查詢今天有看到 node/7297667；Confluent Platform 的 CONFSA-2026-38 在安全公告清單第一頁的下方，沒有消失。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：無；無法確認的：無。
