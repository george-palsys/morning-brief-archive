# 產品動態｜2026-11-29

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

上一份晨報是 2026-11-28，這一份是那之後的變化。26 項：有更新 1、無更新 23、無法確認 1、無公開來源 1。

### Palsys One：底層的 HCL AppScan on Cloud 多了「New on November 29, 2026」一節，停用 CWE Top 25 2021 與 2023 的報告與政策，SCA 可直接掃 SBOM

→ [產品頁](../../products/palsys-one.md)

- 類別：新版本
- 內容：HCL AppScan on Cloud 的 What's new 頁最上面多了「New on November 29, 2026」一節（上一份晨報看到的最新一節是「New on November 24, 2026」）。這一節沒有版本號，也沒有列 CVE，內容依頁面的分類逐項如下。Platform：(1) 應用程式清單與 issue 清單可以用自訂的文字或日期欄位排序；(2) 建立掃描或重新掃描時可以在畫面上加註解，註解會顯示在該次執行的掃描明細裡，從畫面或 API 加的都看得到；(3) 掃描失敗時畫面下方會跳出通知，人在別的頁面也看得到，點開可以看失敗原因。DAST：(1) AI DAST 不再需要輸入自己的 AI provider 的 endpoint 或憑證；(2) RapidFix 支援 DAST：上傳原始碼的 ZIP 檔，就能取得對應到程式碼的 DAST 修正建議；排程掃描只有第一次執行會用到上傳的原始碼。IAST：設定對話框重新設計，選 agent 類型後顯示對應的安裝說明。SAST：(1) RapidFix 在 SAST 重新掃描時預設只分析新發現的 issue，要連先前的一起分析要選「Analyze all issues」；(2) 資產群組啟用 AI SAST 時，在畫面上建立 SAST 掃描會預設勾選「Include AI SAST testing」，可以取消，重新掃描沿用上一次的選擇；API 的預設值沒有變。SCA：可以把 SPDX 2.3 的 SBOM（JSON 或 tag-value 格式）拖進去做一般或個人的 SCA 掃描。Compliance：CWE Top 25 2021 與 CWE Top 25 2023 的報告與政策停用，原本套用這兩個政策的應用程式會自動改用 CWE Top 25 2025 政策。
- 對我們的影響：最需要先講的是 Compliance 這一項：原本用 CWE Top 25 2021 或 2023 政策的應用程式會自動改用 CWE Top 25 2025 政策，合規報告依據的清單換了，結果可能和上一次不一樣，客戶問「為什麼這次報告的數字變了」時先看這裡。SCA 可以直接吃 SPDX 2.3 的 SBOM，拿不到原始碼、只拿得到 SBOM 的情境可以先掃。RapidFix 支援 DAST 要上傳原始碼，原始碼不能離開內部環境的客戶要先確認。SAST 的兩個預設值改變只影響在畫面上建立的掃描，用 API 串 pipeline 的不受影響。這些是 HCL AppScan on Cloud 頁面寫的更新；頁面沒有寫各項功能要哪一種授權。
- 來源：HCL AppScan on Cloud What's new（New on November 29, 2026）：https://help.hcl-software.com/appscan/ASoC/appseccloud_whats_new_cm.html

#### 今日無更新

23 項，名單與各產品目前的版本見 [26 項產品現況](../../products/README.md)。

#### 今日無法確認

1 項：

- Software Risk Manager (SRM)：文件入口頁 https://docs.blackduck.com/p/softwareriskmanagement 打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。GitHub 上的部署用 Helm chart（codedx/srm-k8s）最新仍是 v1.91.0（2026-11-17），它只是 chart 的版本紀錄，看不到 SRM 本身改了什麼，所以無法判斷有沒有新版。

以下是個別來源或個別項目沒能確認，所屬產品的當天狀態不受影響，不算在上面的 1 項裡：

- Palsys One：HCL 頁面沒有寫「New on November 29, 2026」這一節各項功能需要的授權。
- Instana：IBM 安全公告的查詢今天第一次回 504，重試後有回應，但回應裡沒有 2026-11-27 的 node/7298440，最上面一筆是 node/7297963（2026-11-24）；直接打開 https://www.ibm.com/support/pages/node/7298440 是讀得到的。查詢結果為什麼少了這一筆無法確認，比對紀錄維持 node/7298440，不列為更新。
- OpenShift：Errata Search 最上面一筆變成 RHBA-2026:104304（NVIDIA OpenGPU 的 driver 映像，2026-11-27），不是 OpenShift 本身的更新，不列為更新。
- Software Risk Manager (SRM)：文件入口頁上的連結數量今天和昨天不一樣（83 個與 81 個），差在哪裡沒有確認。
- NKP：Nutanix 公告清單仍是 65 筆；今天沒有重讀各份 PDF，PDF 內文有沒有改無法確認。
- Confluent Platform：安全公告清單最新一筆仍是 CONFSA-2026-38；第二頁沒有讀。
- Rancher / RKE2：SUSE 的 Rancher Security 頁打得開，頁面上沒有公告清單可比對；改讀 Rancher 文件站的安全頁與 GitHub 公告。
- NeuVector：SUSE 文件站的 5.x release notes 舊網址今天仍回 404，改讀 NeuVector 自己的文件站與 GitHub。
- NeuVector：SUSE 的 Rancher Security 頁打得開，頁面上沒有公告清單可比對。
- JBoss EAP：Customer Portal 上的 8.1 Update 9.1 release notes 文章只讀標題與更新日期，內文需要訂閱，沒有讀。
- AppScan：仍沒有找到公開的安全公告頁。
- Seeker：仍沒有找到公開的安全公告頁。

#### 無公開來源

- CMC（IBM Certificate Management Console）：IBM Expert Labs 的資產，沒有公開的版本頁或公告頁，不列入檢查。

#### CI/CD 各工具狀態

12 個工具逐一列在 [CI/CD 產品頁](../../products/cicd.md)，今天有更新的：無；無法確認的：無。
