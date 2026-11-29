# 晨報 2026-11-30（星期一）｜摘要

**今天最需要注意的一件事**：Linux kernel 內建的 NFS 伺服器有不需登入就能觸發的 heap overflow（CVE-2026-99362），Red Hat 評 Critical，OpenShift 的 RHCOS 列為受影響。先確認哪些主機在當 NFS 伺服器、2049 埠對誰開放。 → [CVE](cve.md)

## 產品動態

26 項：有更新 0、無更新 24、無法確認 1、無公開來源 1。今天 26 項都沒有更新。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：文件入口頁打得開，但 release notes 要登入才看得到，也沒有公開的安全公告頁。

## CVE 重大新聞

4 則。第一則與我們的產品線相關；CISA KEV 今天沒有新增。→ [完整內容](cve.md)

- 【與我們的產品線相關】CVE-2026-99362：Linux kernel 的 NFS 伺服器（nfsd）不需登入就能觸發 heap overflow，研究者稱為 NFS2ROOT，Red Hat 評 Critical
- CVE-2026-138278、CVE-2026-138279、CVE-2026-138227、CVE-2026-138225、CVE-2026-138226、CVE-2026-138165：D-Link 三款路由器（DIR-X1860Z、R95、R15）六個可遠端利用的漏洞，攻擊手法已公開
- CVE-2026-138374、CVE-2026-138377、CVE-2026-138376：Python 的 SSH 函式庫 AsyncSSH 三個漏洞，ProxyCommand 可被注入參數，修在 2.24.2
- CVE-2026-137992：XML 解析函式庫 libexpat 到 2.11.0 為止的版本，DTD 裡重複宣告屬性可讓解析耗掉大量 CPU

## 新知識

5 則。→ [完整內容](knowledge.md)

- NFS2ROOT 的原理：用戶端把回覆快取協商成 0 位元組，NFS 伺服器照樣把整份回覆寫進去
- AWS 把 trusted identity propagation 擴大到 IAM federation 與 IAM Roles Anywhere：role 背後是誰，可以拿來授權與稽核
- A2UI 1.0：agent 只描述要什麼畫面，由應用程式用自己的元件畫出來
- pnpm 12.24.0：tarball 一律照 npm 的方式解讀，解不出一樣的結果就拒絕安裝
- Cloudflare 的 Search for Agents：網站自己提供一個給 agent 查詢的端點，回的是原文段落，不是生成的答案

## 台灣 IT 重大事件

1 則。→ [完整內容](taiwan.md)

- Fortinet 自建的 FortiSASE 台灣節點（TPE-F1）啟用

## 全世界 AI 新功能及重大事件

0 則。今天沒有重大消息。→ [完整內容](ai.md)

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 今天打開 109 個來源，108 個讀得到，1 個回 404（NeuVector 在 SUSE 文件站的舊網址）。
- QSE 的 What's new 頁要不要加進來源清單，還在等 George 決定。
- 今天 109 個來源的最新一筆都和上一份晨報相同；Instana 的 IBM 公告查詢今天恢復正常。

→ [完整內容](maintenance.md)
