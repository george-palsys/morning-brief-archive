# 晨報 2026-12-21（星期一）｜摘要

**今天最需要注意的一件事**：OpenShift 4.16、4.14、4.12 的 TALM（Topology Aware Lifecycle Manager）有安全更新，修 CVE-2026-155150（CVSS 9.9，Important）。只有在 ACM hub 上裝了 TALM 的客戶要更新。 → [產品動態](products.md)

## 產品動態

26 項：有更新 1、無更新 23、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [OpenShift](../../products/openshift.md) | 4.16、4.14、4.12 的 Topology Aware Lifecycle Manager（TALM）安全更新（2026-12-20，Important），修 CVE-2026-155150（CVSS 9.9）；5.0 到 4.19 沒有新的修補版 | 看情況。只有在 ACM hub 上裝了 TALM 的客戶要更新這個 Operator；沒有裝的客戶今天不用動 |

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：release notes 要登入才看得到，沒有公開的安全公告頁。

## CVE 重大新聞

1 則，和我們的產品線沒有直接關係；CISA KEV 和昨天相同，沒有新增。→ [完整內容](cve.md)

- 1Password 瀏覽器延伸套件自動填入選單的旁路：惡意網頁量選單高度就能推出信用卡號前後各 4 碼與 email；8.12.50.20 已修一部分，沒有 CVE 編號

## 新知識

2 則。→ [完整內容](knowledge.md)

- NIST 發布《超級智慧風險管理框架 2.0》初步公開草案（NIST SP 2400-101），AI RMF 三年來第一次改版，加入 AI 代理的身分與最小權限；意見徵詢到 2027年2月8日
- SUOMIRAT：Rust 寫的後門，靠 ClickFix（請訪客自己貼指令）散布，誘餌放在被入侵的 WordPress 網站；Elastic Security Labs 追蹤為 REF1732

## 台灣 IT 重大事件

2 則。→ [完整內容](taiwan.md)

- 大同、和泰汽車、寬宏藝術、台智雲 12月17日晚間發資安重訊；和泰車約 3,117 筆車主資料可能被讀取，出事的是委外廠商的活動平臺
- Meta 公布第五次聯合打詐行動：切斷緬甸 40 處詐騙園區的網路、移除逾 24.5 萬個帳號，13 個參與的國家與地區首度明列臺灣

## 全世界 AI 新功能及重大事件

2 則。→ [完整內容](ai.md)

- Anthropic 擴大防護：從下一個 Opus 模型起，Claude 不協助 LLM 預訓練的研究，被擋時會顯示並退回較早的模型；一般機器學習與日常寫程式不受影響
- 美國 FAA 航管員向國會吹哨：AI 工具 SMART 導入太急，今年秋天多起建議與現場專家的判斷相反；是單方面的說法

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 110 個來源今天都打開過；1 個失敗：NeuVector 在 SUSE 文件站的舊網址回 404。
- OpenShift 4.18 到 5.0 各線的 TALM 受不受 CVE-2026-155150 影響，沒有查到。
- OpenShift Pipelines 的文件站入口今天轉到 1.25 的文件（昨天是 1.24）。
- CI/CD 的 12 個工具今天都沒有更新，JFrog 仍讀不到版號。
- 等 George 決定：JFrog 的 Self-Managed 版號每天都讀不到，要不要調整規則（2026-12-14 提出）。
- 今天是星期一，沒有本週回顧與本週動手題。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
