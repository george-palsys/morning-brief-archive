# 全世界 AI 新功能及重大事件｜2026-12-04

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 5 則。第一則和我們的後量子密碼產品線直接相關；第二到第四則都是「攻擊者用 AI agent 自動化攻擊」的實際案例；第五則是 Google 的新語音模型。

### 美國 NSA 要求國家安全系統立刻加速轉換後量子密碼：起因是前沿 AI 公司私下通報了影響部分密碼系統的發現

- 發生什麼事：這是 2026-12-02、12-03 晨報「Claude 找到格密碼量子演算法」的後續，新進展是美國政府表態並要求行動。The Hacker News 在 2026-12-03 報導，美國白宮國家網路總監辦公室（ONCD）、NSA 與 CISA 在 2026-12-02 發表聯合聲明，表示前沿 AI 公司私下向政府通報了會影響部分密碼系統的發現；聲明寫這些發現「do not present an immediate and widespread threat」。NSA 同時要求國家安全系統（NSS）的擁有者、營運者與供應商立刻加速轉換到後量子密碼：優先採用 CNSA 2.0、盤點公開金鑰密碼用在哪裡、做到 crypto agility、留意韌體簽章與硬體信任根。NSA 另發一份資安通告「Immediate Actions Push Toward PQC」，列出過渡做法：TLS 1.3 加上後量子設定、使用支援 PQC 的 CA、套用廠商更新、升級不了的系統先隔離。Amazon、Anthropic、Apple、Cloudflare、Google、Microsoft、OpenAI、Oracle 八家公司表態支持。Cloudflare 執行長 Matthew Prince 的說法是「Yes, we were briefed on something. Yes, it's a big deal,」，並說「There are things worse than that.」。聲明沒有說是哪些演算法受影響。報導引用 CIRG、Cloudflare 與英國 NCSC 的看法：Anthropic 的格密碼論文不影響已部署的 ML-KEM 與 ML-DSA。報導寫的時程：NSS 的新商用系統從 2027 年起必須支援抗量子演算法，舊系統在 2030 年前汰換；英國 NCSC 的優先部署期限是 2031-01-01。Cloudflare 表示它的人類流量有 73% 已用後量子加密。
- 影響：和 Quantum Safe Explorer、Guardium Cryptography Manager、Vault PKI 直接相關。這一則要分兩層讀。第一層，政府與業界的共同說法是「不是立即而廣泛的威脅」，而且沒有說哪個演算法有問題，所以不能對客戶說「某某演算法被破解了」。第二層，NSA 要求的動作（盤點公開金鑰用在哪裡、crypto agility、支援 PQC 的 CA、TLS 1.3 的後量子設定）正是 QSE 與 GCM 在做的事，而且這次把時程從「照計畫」改成「立刻加速」。台灣的金融業與公部門不受 NSA 的要求約束，但客戶的管理階層會問，現在可以回的是：盤點是所有後續動作的前提，不必等標準再變動才開始。
- 來源：https://thehackernews.com/2026/12/nsa-urges-immediate-post-quantum.html ；https://www.ithome.com.tw/news/180987 ；https://www.ithome.com.tw/news/180976 。NSA 的聲明頁與資安通告 PDF 都打不開（Access Denied／403），原文沒有讀，內容出自 The Hacker News 與 iThome 的報導。

### Perplexity 公開一起自主 AI agent 攻擊：13 分鐘內約 48,000 個請求，目的是拿 AWS 憑證去呼叫 Amazon Bedrock 上的模型，沒有成功

- 發生什麼事：The Hacker News 在 2026-12-03 報導，Perplexity 公開它在 2026 年 10 月底到 11 月初遇到的一起攻擊，2026-11-02 發現，攻擊沒有成功。攻擊端是用開源框架 CAIRN 驅動的 AI agent：13 分鐘內送出約 48,000 個請求，尖峰超過每秒 200 個；用了 40 個以上的拋棄式帳號與約 290 個代理伺服器；猜了 28,000 個 API 路徑，查了 3,681 次 S3；還試了 SSRF，包含 DNS rebinding，被「連線當下再驗證一次 IP」的檢查擋下。目的是拿到 AWS 憑證，再用它透過 Amazon Bedrock 呼叫前沿模型。Perplexity 說同一波攻擊裡另有兩家沒有具名的公司被打得更深：一家是已刪除的 git 歷史裡留著還有效的客戶 OAuth 憑證，一家是 demo 環境暴露了管理 API，被拿到 Kubernetes secrets 與 EC2 role 憑證；但呼叫 Bedrock 這一步都沒有達成。
- 影響：和 Vault、OpenShift、Rancher / RKE2 的客戶有關。這一則的價值在具體數字：AI agent 讓「把所有可能的路徑都試一遍」變得便宜，13 分鐘就試了 28,000 個路徑，防守方的偵測與封鎖要以分鐘計。另外兩家被打進去的原因都是老問題（git 歷史裡的憑證、demo 環境的管理介面），不是新手法。可以對客戶提三件事：刪掉的憑證只要曾經進過 git 就要當成已外洩並輪替；demo 與測試環境的管理 API 不能對外；雲端憑證要短效並限制可呼叫的服務，攻擊者要的就是「能呼叫模型的憑證」。
- 來源：https://thehackernews.com/2026/12/perplexity-uncovers-autonomous-ai.html ；https://www.ithome.com.tw/news/180999 。Perplexity 的原文 https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker 沒有打開。

### SOCRadar：攻擊者用開源 AI 滲透測試 agent 打 26 家支付與聯盟行銷業者，9 天偷走約 74 萬張信用卡資料，模型費用只有 230.03 美元

- 發生什麼事：來自 iThome 2026-12-03 的報導。資安業者 SOCRadar 揭露一起發生在 2026-11-17 到 11-25 的攻擊：攻擊者用開源的滲透測試 agent Strix，對 26 家支付與聯盟行銷業者做了 28 次掃描，前 24 個目標平均每個約 3 美元。被偷的不重複信用卡有 737,793 張，其中 184,965 張含 CVV；連同其他網站的資料，總筆數是 4,053,935 筆。SOCRadar 以中等信心判斷，資料外傳的階段用了 Cairn。模型是透過 OpenRouter 呼叫的 DeepSeek，API 費用合計 230.03 美元。
- 影響：和我們的產品線沒有直接關係，但和上一則是同一件事的另一面：上一則是防住了，這一則是沒防住。對金融業客戶，這一則的重點是成本：每個目標約 3 美元，代表「我們規模小、不會被盯上」的想法已經不成立，對外的網站與 API 都會被自動化地完整測一遍。有 AppScan 或 Black Duck 產品的客戶，可以把這一則當成「對外系統要定期做動態掃描」的實例；攻擊者用的工具和防守方的滲透測試工具是同一類。
- 來源：https://www.ithome.com.tw/news/180991 。SOCRadar 的原文沒有打開。

### 加拿大外交部的 NEXCOL 系統遭未經授權存取：約 125,000 份文件、4,600 個個人與組織受影響，政府表示近幾週疑似遭 AI 輔助的攻擊

- 發生什麼事：來自 iThome 2026-12-03 的報導。加拿大全球事務部（Global Affairs Canada）的 NEXCOL 系統在 2026-11-25 偵測到未經授權的存取，約 125,000 份文件、4,600 個個人與組織受影響。加拿大政府的資訊長辦公室表示，過去幾週疑似遭到 AI 輔助的攻擊，並表示為了修補，可能會讓部分公共服務暫時下線。
- 影響：和我們的產品線沒有直接關係。值得注意的是政府的處理方式：公開說可能為了修補而讓服務下線，等於把「修補速度」排在「服務不中斷」前面。2026-11-28 的晨報寫過瑞士 NCSC 類似的說法，這是第二個政府這樣表態。公部門客戶的維護窗口通常很難喬，這兩個例子可以拿來談緊急修補的流程：事先講好什麼等級的漏洞可以不等例行窗口。
- 來源：https://www.ithome.com.tw/news/180998 。加拿大政府的公告原文沒有打開。

### Google 發表 Gemini 4 Live 與 Gemini 4 Live Translate：語音回應的首次延遲 0.39 秒，即時翻譯支援 70 種以上語言

- 發生什麼事：來自 iThome 2026-12-03 的報導。Google 在 2026-12-02 發表語音模型 Gemini 4 Live 與 Gemini 4 Live Translate。Gemini 4 Live 的首次回應延遲是 0.39 秒，Google 說比前一代快 3 倍以上；在 Tau Voice v2 評測得 79.6%（前一代 65.1%），報導寫仍落後 Phonic 1.1 的 87.1% 與 GPT-Live-1 Astra 的 80.4%。Gemini 4 Live Translate 支援 70 種以上語言，初始延遲 1.83 秒。兩者以預覽版在 Google AI Studio 與 Gemini Live API 提供；報導引用 VentureBeat 的說法，價格約每分鐘 0.023 美元。
- 影響：和我們的產品線沒有直接關係。對客戶的意義在客服與語音應用：延遲降到半秒以內，語音 agent 的對話才不會有明顯停頓。目前是預覽版，評測數字是 Google 自己公布的，而且不是第一名；金融業客戶要用在客服，還要先過資料落地與錄音保存的法遵要求，這些報導沒有談。
- 來源：https://www.ithome.com.tw/news/180994 。Google 的公告原文沒有打開。
