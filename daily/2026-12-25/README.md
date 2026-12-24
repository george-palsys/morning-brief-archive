# 晨報 2026-12-25（星期五）｜摘要

**今天最需要注意的一件事**：IBM 12月23日發布安全公告：CVE-2026-158198（CVSS 9.8）可繞過身分驗證。Turbonomic 地端版 8.0.0 到 8.22.0 與 Concert 3.0.0 到 3.0.4 受影響；修正是升到 8.22.0 再套 8.22.0.1，探針要改用 OAuth 2.0。 → [產品動態](products.md)

## 產品動態

26 項：有更新 4、無更新 20、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [Turbonomic](../../products/turbonomic.md) | IBM 安全公告（2026-12-23）：CVE-2026-158198（CVSS 9.8）可繞過身分驗證，On-Prem 8.0.0 到 8.22.0 受影響；修正是 8.22.0 加修補 8.22.0.1 | 要。排升級；kubeturbo、prometurbo 用本機帳號接的要改成 OAuth 2.0；暫時可用 blockRemoteProbes 擋 |
| [Concert](../../products/concert.md) | 同一份 IBM 公告（2026-12-23）點名 Concert platform 3.0.0 到 3.0.4：CVE-2026-158198（CVSS 9.8），影響 Optimize 功能與 Data access layer | 要看。3.0.x 的客戶確認有沒有用 Optimize 或 Data access layer；公告寫停用 TurboLite 的遠端探針 |
| [3scale](../../products/3scale.md) | 2.16.5 修補版（RHEA-2026:122502，2026-12-23）：修 3scale Operator 的 CVE-2026-154632（Red Hat 評 9.9，draft）；叢集範圍安裝有破壞性變更 | 要。升級前先確認安裝方式；叢集範圍且跨命名空間參照 Secret 的，要先照遷移指南做 |
| [Palsys One](../../products/palsys-one.md) | HCL AppScan on Cloud 12月24日更新：DAST 引擎到 10.13.1，修 Node.js 套件的 CVE-2026-143945（Red Hat 評 8.1，EPSS 百分位 0.97） | 雲端不用動手。客戶自己跑 Node.js 26 的服務要留意同一個漏洞 |

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：release notes 要登入才看得到，沒有公開的安全公告頁。

## CVE 重大新聞

4 則，都沒有標【與我們的產品線相關】；CISA KEV 比昨天多 4 筆。→ [完整內容](cve.md)

- CISA KEV 新增四筆（1863 → 1867），都是 12-26 到期：Quantum CatDV 的 CVE-2026-156441、CVE-2026-156442 與 Movable Type 的 CVE-2026-125615、CVE-2026-144980；Movable Type 另有 CVE-2026-139968 遭利用
- Trellix HX 三個重大漏洞遭利用：CVE-2026-107101、CVE-2026-107105（各 9.2）、CVE-2026-13403（10.0，未登入可執行指令）；修補是 hotfix HX-DMZ HF1
- SMB 簽章的 CVE-2026-126983（7.4），Microsoft 承認 Windows 11 與 Server 2022／2025 受影響、還沒有修補，暫時措施是要求 SMB 加密；Samba 已修
- DNSSEC 驗證缺陷可污染解析器快取：BIND 9 的 CVE-2026-11721、Unbound 的 CVE-2026-44690（Red Hat 評 8.6）、PowerDNS Recursor 的 CVE-2026-52688；修補 7月22日已發，細節現在公開

## 新知識

3 則。今天是星期五，有本週回顧（21 則）與本週動手題。→ [完整內容](knowledge.md)

- GitHub 推送保護預設多擋 8 類憑證（12月22日、23日）：GitLab 管線觸發權杖、Docker Swarm 解鎖金鑰、Confluent Cloud API 機密等；另有 3 類只警示
- 金管會《金融業後量子密碼遷移參考指引》：七大策略方向（含 CBOM、加密敏捷性），2026 到 2027 年治理與盤點，到 2035 年完成高風險系統遷移
- Anthropic 的 OSS Scanner：到 12月15日送出 85,077 份漏洞通報，維護者修了 21,337 個（25%）；同版本重複掃描結果約差 11%

## 深入主題

5／9 容器安全與 Kubernetes 平台（NeuVector、Rancher / RKE2、NKP）：PID 上限：一個 Pod 把節點的行程數用光會怎樣，Kubernetes v1.38 怎麼讓每個 Pod 有自己的上限。→ [完整內容](deep-dive.md)

## 台灣 IT 重大事件

3 則。→ [完整內容](taiwan.md)

- 資安署訪視 30 家企業：73% 沒有把漏洞處理程序文件化；2027 年起共契鼓勵廠商揭露是否有 PSIRT，並要求提供原廠的漏洞通報窗口（目前非強制）
- 刑事局打詐的封鎖清單含 cloudfront.net：12月23日 16:51 到 18:25 被停止解析 1 小時 34 分鐘，LINE Pay、SHOPLINE、公視新聞網等服務異常
- 臺北市政府修正 AI 作業指引（12月23日）：AI 代理人要用專屬帳號與最小權限，不可回復的操作先經人工確認，留存工具調用紀錄，並有緊急停止機制

## 全世界 AI 新功能及重大事件

2 則。→ [完整內容](ai.md)

- 後續：Claude Opus 5.6／Sonnet 5.6 的結構化輸出改版，不再保證 JSON 符合指定格式；失敗時 API 仍回 HTTP 200 並計費，程式要檢查停止原因
- 中信銀行用 8 支 AI 代理（1 主 7 子）解讀 COBOL 老程式，設 5 道自動檢查關卡、不讓模型替自己評分；PoC 一項報表的人力從 8 人天降到 2 人天

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 110 個來源今天都打開過；1 個失敗：NeuVector 在 SUSE 文件站的舊網址回 404。
- 同一份 IBM 公告同時點名 Turbonomic 與 Concert，今天兩項都算有更新；Concert 要不要這樣算，等 George 決定。
- Turbonomic 的 8.22.0 與 8.22.0.1 只在公告裡讀到，文件站最新仍是 8.21.5，版本欄先不改。
- Coverity 的來源網址要不要改成 current 那一頁、Operator 類的公告要不要加來源、GCM 要不要改名為 QSCM，都還等 George 決定。
- 今天寫出編號的 CVE 共 15 個，都查了 Red Hat、NVD、KEV、EPSS；3scale 公告其餘約 180 個沒有逐一查證，沒有寫出編號。
- CI/CD 的 JFrog 仍讀不到版號，今天整項列無更新；等 George 決定要不要調整規則（2026-12-14 提出）。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
