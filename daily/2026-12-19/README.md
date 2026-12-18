# 晨報 2026-12-19（星期六）｜摘要

**今天最需要注意的一件事**：OpenShift 4.14、4.16、4.17、4.18 的安全更新都修了 CVE-2026-140094（CVSS 9.9）：有建立 template 權限的一般使用者可以變成叢集管理員。5.0 到 4.19 修了沒有，今天沒有查。 → [產品動態](products.md)

## 產品動態

26 項：有更新 4、無更新 20、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [OpenShift](../../products/openshift.md) | 4.17.62、4.16.79（2026-12-18）與 4.14.81（RHSA-2026:113726，Critical）、4.18.64（2026-12-17）的安全更新，都修 CVE-2026-140094（9.9）；5.0 到 4.19 沒有新的修補版 | 看情況。還在 4.14、4.16、4.17、4.18 的客戶要排更新；5.0 到 4.19 的客戶今天不用動，但 CVE-2026-140094 在這幾條線的狀態要另外查 |
| [Instana](../../products/instana.md) | 自架 Standard Edition 1.16.1（17 December 2026，只有 CVE 修補）；總表另列 Custom Edition 1.13.1、Classic Edition 329-1；1.16.0（26 November 2026）把 raw spans 等資料改放物件儲存 | 看情況。自架客戶排更新；從 1.15 以前升上來會自動搬移資料，先在測試環境試；SaaS 客戶不用動 |
| [QSE](../../products/qse.md) | Quantum Safe Explorer 2.4.0.0（18 December 2026）：新增 Interface discovery 掃描、Go 的密碼學分析、可自訂的掃描排除項目 | 建議看。POC 測試項目可以考慮加 Interface discovery；先在自己的環境試過 |
| [NKP](../../products/nkp.md) | 安全公告 #0066（NGINX，Critical）更新到 Version 1.2：NKP 2.17.x 到 2.19.x 受影響、沒有替代做法，修正版預計 2027 年 1 月底（2.19.x）與 2 月底（2.20.x）；#0069 的修正版仍是 Pending | 建議看。有 NKP 的客戶要知道修正版還要等一個月以上，先盤點對外開放的 NGINX 入口 |

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：release notes 要登入才看得到，沒有公開的安全公告頁。

## CVE 重大新聞

4 則，其中 1 則和我們的產品線有關；CISA KEV 今天新增 3 筆。→ [完整內容](cve.md)

- CISA KEV 新增 3 筆：PingAM 的 CVE-2026-133146（9.5，沒有公開確認的修正版）、Barracuda ESG 的 CVE-2026-151754（9.2）、Drupal 的 CVE-2026-154269；到期日 2026-12-20
- CVE-2026-143945 Node.js 26：JSON.parse 的 use-after-free（CVSS 9.8），修正版 26.15.1；Node.js 22 與 24 不受影響，目前沒有已知的攻擊
- VMware：Broadcom 修補 13 個漏洞，CVE-2026-149556（9.3）可以從開了 3D 繪圖的虛擬機跳到 ESX 主機；vCenter 另有 CVE-2026-149565（8.8）
- Apache Traffic Server 修補 39 個漏洞，兩個在 CVSS 3.1 是 10.0、在 CVSS 4.0 是 7.8；修正版 9.2.17 與 10.2.2，沒有被利用的跡象

## 新知識

3 則。→ [完整內容](knowledge.md)

- Istio 的後量子密碼進度：1.32 起預設支援 X25519MLKEM768，1.26 起可在 gateway 設定；mesh 內部的 mTLS 要靠另一個合規政策
- Kubernetes v1.38：Workload-Aware Scheduling 的核心功能進到 Beta，一組 Pod 可以當成一個單位排程，但預設仍是關的
- MITRE 公布 2026 年 CWE Top 25：第一次把 KEV 與 EPSS 算進排名，XSS 仍是第一，OS 指令注入從第 9 升到第 2

## 台灣 IT 重大事件

2 則。→ [完整內容](taiwan.md)

- TeamT5 的 2026 年亞太威脅報告：臺灣全年遭 193 起 APT 攻擊，區域內最多；攻擊者從 IT 服務商與電信業者下手
- 票交所的電子支票預計 2027 年 7 月試營運、10 月正式上線，系統由臺灣網路認證得標（約 2,505 萬元），對金融機構開放 OpenAPI

## 全世界 AI 新功能及重大事件

2 則。→ [完整內容](ai.md)

- OpenAI 推出 GPT-Live-1.2：語音對話加上即時視訊與螢幕分享，Plus、Pro、Business、Enterprise 預設使用，API 同步開放
- Mistral 發表兩個開放權重的模型 Mistral Nano 與 Mistral Flash 5，Flash 5 有 422B 個參數

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 110 個來源今天都打開過；1 個失敗：NeuVector 在 SUSE 文件站的舊網址回 404。
- 昨天寫「110 個來源都打開過」，其中要用瀏覽器讀的幾個，今天無法從紀錄確認昨天是否都開了；今天都實際開了。Instana 的新版本可能因此晚了幾天才比對到。
- Polaris 的 release notes 頁面日期變了，哪幾項是新的無法判斷，Coverity 仍列無更新。
- CI/CD 的 12 個工具今天都沒有更新，JFrog 仍讀不到版號。
- 等 George 決定：JFrog 的 Self-Managed 版號每天都讀不到，要不要調整規則（2026-12-14 提出）。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
