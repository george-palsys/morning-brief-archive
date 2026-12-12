# 晨報 2026-12-13（星期日）｜摘要

**今天最需要注意的一件事**：Nutanix 在 December 11, 2026 新發安全公告 #0069（CVE-2026-139281）：Linux 核心的 IPv6 分段重組問題可繞過有狀態防火牆，NKP 2.18、2.19 受影響，修正版還沒公布；可先在外圍防火牆擋外部 IPv6 流量。 → [產品動態](products.md)

## 產品動態

26 項：有更新 4、無更新 20、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

| 產品 | 更新 | 要不要動作 |
|---|---|---|
| [OpenShift](../../products/openshift.md) | RHSB-2026-022 修訂（December 11, 2026）：OpenShift Container Platform 5 與 4 受影響，新增九個 Operator 的對照表 | 要。先盤點叢集上的 Operator，評估套用 OLMConfig 緩解；修正版還沒有日期 |
| [Turbonomic](../../products/turbonomic.md) | IBM 安全公告修訂（12 December 2026）：IBM Concert Optimize 3.0.0 到 3.0.4 也列入受影響，修正仍是 8.21.5.1 修補 | 要。裝了 Concert Optimize 的客戶也要通知；做法和昨天相同 |
| [Vault](../../products/vault.md) | HCSEC-2026-64 更新（December 11, 2026）：HCP Terraform 遭未經授權存取，少數客戶受影響；自行安裝的 Vault 寫不受影響 | 不用。客戶問到時說明受影響的是 HCP Terraform；暫停自動升級的建議還沒解除 |
| [NKP](../../products/nkp.md) | 新公告 #0069（CVE-2026-139281，NKP 2.18、2.19 受影響，修正版待公布）；#0066（NGINX）修訂到 Version 1.1，NKP 仍沒有修正版 | 要。先在外圍防火牆擋外部 IPv6 流量；NKP 的修正版還沒公布，December 17 再看 |

無法確認：

- Software Risk Manager (SRM)：release notes 要登入才看得到，沒有公開的安全公告頁。

## CVE 重大新聞

4 則，其中 1 則和我們的產品線相關（JBCS httpd）；CISA KEV 比上一次讀到的多 1 筆（CVE-2026-140097，昨天已寫）。→ [完整內容](cve.md)

- CVE-2026-137827（後續）：Red Hat 一天內發布十一份 RHEL 的 httpd 修補，JBCS httpd 仍列為受影響、還沒有修補
- NemesIIS（CVE-2026-142748）後續：攻擊者用 AI 攻擊框架 ARTEX 在被入侵的伺服器上翻找金鑰與 Vault token；Huntress 統計 3,374 台伺服器受害
- GitHub 更新 5 月的資安事件：被複製的內部 repository 上修到約 4,300 個，部分含少量客戶提供的資料，已通知受影響的企業客戶
- Intel 公開 Etherscape：虛擬機裡的租戶可經由網卡驅動程式漏洞控制實體主機，針對 SR-IOV，後續找出超過 25 個高風險與重大漏洞

## 新知識

4 則：架構與實務 2 則、新工具與開源專案 1 則、新攻擊手法與防禦技術 1 則。→ [完整內容](knowledge.md)

- Red Hat 的四層修補流程：可信任的修正、建置驗證、受控發布、驗證與證據，寫修補 SOP 時可以對照
- Hugging Face Hub 的 SSH 在 2026-12-09 換成含後量子的主機金鑰；舊版 OpenSSH 加了新金鑰那幾行會弄壞整個 known_hosts
- Kueue v0.21 的 CapacityBuffer admission check（alpha）：等 Karpenter 把節點準備好才放行批次工作，避免佔著配額空等
- 可觀測性管線的三條攻擊路徑：tail sampling 注入、Prometheus federation、查詢端外洩；AI agent 取回的遙測要當成不可信資料

## 台灣 IT 重大事件

3 則。→ [完整內容](taiwan.md)

- 奧義智慧因應 ARTEX 類 AI 攻擊推出 AI 快速鑑識 XecIR 與受控的 AI 漏洞檢測兩項服務
- 國科會臺南沙崙「智慧創新算力中心」12 月 11 日動土，規劃 120MW，預計 2029 年啟用
- 環境部啟動總量管制排放交易（ETS）試行計畫：2027、2028 兩年試行，約 127 座工廠參加，不涉及實際金流

## 全世界 AI 新功能及重大事件

3 則，都和我們的產品線沒有直接關係。→ [完整內容](ai.md)

- OpenAI 發表 GPT-6.3 Astra：首次能理解影片與聲音，API 價格不變，資安能力列在 Critical 等級
- OpenAI 與 Anthropic 的前安全研究人員加入 Encode，推動加州 SB 27 限制前沿 AI 研發可用的算力
- 媒體報導 OpenAI 11 月的營收成長明顯放慢：企業產品比目標少 42%

## 清單維護

- 來源清單今天沒有修正，沒有送 PR。
- 109 個來源都重新打開過，6 個的比對紀錄有改。
- Nutanix 的 #0069 分數前後不一（頁首 9.8、內文 9.1），PDF 表格的欄位對應有一部分不能確定。
- Rancher 文件站的安全公告頁表格仍是空的（連續十天）；新知識今天只有 4 則，少 1 則。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
