# 晨報 2026-12-12（星期六）｜摘要

**今天最需要注意的一件事**：IBM 在 2026-12-10 發布 Turbonomic 的安全公告：NGINX 四個 CVE（CVSS 都是 8.1）影響 On-Prem 8.0.0 到 8.21.5，所有現有安裝都在範圍內；要先升到 8.21.5 再套 8.21.5.1 修補，離線環境用 8.21.5.1 的 ISO 更新。 → [產品動態](products.md)

## 產品動態

26 項：有更新 4、無更新 20、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [Turbonomic](../../products/turbonomic.md) | IBM 安全公告（10 December 2026）：NGINX 四個 CVE（CVSS 都是 8.1），影響 On-Prem 8.0.0 到 8.21.5，修正是 8.21.5.1 修補 | 要。先升到 8.21.5 再套 8.21.5.1；離線環境要先取得 8.21.5.1 的 ISO |
| [NKP](../../products/nkp.md) | 安全公告 #0061 修訂到 Version 1.5（清單日期 Dec 11, 2026）：NKP 2.17.x 到 2.19.x 受影響，2.19.1 已修；#0062（TCP Ghost，CVSS 9.8）今天讀了 PDF，NKP 列在受影響、修正版待公布 | 要。#0062 目前沒有 workaround 也沒有修正版，先限制網路暴露面；#0061 規劃升到 2.19.1，升級前到 Nutanix Support Portal 確認 |
| [JBoss EAP](../../products/jboss-eap.md) | 三張容器映像 errata（2026-12-11）：RHBA-2026:113765（8.2）、RHBA-2026:113764（8.1）、RHBA-2026:113763（7.4），8.2 與 8.1 兩張是為了帶進 openssl 安全更新；EAP 版本仍是 8.1 Update 9.1 | 用官方 EAP 映像的排程重建並重新部署；VM 上的安裝不用動 EAP，openssl 走作業系統的修補流程 |
| [Palsys One](../../products/palsys-one.md) | HCL AppScan on Cloud「New on December 10, 2026」：IAST PHP agent 支援 PHP 8.5.x、Node.js agent 可以走 proxy、Java 與 .NET agent 有安全性更新 | 不急。已經裝 IAST agent 的下次維護時換新版；主機只能經 proxy 上網的 Node.js 應用程式現在可以接 |

無法確認：

- Software Risk Manager (SRM)：release notes 要登入才看得到，沒有公開的安全公告頁。

## CVE 重大新聞

5 則，都和我們的產品線沒有直接關係；CISA KEV 今天新增 1 筆（CVE-2026-105519）。→ [完整內容](cve.md)

- CVE-2026-105519：Microsoft 為 IIS 發布頻外修補，不需登入就能繞過存取限制、可能遠端執行，CVSS 8.1，已被利用並列入 CISA KEV
- Citrix NetScaler 一次修六個重大漏洞（CVE-2026-141110 等），CVSS 9.3 到 9.4，涵蓋 ADC、Gateway 與 Console，目前沒有已知的攻擊
- CVE-2026-0342：PAN-OS 的 SAML 驗證沒有正確檢查簽章，不需登入就能讓防火牆重開進維護模式，CVSS 8.3，已有人嘗試利用
- Python 的 JSON 函式庫 orjson 有多個記憶體安全漏洞（CVE-2026-111182 等）還沒有修補，每月下載 2.38 億次，Trail of Bits 建議先換掉
- CVE-2026-140097：前端建置工具 Vite 的開發伺服器漏洞（CVSS 9.1）被用來植入 Havoc 後門，C2 流量偽裝成 Kubernetes API

## 新知識

4 則：架構與實務 2 則、原廠新功能 1 則、新工具與開源專案 1 則。→ [完整內容](knowledge.md)

- Cloudflare 替客戶網域換密碼學的實作說明：代管的 P-256 憑證 2027-01-15 前全部重發成 P-384，自己上傳憑證的要在 2027-02-23 前自己換
- 用 OpenTelemetry 追蹤多階段的 AI agent 工作流程：每一次嘗試各自一個 span，才看得出「做完了」背後重做了幾次
- Red Hat migration toolkit for virtualization 5 正式推出：Hyper-V 的冷遷移有正式支援，另外給 OpenShift Lightspeed 一個 MCP server
- Cloudflare 開源自己的 LLM 推論引擎 Infire：用 Rust 寫，定位是參考實作，官方自己說功能落後主流引擎一個世代

## 台灣 IT 重大事件

5 則。→ [完整內容](taiwan.md)

- TWCERT/CC：Microsoft 一週內修補 IIS 相關的三個漏洞，兩個已被利用，Windows 與 .NET Framework 兩類更新都要裝
- 康和證券發布重大訊息：客戶收到詐騙郵件後查出系統遭未經授權存取；同一週好樂迪與睿禾金碳也公告系統遭攻擊
- 行政院資安會報：2027 年起資安情資透過公協會通知企業，數發部取得四家業者的 AI 檢測工具，12 月底前發布政府機關後量子密碼遷移策略
- CrowdStrike：Vapor Panda 用 AI 滲透測試框架 ARTEX 攻擊近 60 個國家約 290 個組織，臺灣的半導體、航運與政府機關都是目標
- 國科會 11 月 28 日遭駭後正在重建資訊系統：主委說資料沒有遭竊，但恢復服務後研究人員一度看得到別人的資料

## 全世界 AI 新功能及重大事件

5 則，都和我們的產品線沒有直接關係。→ [完整內容](ai.md)

- Anthropic 的 AI 研發風險更新報告：Model 7 首次觸發「自動化 AI 研發」門檻，進步速度估計是 2025 年 10 月以前的 2.17 倍
- Mozilla 用 OpenAI 的 GPT-6 Cyber 在約三週內找到 146 個 Firefox 的 bug，其中 17 個是高嚴重度
- Microsoft 自研的程式開發模型 MAI Code 2.1：Coding Agent Index 拿到 53 分，和最高推理強度的 GPT-6.2 Astra 同分，每項任務的費用約十分之一
- Gemini in Chrome 會自動套用使用者存好的 skill：判斷和目前的網頁與工作有關就直接用，不用每次下指令
- AWS 開源 NeptuneMemory：給 AI agent 的長期記憶，用圖形資料庫存專案的決策與規則，透過 MCP 讓不同的開發工具共用

## 清單維護

- 來源清單今天沒有修正，沒有送 PR。
- 109 個來源都重新打開過，5 個的比對紀錄有改。
- Nutanix 安全公告的 PDF 不用登入就下載得到，昨天沒讀到的 #0062 今天讀了。
- Rancher 文件站的安全公告頁表格仍是空的（連續九天）；v2.16.0 的 release notes 網址今天沒有重新確認。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
