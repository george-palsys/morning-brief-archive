# 晨報 2026-12-20（星期日）｜摘要

**今天最需要注意的一件事**：OpenShift 4.18.64、4.17.62、4.16.79 各多了一份 Critical 的安全公告（2026-12-18），修 kernel 的 CVE-2026-99362（CVSS 9.4）等。還在這三條線的客戶要排更新；5.0 到 4.19 沒有新的修補版。 → [產品動態](products.md)

## 產品動態

26 項：有更新 2、無更新 22、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [OpenShift](../../products/openshift.md) | 4.18.64、4.17.62、4.16.79 各多一份 Critical 的公告（2026-12-18），修 kernel 的 CVE-2026-99362（9.4）、CVE-2026-139281（9.1）等；另有 RHSB-2026-024（Dirty Wrap）；5.0 到 4.19 沒有新的修補版 | 看情況。還在 4.16、4.17、4.18 的客戶要排更新；5.0 到 4.19 的客戶今天不用動，Dirty Wrap 的修補狀態要到 RHSB-2026-024 查 |
| [Concert](../../products/concert.md) | 兩份安全公告（18 Dec 2026，High）：NGINX HTTP/2 的 CVE-2026-123633、CVE-2026-123007 與 Java4Shell 的 CVE-2026-114938，CVSS 都是 8.1；受影響 1.0.0 - 3.1.0.4-patch01，沒有替代做法 | 建議看。有裝 Concert 的客戶要升級；公告的修正版編號和文件站對不起來，升到哪一版先問 IBM |

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：release notes 要登入才看得到，沒有公開的安全公告頁。

## CVE 重大新聞

4 則，其中 1 則和我們的產品線有關；CISA KEV 2026-12-18 新增 10 筆。→ [完整內容](cve.md)

- CISA KEV 新增 Mitel MiCollab 與 MiVoice 的 8 筆，到期日 2026-12-21；最高的是 CVE-2026-146868（9.9），修正版 MiCollab 10.3 HF1
- CISA KEV 新增 Acronis Backup 外掛的 CVE-2026-152070、CVE-2026-152079（都是 8.8），到期日 2027-01-01；清單同時少了 PingIDM 的 2 筆，總數 1861 筆
- CVE-2026-98432 Linux kernel 的 TCP 漏洞（CVSS 9.8）：Project Zero 示範不靠 Multipath TCP 也能觸發，「沒開 MPTCP」不能當成不修的理由；修正的 kernel 十月就有
- LiteLLM proxy 五份安全公告，兩份重大（9.9 與 9.8）：任何一把有效的 key 就可能讀出 AI 供應商的 API key 與 master key；修正版 1.114.1 等

## 新知識

3 則。→ [完整內容](knowledge.md)

- Kubernetes v1.38：ConfigMap、Secret 這類 volume 裡的檔案可以直接指定擁有者 UID（Beta，預設開啟），不必再用 root 的 initContainer
- 假的修正方法：攻擊者在 GitHub 的錯誤回報底下留言，照著原文編出「解法」，要使用者貼一行 PowerShell 指令；50 則留言分布在 45 個 repository
- Go 1.28 第一個候選版本：建置速度通常快約 20%；驗證模組校驗資料庫時預設多驗後量子簽章 ML-DSA-44；正式版預計 2027 年 2 月

## 台灣 IT 重大事件

2 則。→ [完整內容](taiwan.md)

- 安碁資訊說明 AI 紅隊評估：企業的 AI 有五個會被攻擊的地方；用 AI 找漏洞，每個漏洞的平均成本最低 0.1 美元（業者自己的測試）
- 創泓科技與奧義維度合作，預計 2027 年第一季起提供無人機偵測即服務（DDaaS）；奧義維度首次展示空域感知系統 XecDefend VEC-AR01

## 全世界 AI 新功能及重大事件

2 則。→ [完整內容](ai.md)

- Apple 的 Xcode 27.3 內建支援 GitHub Copilot，不用另外裝延伸套件；先前已整合 Claude Agent 與 Codex
- EFF 要求 Google 讓所有人都能關掉搜尋裡的 AI，並推出延伸套件 Just the Links；Google 本週和美國 FTC 和解，同意讓學校關閉 AI 功能

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 110 個來源今天都打開過；1 個失敗：NeuVector 在 SUSE 文件站的舊網址回 404。
- Concert 兩份公告寫的修正版編號和文件站的版本對不起來，沒有查到對應關係，產品現況表維持 3.1.0.3。
- RKE2 的 GitHub 發行頁出現 v1.38.0-rc1+rke2r1，是候選版本，沒有當成更新。
- CI/CD 的 12 個工具今天都沒有更新，JFrog 仍讀不到版號。
- 等 George 決定：JFrog 的 Self-Managed 版號每天都讀不到，要不要調整規則（2026-12-14 提出）。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
