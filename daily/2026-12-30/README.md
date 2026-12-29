# 晨報 2026-12-30（星期三）｜摘要

**今天最需要注意的一件事**：26 項產品今天都沒有更新。Linux 核心新漏洞 CVE-2026-157642 可繞過 IPv6 防火牆規則，Red Hat 列 RHEL 與 OpenShift 的 RHCOS 受影響、還沒有修正；本月修過 CVE-2026-139281 不算修好。 → [CVE](cve.md)

## 產品動態

26 項：有更新 0、無更新 24、無法確認 1、無公開來源 1。→ [完整內容](products.md)｜[26 項產品現況](../../products/README.md)

今天 26 項都沒有更新。

無法確認：

- [Software Risk Manager (SRM)](../../products/srm.md)：release notes 要登入才看得到，沒有公開的安全公告頁。

## CVE 重大新聞

3 則，前 2 則標【與我們的產品線相關】；CISA KEV 新增 3 筆，寫在第三則。→ [完整內容](cve.md)

- 【與我們的產品線相關】Linux 核心 CVE-2026-157642（BunkerBuster）可繞過 IPv6 防火牆規則；Red Hat 列 RHEL 與 OpenShift 的 RHCOS 受影響、還沒有修正；本月修過 CVE-2026-139281 的要另外追這一筆
- 【與我們的產品線相關】QEMU 虛擬機逃逸 CVE-2026-137688（Red Hat 評 Important 8.2）：RHEL 8、9、10 與 OpenShift 的 RHCOS 列為受影響，Red Hat 還沒有修正套件；修補後虛擬機要整個關機再開
- CISA KEV 新增三筆（2026-12-31 到期）：SonicWall SMA 1000 的 CVE-2026-152654、Movable Type 的 CVE-2026-139968、Rocket Terminal Emulator 的 CVE-2026-155261；都不是我們代理的產品

## 新知識

3 則。→ [完整內容](knowledge.md)

- Ansible Galaxy 被入侵、12月26日起下線：攻擊者 12月7日上傳會在 Galaxy 伺服器執行的 collection，目標是使用者的 GitHub OAuth token；12月7日之後從 Galaxy 下載的內容要清查
- CNCF 部落格：在 Kubernetes 上跑多人共用的 MCP 伺服器的做法，入口不放連線狀態、用租約協調只能跑一份的工作、預設用 NetworkPolicy 擋雲端中繼資料位址
- VMware vCenter 身分驗證繞過漏洞公開 5 天就被利用：攻擊者 69 秒匯出 1,500 多筆 SSO 目錄資料，並留下修補後仍可用的管理帳號；補完漏洞還要查帳號、輪替憑證

## 深入主題

1／9 量子安全與 PQC（GCM、QSE）：OpenSSH 10.7 怎麼往後量子密碼走：金鑰交換、簽章、預設金鑰三件事分開看。→ [完整內容](deep-dive.md)

## 台灣 IT 重大事件

3 則。→ [完整內容](taiwan.md)

- 數發部 12月29日公布 MyData 資安事件：約 45.9 萬戶的戶籍與身分證資料可能遭不當下載，駭客繞過今年 7 月上線的身分驗證程式、經 API 讀取戶政資料；多次檢測都沒發現這個弱點
- 八大公股銀行強化網銀與行動銀行交易驗證：一銀（12月16日）、彰銀（12月21日）已導入搖手機驗證，多家把非約定轉帳改成生物辨識；金管會要簡訊 OTP 在明年第 1 季底前退場
- 三商家購與宏塑 12月28日發布資安重大訊息：三商家購部分會員帳號遭未授權變更密碼、子公司三友藥妝的會員與訂單資料遭存取；宏塑 12月24日部分伺服器檔案遭加密

## 全世界 AI 新功能及重大事件

3 則。→ [完整內容](ai.md)

- Google 證實 Gemini 4 Hydrogen 與 Carbon 兩個模型的程式碼在 12月24、25日被偷：攻擊者利用和員工憑證有關的弱點進到獨立的雲端測試環境；Google 說沒有客戶或訓練資料被存取
- Anthropic 移除 Claude Desktop 裡未告知的裝置指紋模組：12月15日到 27日在不到 10% 的個人方案帳號上蒐集硬體序號、磁碟加密與防毒狀態等；Team 與 Enterprise 帳號沒有納入，更新到新版即移除
- 日本數位廳 12月28日啟動主權 AI 基礎模型採購：業者要交付模型權重或容器映像檔、由政府自己部署在政府雲，授權驗證、遙測與更新檢查都不得連外；2027 年 4 月上旬公布結果

## 清單維護

- 來源清單（products.yaml）今天沒有修正，沒有送 PR。
- 110 個來源今天都打開過；1 個失敗：NeuVector 在 SUSE 文件站的舊網址回 404。
- 110 個來源的比對紀錄今天都沒有變動。
- 今天寫出編號的 CVE 共 6 個，都查了 Red Hat、NVD、KEV、EPSS。
- Coverity 的來源網址、Operator 類的公告要不要加來源、GCM 要不要改名為 QSCM、JFrog 讀不到時 CI/CD 怎麼列、RHBA 算不算公告、同一份公告點名兩個產品怎麼算、AppScan on Cloud 的日期怎麼寫，都還等 George 決定。
- 24 個產品頁都已更新，沒有漏掉的。

→ [完整內容](maintenance.md)
