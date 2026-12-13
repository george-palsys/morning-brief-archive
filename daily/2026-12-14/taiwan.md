# 台灣 IT 新聞｜2026-12-14

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天只有 1 則，來自 iThome：安碁資訊推出 AI 紅隊安全評估服務。週末到今天凌晨，iThome 與 TWCERT/CC 沒有新的重大資安事件或重大訊息被選進來，沒有湊數。另外，今天 [CVE 重大新聞](cve.md) 第三則的 StormBamboo 釣魚攻擊，報導提到用了台灣政府的電子郵件帳號，內容寫在那一段，這裡不重複。

### 安碁資訊推出 AI 紅隊安全評估（AI Red Teaming）共 20 個測試項目，另有 AI 輔助的進階紅隊演練服務

- 發生什麼事：來自 iThome 2026-12-13 的報導。安碁資訊是國內的資安服務業者，2026 年 12 月推出兩項檢測服務。
  - AI 紅隊安全評估（AI Red Teaming）：對象是企業自己的 AI 應用，共 20 個測試項目，其中 AI 應用層 14 項、AI 基礎架構 6 項。
  - 參考的框架是 OWASP 的 LLM 應用程式十大風險與 MITRE ATLAS。
  - 進階紅隊演練（Advanced Red Team with AI）：用 AI 加速分析、由專家把關。演練對象涵蓋對外網站、內部網站與 AD。
  - 測試前會先約定授權範圍與排除範圍，報導舉的排除例子是 OT。
- 影響：這是國內資安業者的服務消息，不是我們代理的產品，我們也不提供紅隊演練。對我們有用的是它列出的分法：AI 應用的檢測分成「應用層」與「基礎架構」兩塊。客戶把 AI 應用放在 OpenShift 或 RKE2 上時，基礎架構那一塊（平台權限、映像檔、secret、網路隔離）是我們的產品會碰到的範圍，可以先對照 NeuVector、Black Duck、Vault 各自管到哪裡。20 個項目的明細報導沒有逐項列出。
- 來源：https://www.ithome.com.tw/news/181251 （2026-12-13）。讀了 iThome 的報導全文；安碁資訊的新聞稿沒有打開。

