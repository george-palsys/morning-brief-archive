# 晨報 2026-12-21（星期一）｜摘要

涵蓋 12/18（五）02:10 到 12/21（一）02:10

**今天最需要注意的一件事**：OpenShift 4.16、4.14、4.12 的 TALM（Topology Aware Lifecycle Manager）有安全更新，修 CVE-2026-155150（CVSS 9.9，Important）。只有在 ACM hub 上裝了 TALM 的客戶要更新。 → [產品動態](products.md)

## 週末補看

週六（12/19）、週日（12/20）兩份的每一則，只列標題與連結。那兩份是 v4，沒有深入主題。

- 產品動態｜OpenShift：Red Hat 發布 4.17.62、4.16.79（2026-12-18）與 4.14.81（RHSA-2026:113726，Critical）、4.18.64（2026-12-17）的安全更新；四條線都修 CVE-2026-140094（9.9，有建立 template 權限的使用者可以變成叢集管理員）｜2026-12-19｜[連結](../2026-12-19/products.md)
- 產品動態｜Instana：自架的 Standard Edition 出到 1.16.1（17 December 2026，修補多個 CVE）；發行說明總表同時列出 Custom Edition 1.13.1 與 Classic Edition 329-1｜2026-12-19｜[連結](../2026-12-19/products.md)
- 產品動態｜QSE：IBM Quantum Safe Explorer 2.4.0.0（18 December 2026）新增 Interface discovery 掃描、支援分析 Go 的密碼學用法、可以自訂掃描排除項目｜2026-12-19｜[連結](../2026-12-19/products.md)
- 產品動態｜NKP：Nutanix 更新 NGINX 漏洞公告 #0066（Version 1.2），寫明 NKP 2.17.x、2.18.x、2.19.x 受影響、沒有替代做法，修正版預計 2027 年 1 月底與 2 月底才出；#0069 仍在等修正版｜2026-12-19｜[連結](../2026-12-19/products.md)
- 新知識｜Istio 的後量子密碼進度：1.32 起預設支援 X25519MLKEM768；mesh 內部的 mTLS 沒有曲線設定可調，要靠另一個合規政策｜2026-12-19｜[連結](../2026-12-19/knowledge.md)
- 新知識｜Kubernetes v1.38：Workload-Aware Scheduling 的核心功能進到 Beta，一組 Pod 可以當成一個單位排程，但預設仍是關的｜2026-12-19｜[連結](../2026-12-19/knowledge.md)
- 新知識｜MITRE 公布 2026 年 CWE Top 25：第一次把 KEV 與 EPSS 算進排名，XSS 仍是第一，OS 指令注入從第 9 升到第 2｜2026-12-19｜[連結](../2026-12-19/knowledge.md)
- CVE｜CISA KEV 在 2026-12-17 新增 3 筆：Ping Identity PingAM（CVE-2026-133146）、Barracuda Email Security Gateway（CVE-2026-151754）、Drupal core（CVE-2026-154269），到期日都是 2026-12-20；同時移除 2 筆｜2026-12-19｜[連結](../2026-12-19/cve.md)
- CVE｜CVE-2026-143945 Node.js 26：JSON.parse 在 V8 裡的 use-after-free（CVSS 9.8），修正版 26.15.1；Node.js 22 與 24 不受影響｜2026-12-19｜[連結](../2026-12-19/cve.md)
- CVE｜【與我們的產品線相關】VMware：Broadcom 一次修補 13 個漏洞，其中 CVE-2026-149556（9.3）可以從虛擬機跳到 ESX 主機；另有 vCenter 的 CVE-2026-149565（8.8）｜2026-12-19｜[連結](../2026-12-19/cve.md)
- CVE｜Apache Traffic Server 一次修補 39 個漏洞，兩個在 CVSS 3.1 是 10.0（CVE-2026-150577、CVE-2026-150543）；修正版 9.2.17 與 10.2.2｜2026-12-19｜[連結](../2026-12-19/cve.md)
- 台灣 IT｜TeamT5 的 2026 年亞太威脅報告：臺灣全年遭 193 起 APT 攻擊，是區域內最多；攻擊者從 IT 服務商與電信業者下手｜2026-12-19｜[連結](../2026-12-19/taiwan.md)
- 台灣 IT｜票交所的電子支票預計 2027 年 7 月試營運、10 月正式上線，系統由臺灣網路認證得標，對金融機構開放 OpenAPI｜2026-12-19｜[連結](../2026-12-19/taiwan.md)
- AI｜OpenAI 推出 GPT-Live-1.2：語音對話加上即時視訊與螢幕分享，付費方案預設使用，API 同步開放｜2026-12-19｜[連結](../2026-12-19/ai.md)
- AI｜Mistral 發表兩個開放權重的模型 Mistral Nano 與 Mistral Flash 5，Flash 5 有 422B 個參數｜2026-12-19｜[連結](../2026-12-19/ai.md)
- 產品動態｜OpenShift：4.18.64、4.17.62、4.16.79 各多了一份 Critical 的公告（2026-12-18），修 kernel 的 CVE-2026-99362（9.4）、CVE-2026-139281（9.1）、CVE-2026-139120（9.8）；Red Hat 另為 Dirty Wrap 發了 RHSB-2026-024｜2026-12-20｜[連結](../2026-12-20/products.md)
- 產品動態｜Concert：IBM 在 18 Dec 2026 發布兩份 IBM Concert Software 的安全公告，一份是 NGINX HTTP/2 的 CVE-2026-123633、CVE-2026-123007，一份是 Java4Shell 的 CVE-2026-114938，三個的 CVSS 都是 8.1｜2026-12-20｜[連結](../2026-12-20/products.md)
- 新知識｜Kubernetes v1.38：ConfigMap、Secret 這類 volume 裡的檔案可以直接指定擁有者 UID（Beta，預設開啟），不必再用 root 的 initContainer 去 chown｜2026-12-20｜[連結](../2026-12-20/knowledge.md)
- 新知識｜假的修正方法：攻擊者在 GitHub 的錯誤回報底下留言，照著原文的錯誤訊息編出「解法」，要使用者貼一行 PowerShell 指令｜2026-12-20｜[連結](../2026-12-20/knowledge.md)
- 新知識｜Go 1.28 第一個候選版本：改善平行編譯，建置速度通常快約 20%；驗證模組校驗資料庫時預設多驗一個後量子簽章 ML-DSA-44｜2026-12-20｜[連結](../2026-12-20/knowledge.md)
- CVE｜CISA KEV 在 2026-12-18 新增 Mitel MiCollab 與 MiVoice 的 8 筆，到期日 2026-12-21；最高的是 CVE-2026-146868（9.9）｜2026-12-20｜[連結](../2026-12-20/cve.md)
- CVE｜CISA KEV 同一天新增 Acronis Backup 外掛的 2 筆：CVE-2026-152070、CVE-2026-152079（都是 8.8），到期日 2027-01-01；清單同時少了 PingIDM 的 2 筆｜2026-12-20｜[連結](../2026-12-20/cve.md)
- CVE｜【與我們的產品線相關】CVE-2026-98432 Linux kernel 的 TCP 漏洞（CVSS 9.8）：Google Project Zero 示範不靠 Multipath TCP、用一條普通的 TCP 連線就能觸發；修正的 kernel 十月就有了｜2026-12-20｜[連結](../2026-12-20/cve.md)
- CVE｜LiteLLM proxy：五份安全公告，兩份是重大（9.9 與 9.8）；拿到任何一把有效的 key 就可能讀出 AI 供應商的 API key 與 master key｜2026-12-20｜[連結](../2026-12-20/cve.md)
- 台灣 IT｜安碁資訊說明為什麼推 AI 紅隊評估：企業的 AI 有五個會被攻擊的地方；用 AI 找漏洞，每個漏洞的平均成本最低 0.1 美元｜2026-12-20｜[連結](../2026-12-20/taiwan.md)
- 台灣 IT｜創泓科技與奧義維度合作，預計 2027 年第一季起提供「無人機偵測即服務」（DDaaS）；奧義維度首次展示自己研發的空域感知系統｜2026-12-20｜[連結](../2026-12-20/taiwan.md)
- AI｜Apple 的 Xcode 27.3 內建支援 GitHub Copilot：不用另外裝延伸套件，就能把跨檔案的修改交給 AI 代理｜2026-12-20｜[連結](../2026-12-20/ai.md)
- AI｜EFF 要求 Google 讓所有人都能關掉搜尋裡的 AI，並推出瀏覽器延伸套件 Just the Links；Google 本週和美國 FTC 以 10 億美元和解，同意讓學校關閉 AI 功能｜2026-12-20｜[連結](../2026-12-20/ai.md)

KEV 新增（catalogVersion 2026.12.18）：

- CVE-2026-152070｜Acronis Acronis Backup｜加入 2026-12-18｜到期 2027-01-01
- CVE-2026-152079｜Acronis Acronis Backup｜加入 2026-12-18｜到期 2027-01-01
- CVE-2026-146857｜Mitel MiCollab｜加入 2026-12-18｜到期 2026-12-21
- CVE-2026-146859｜Mitel MiCollab｜加入 2026-12-18｜到期 2026-12-21
- CVE-2026-146868｜Mitel MiCollab and MiVoice｜加入 2026-12-18｜到期 2026-12-21
- CVE-2026-146879｜Mitel MiCollab｜加入 2026-12-18｜到期 2026-12-21
- CVE-2026-146888｜Mitel MiCollab｜加入 2026-12-18｜到期 2026-12-21
- CVE-2026-155111｜Mitel MiCollab｜加入 2026-12-18｜到期 2026-12-21
- CVE-2026-155112｜Mitel MiCollab｜加入 2026-12-18｜到期 2026-12-21
- CVE-2026-155117｜Mitel MiCollab｜加入 2026-12-18｜到期 2026-12-21

本週到期的 KEV：

- CVE-2026-146857｜Mitel MiCollab｜到期 2026-12-21
- CVE-2026-146859｜Mitel MiCollab｜到期 2026-12-21
- CVE-2026-146868｜Mitel MiCollab and MiVoice｜到期 2026-12-21
- CVE-2026-146879｜Mitel MiCollab｜到期 2026-12-21
- CVE-2026-146888｜Mitel MiCollab｜到期 2026-12-21
- CVE-2026-155111｜Mitel MiCollab｜到期 2026-12-21
- CVE-2026-155112｜Mitel MiCollab｜到期 2026-12-21
- CVE-2026-155117｜Mitel MiCollab｜到期 2026-12-21
- CVE-2026-144435｜F5 AI Guardrails and Red Team｜到期 2026-12-23
- CVE-2026-23871｜Meta Platforms WhatsApp｜到期 2026-12-23
- CVE-2026-0342｜Palo Alto Networks PAN-OS｜到期 2026-12-24

這些 CVE 的 NVD、KEV、EPSS 查證逐筆寫在 [CVE](cve.md) 的第二則。

## 產品動態

26 項：有更新 1、無更新 23、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [OpenShift](../../products/openshift.md) | 4.16、4.14、4.12 的 Topology Aware Lifecycle Manager（TALM）安全更新（2026-12-20，Important），修 CVE-2026-155150（CVSS 9.9）；5.0 到 4.19 沒有新的修補版 | 看情況。只有在 ACM hub 上裝了 TALM 的客戶要更新這個 Operator；沒有裝的客戶今天不用動 |

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：release notes 要登入才看得到，沒有公開的安全公告頁。

## CVE 重大新聞

2 則，都沒有標【與我們的產品線相關】；CISA KEV 和昨天相同，沒有新增。→ [完整內容](cve.md)

- 1Password 瀏覽器延伸套件自動填入選單的旁路：惡意網頁量選單高度就能推出信用卡號前後各 4 碼與 email；8.12.50.20 已修一部分，沒有 CVE 編號
- 週一彙整：KEV 這四天新增 10 筆、本週到期 11 筆，連同週末補看標題提到的 CVE 共 29 個，逐筆查 NVD、KEV、EPSS

## 新知識

3 則。→ [完整內容](knowledge.md)

- NIST 發布《超級智慧風險管理框架 2.0》初步公開草案（NIST SP 2400-101），AI RMF 三年來第一次改版，加入 AI 代理的身分與最小權限；意見徵詢到 2027年2月8日
- SUOMIRAT：Rust 寫的後門，靠 ClickFix（請訪客自己貼指令）散布，誘餌放在被入侵的 WordPress 網站；Elastic Security Labs 追蹤為 REF1732
- Kubernetes v1.38 把 WatchList（串流式 LIST，KEP-3157）升到 GA：informer 啟動時改由 API server 逐筆串流現有物件，降低大叢集 API server 的記憶體尖峰

## 深入主題

1／9 量子安全與 PQC：密碼學盤點的共同格式 CBOM：CycloneDX 怎麼描述演算法、憑證、金鑰與協定。→ [完整內容](deep-dive.md)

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
- OpenShift 5.0 的 TALM：Red Hat 的資料寫受 CVE-2026-155150 影響、沒有列修正的公告（14:36 查）；4.18 到 4.22 仍然沒有查到。
- 這一份在 2026-12-21 下午改寫成 v5：用的是 02:10 蒐集的結果，下午新查的只有 CVE 的四個來源、第 3 則新知識與深入主題。
- OpenShift Pipelines 的文件站入口今天轉到 1.25 的文件（昨天是 1.24）。
- CI/CD 的 12 個工具今天都沒有更新，JFrog 仍讀不到版號。
- 等 George 決定：JFrog 的 Self-Managed 版號每天都讀不到，要不要調整規則（2026-12-14 提出）。
- 今天是星期一，沒有本週回顧與本週動手題。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
