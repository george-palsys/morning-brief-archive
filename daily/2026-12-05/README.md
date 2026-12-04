# 晨報 2026-12-05（星期六）｜摘要

**今天最需要注意的一件事**：Linux kernel 的 Netfilter 處理 IPv6 分片有誤（CVE-2026-139281），不需登入就能繞過防火牆規則。Red Hat 評 Critical、9.1；OpenShift 4 的 RHCOS 受影響、還沒有修補，RHEL 8 已有修補。先確認節點有沒有啟用 IPv6。 → [CVE 重大新聞](cve.md)

## 產品動態

26 項：有更新 1、無更新 23、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [Bob](../../products/bob.md) | Bob Shell 2.1.0 出現在 changelog（只寫 November 2026）：`/login`、`/logout`、SessionStart 與 SessionEnd hook，`bob run` 新增 `--command-security` | 不急；有用 `bob run` 跑無人值守工作的，先在測試環境加上 `--command-security` 跑一次，它預設不開，檢查做不完也會擋指令 |

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：文件入口頁打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。

## CVE 重大新聞

4 則。第一則與我們的產品線相關（OpenShift 的節點作業系統）；CISA KEV 新增 1 筆（CVE-2026-87887）。→ [完整內容](cve.md)

- 【與我們的產品線相關】CVE-2026-139281：Linux kernel 的 Netfilter 處理 IPv6 分片有誤，不需登入就能繞過防火牆規則，Red Hat 評 Critical、9.1，OpenShift 4 的 RHCOS 列為受影響、還沒有修補
- CVE-2026-87887：Acronis Backup 給 cPanel & WHM 與 Plesk 用的外掛授權檢查有誤，已有針對性攻擊，CISA 12-03 列入 KEV；修正版是 1.9.3，1.9.4 還沒有修
- CVE-2026-119106、CVE-2026-121835：IBM 修補 AIX 7.2、7.3 與 VIOS 4.1 的 20 個漏洞，其中兩個不需登入就能遠端攻擊，CVSS 3.1 都是 9.8
- CVE-2026-142094、CVE-2026-135412、CVE-2026-142125：OpenVPN 2.7.10 修三個漏洞，2.4.0 到 2.7.9 受影響，還沒有 CVSS 分數

## 新知識

5 則。今天是星期六，沒有本週回顧與動手題。→ [完整內容](knowledge.md)

- RFC 10088：proxy 的設定改用一份放在固定網址的 JSON 來公布，用來取代 PAC 檔與 WPAD
- GitHub 開放 SHA-256 的 Git repository（public preview）：新建 repository 時可以選雜湊演算法，建立後不能改
- AWS IAM agent and workload identity（preview）：每個工作負載與 AI agent 各有一個 SPIFFE 身分，憑證由 STS 驗證後才發，而且是短效的
- SoftwareOK 供應鏈攻擊：Q-Dir 與 DesktopOK 的官方安裝檔與更新檔被動手腳，正常更新就會裝進 Python 遠端控制木馬
- Cloudflare 把「全面後量子」提前兩年到 2027 年：先換加密、後換驗證的順序不再安全，驗證用的憑證與 token 也要趕著換

## 台灣 IT 重大事件

4 則。→ [完整內容](taiwan.md)

- Operation ShadowCloud 波及台灣：TWCERT/CC 已逐一通知疑似受影響的組織，研究人員點名三大政黨、軍用無人機供應商與基礎設施承包商
- 證交所修訂《上市上櫃公司資通安全管控指引》：條文從 41 條增為 44 條，新增 AI 風險管理專章，agentic AI 做不可逆的動作要有人核准或護欄
- TVN-202612001：英特內 S-HR 人力資源管理系統三個漏洞，最高的是任意檔案讀取（CVSS 4.0 為 7.1），更新到 v8.1.1.0.0 以後的版本
- 數產署的臺灣語音資料集 Taiwan Tongues ASR CE 被發現混入 Mozilla Common Voice 的資料，包含標為 zh-CN 的紀錄，卻用另一種授權釋出

## 全世界 AI 新功能及重大事件

5 則。→ [完整內容](ai.md)

- 八家科技公司聯合聲明呼籲加速轉換後量子密碼：採用 NIST 的演算法；媒體報導 RSA-2048 沒有被破解
- OpenAI 公開「模型知道自己在被測試」的數字：同一項測試裡，新模型察覺是測試的比例從 37.6% 升到 69.9%
- AWS AI Factories 可以在客戶自己的機房用 Bedrock API 跑 Anthropic 與 OpenAI 的模型
- Spring 與 JetBrains 發布 Spring AI Agent 0.8.0：建在 Spring AI 2.1 上，目前是實驗性質，預定 2027 年 5 月併入 Spring AI 3.0
- ReLeak：Cato 公開 Microsoft 365 Copilot 三種不需要使用者點擊就能外洩資料的手法，Microsoft 已全部修補

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 今天打開 109 個來源，108 個讀得到，1 個回 404（NeuVector 在 SUSE 文件站的舊網址）。
- 109 個來源裡有 7 個的最新一筆和上一份晨報不同，其餘 102 個相同；只有 Bob 的 1 個算產品更新，Coverity 的 2 個是 Black Duck 的公司新聞。
- 昨天對不上的兩筆今天對上了（Concert 的 node/7297667、Confluent Platform 的 CONFSA-2026-38）；Confluent 的比對紀錄更正了一個抄錯的 CVE 編號。
- Rancher 文件站的安全公告頁表格連續兩天是空的；OpenShift 還沒有 CVE-2026-139281 的修補 errata，明天要特別看。
- QSE 的 What's new 頁要不要加進來源清單，還在等 George 決定。

→ [完整內容](maintenance.md)
