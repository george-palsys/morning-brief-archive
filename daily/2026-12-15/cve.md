# CVE 重大新聞｜2026-12-15

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 5 則，都和我們代理的產品沒有直接的漏洞關係。第一則是 NemesIIS（CVE-2026-142748）的後續：美國政府網站被自動化攻擊大量入侵，並已用於勒索軟體攻擊。第二則是 Microsoft 365 寄件驗證被繞過。第三、四則是兩件軟體發行管道被動手腳的事：zotero-mcp-server 與 Mailbird Next。第五則是 Akira 勒索軟體集團的基礎設施被查扣。後四則沒有 CVE 編號，五則都只讀了媒體報導。

直接影響我們產品、原廠已經發布產品公告的 CVE，寫在產品動態，這裡不重複。今天有兩批：OpenShift 七份安全公告裡的 CVE（含 RHSB-2026-022 的 CVE-2026-133354），見 [產品動態](products.md) 第一則；Tekton 修補版修的四個 libcurl CVE，見 [產品動態](products.md) 第二則。

CISA KEV 今天讀到的是 catalogVersion 2026.12.11，共 1826 筆，和上一次讀到的相同，沒有新增。

提醒兩筆到期日：CVE-2026-140097（Vite）的 KEV 到期日是昨天 2026-12-14；CVE-2026-0342（Palo Alto Networks PAN-OS）的到期日是 2026-12-24。

### CVE-2026-142748 NemesIIS（後續）：Infrawatch 指約 80 個美國政府網站被植入 webshell，13 小時內完成；CISA 在 12 月 12 日把它標成已用於勒索軟體攻擊

- 發生什麼事：這是 2026-12-13 晨報那一則的後續，來自 SecurityWeek 2026-12-14 的報導。NemesIIS 是 Microsoft .NET Framework 的程式碼注入漏洞，可以遠端執行程式，Microsoft 在 12 月 8 日修補，修補後幾小時就開始被利用。
  - Infrawatch 的說法：一個說中文的攻擊者很可能用了 Artex 這個 AI 滲透測試框架，把攻擊自動化。約 80 個對外網站被植入 webshell，分屬 65 個美國政府單位：七個聯邦機關、三個法院、10 個州政府機關、45 個地方政府。
  - 時間：12 月 9 日到 10 日之間，不到 13 小時，在 81 台伺服器上建立 webshell 後門，其中 31 台取得系統層級的完整控制。Infrawatch 統計這段時間至少執行了 928 個個別任務。
  - 手法：以公開的概念驗證程式為基礎，用了 23 種變形來繞過防火牆與負載平衡器。webshell 會收集主機資訊，也能取出用來加密使用者 session 的金鑰。
  - Hudson Rock 另外發現一台外露的伺服器，裡面有針對 91 個主機名稱的攻擊紀錄，其中 90 個是 .gov 結尾；另一個不相關的行動有 527 台主機、273 個組織受害的跡象。
  - 規模：Censys 在 12 月 11 日看到 554,431 個 ASP.NET 服務還跑在沒修補的版本上；Huntress 到 12 月 12 日觀察到至少 3,395 台伺服器、3,066 個組織受害。
  - 勒索軟體：CISA 在 12 月 12 日把這個漏洞標成已用於勒索軟體攻擊。Huntress 與 Palo Alto Networks 看到它被用在 Sorry 勒索軟體的攻擊裡；Sophos 說 Weaxor 勒索軟體集團看來也把它加進工具裡。
  - Astelia 的例子：某企業 30,000 台跑著受影響軟體的機器裡，760 台符合被利用的條件，只有兩台能從網際網路連到。它的建議是先處理連得到的那幾台，在邊界擋住攻擊，修補並重新啟動，然後檢查有沒有已經被入侵，因為修補不會把已經進來的攻擊者趕出去。
- 受影響版本：Microsoft .NET Framework；能從外部打到的是對外的 IIS 加 ASP.NET 伺服器。受影響的版本這篇報導沒有列。
- 嚴重度：SecurityWeek 寫 CVSS 9.8，沒有寫版本。
- 是否已有修補：有。Microsoft 在 12 月 8 日修補。
- 攻擊現況：已被大量利用，並已用於勒索軟體攻擊。
- 影響：和我們代理的產品沒有直接的漏洞關係。客戶環境裡有對外的 IIS 加 ASP.NET 伺服器的，這一則可以用來說明優先順序：先找出對外連得到的那幾台，當天修補並重新啟動，再檢查有沒有 webshell 與金鑰外洩；被偷走金鑰的伺服器只修補是不夠的，這一點 2026-12-13 的晨報寫過。政府單位在 13 小時內被自動化攻擊打下，也是和公部門客戶談修補時效時可以引用的例子。數字都是各家資安公司自己的統計。
- 來源：https://www.securityweek.com/us-government-servers-hacked-via-nemesiis-flaw-in-ai-driven-attacks/ （2026-12-14）。讀了報導全文；Infrawatch、Hudson Rock、Sophos 的原文與 Microsoft 的公告沒有打開。

### Microsoft 365 的寄件驗證被繞過（SoftSeal）：攻擊者用自己的租戶寄出冒用 100 多個品牌的信，SPF、DMARC、ARC 全部通過；Microsoft 已在 12 月 6 日修正

- 發生什麼事：來自 The Hacker News Dec 14, 2026 的報導，內容是資安公司 Guardio 的研究。這個手法沒有 CVE 編號，Guardio 把它叫做 SoftSeal。
  - 被冒用的品牌超過 100 個，報導點名的有 GitHub、Cisco、Accenture、Hilton、American Airlines、UBS。行動從 2026 年 10 月開始，估計寄出了數千萬封通過完整驗證的信。
  - 重點是被冒用的品牌自己的郵件驗證都設對了，信還是通過 SPF、DMARC 與 ARC 檢查。
  - 手法是四個步驟：攻擊者開一個免費的 Microsoft 365 帳號，用 inbound connector 把自己的郵件伺服器接進來；在信裡加一個偽造的標頭，裡面放從該品牌 SPF 紀錄抄來的 IP，讓 Exchange Online Protection 的 Enhanced Filtering 判成「spf=pass」；Microsoft 替這個假的判定簽章，再從共用的對外郵件伺服器寄出；收件端（例如 Gmail）因為信來自 Microsoft 的基礎設施，就放進收件匣。
  - 被利用的功能是給混合部署用的 on-premises inbound connector：從那台伺服器進來的信會被當成組織內部的信。攻擊者租一台 VPS 來當這台伺服器。
  - 時間：Guardio 在 November 9, 2026 通報，Microsoft 在 December 6, 2026 替 Microsoft Defender for Office 365 發布計畫外的修正，讓符合這個樣式的信驗證失敗，並處理了被用來攻擊的租戶。Microsoft 說沒有證據顯示客戶的租戶、信箱或資料被未經授權存取。
  - Guardio 另外說，Microsoft 文件裡寫的那項限制，他們在免費試用租戶上重現時沒有碰到。
- 受影響版本：收信的一方：任何信任 Microsoft 365 對外寄信基礎設施的郵件系統。被冒用的一方不需要有任何設定錯誤。
- 嚴重度：沒有 CVE 編號，也沒有 CVSS 分數。
- 是否已有修補：有。Microsoft 在 December 6, 2026 在服務端修正，使用者不用自己安裝。
- 攻擊現況：已被實際利用，行動從 2026 年 10 月開始。
- 影響：和我們代理的產品沒有直接關係。對客戶的提醒是：信通過 SPF、DMARC 不代表寄件者是真的，10 月到 12 月初之間收到、看起來來自大品牌的信，如果當時有人點了連結或輸入帳密，值得回頭查。金融業客戶自己的網域有沒有在這段期間被冒用，報導沒有列出完整名單，無法確認。
- 來源：https://thehackernews.com/2026/12/microsoft-365-flaw-let-attackers-spoof.html （Dec 14, 2026）。讀了報導全文；Guardio 的報告與 Microsoft 的說明文件沒有打開。

### zotero-mcp-server 的官方發行被劫持：0.18.1 版夾帶惡意下載器，啟動 MCP server 時才會觸發，目標是 Windows 與 macOS

- 發生什麼事：來自 The Hacker News Dec 14, 2026 的報導，引用 StepSecurity、Socket 與 SafeDep 的分析。zotero-mcp-server 是一個 Python 套件，讓 AI 助理能直接操作文獻管理軟體 Zotero；它是一個 MCP（Model Context Protocol）server，也就是讓 AI 助理接外部工具的那一層。這件事沒有 CVE 編號。
  - 規模：這個套件在 PyPI 每週下載超過 10,000 次，GitHub 上有超過 6,400 顆星。
  - 經過：December 10, 2026，攻擊者用維護者被偷的憑證，透過專案自己正常的 GitHub 發行流程推出 0.18.1 版，裡面藏了惡意下載器。這一版已被 PyPI 隔離，最新的安全版本是 0.18.0。
  - 發行流程還試著把 0.18.2 發到 PyPI，被 PyPI 拒絕，所以 0.18.2 不在 PyPI 上。
  - 觸發方式：安裝套件不會自動執行。要等 MCP 用戶端執行正常的子指令（例如「zotero-mcp serve」或「zotero-mcp version」）才會下載並執行惡意程式；專案自己跑測試時會跳過，所以多數自動化沙箱看不到。
  - macOS：安裝一個會從攻擊者網域抓 AppleScript 來執行的程式，並移除檔案的隔離屬性來避開 Gatekeeper。
  - Windows：關掉 AMSI、ETW 與 WLDP，檢查是不是在沙箱裡，再執行惡意程式；功能包括收集機器資訊、替換剪貼簿內容、收集瀏覽器檔案、螢幕截圖。
  - 容器映像檔：專案在 GitHub Container Registry 上的 latest、main、0.18、0.18.1 四個標籤也被放進同一個下載器。映像檔跑的是 Linux，下載器只有 macOS 與 Windows 的分支，所以在容器裡不會執行，但映像檔裡仍然帶著惡意程式。
  - 還不知道的：攻擊者怎麼拿到維護者的權限、最後的惡意程式實際做什麼。
- 受影響版本：zotero-mcp-server 0.18.1（PyPI），以及 GitHub Container Registry 上的 latest、main、0.18、0.18.1 四個標籤。
- 嚴重度：沒有 CVE 編號，也沒有 CVSS 分數。
- 是否已有修補：惡意版本已被 PyPI 隔離；安全的版本是 0.18.0。
- 攻擊現況：惡意版本已經實際發布；有多少人中，報導沒有寫。
- 影響：和我們代理的產品沒有直接關係，但和 Black Duck SCA 處理的問題是同一類：合法的套件、合法的發行流程，推出來的版本卻有問題。客戶開始讓開發人員自己裝 MCP server 來接 AI 助理時，這是一個具體的例子：MCP server 也是第三方套件，要鎖版本、要進白名單。有裝過這個套件的人，報導建議退回安全版本、封鎖已知的網路指標，並從乾淨的機器更換那台電腦碰得到的所有密鑰。
- 來源：https://thehackernews.com/2026/12/official-zotero-mcp-server-release.html （Dec 14, 2026）。讀了報導全文；StepSecurity、Socket、SafeDep 的原文沒有打開。

### Mailbird Next 的官方 Windows 安裝檔與程式內更新被植入惡意程式：4.38.2 版的部分套件被動過手腳，更新到 4.39.1 才知道有沒有中

- 發生什麼事：來自 The Hacker News Dec 14, 2026 的報導，內容出自 Mailbird 自己的安全通知。Mailbird Next 是電子郵件用戶端 Mailbird 重寫後的版本。這件事沒有 CVE 編號。
  - 被動手腳的是 4.38.2 版的 64 位元 Windows 套件，包括官方安裝檔與程式內更新。4.38.2 是 11 月 19 日發布的。
  - 正常的與被動過的套件版本號一樣，都是 4.38.2，所以光看版本號無法判斷有沒有中。
  - 判斷方式是更新到 4.39.1 或之後的版本：更新會偵測這個惡意程式，在程式裡顯示安全警示並把它移除；更新後沒有警示，代表沒有找到這個惡意程式。
  - 惡意程式讓攻擊者有辦法進入受影響的電腦。公司說它是廣泛存取型的惡意程式，不是專門針對 Mailbird 的郵件與資料，也無法確認有沒有人實際用過這個存取。
  - 範圍：公司說受影響的使用者數量有限，Mac 與行動版沒有受影響，可能受影響的人都已通知，但沒有給數字。
  - 沒有說的：什麼時候開始被動手腳、什麼時候發現、是怎麼被放進下載與更新裡的。
- 受影響版本：Mailbird Next 4.38.2 的 64 位元 Windows 套件（部分）。
- 嚴重度：沒有 CVE 編號，也沒有 CVSS 分數。
- 是否已有修補：有。更新到 4.39.1 或之後的版本，會偵測並移除。
- 攻擊現況：惡意套件已經透過官方管道發出；有沒有人實際利用，公司說無法確認。
- 影響：和我們代理的產品沒有直接關係。這和上一則是同一類問題，差別在這次是商用軟體的官方更新管道。客戶如果有人用 Mailbird Next，請他們更新到 4.39.1 之後看有沒有警示。可以順便提醒：連官方的自動更新都可能被動手腳，端點上的偵測不能只靠「軟體是從官方來的」這個判斷。
- 來源：https://thehackernews.com/2026/12/malware-found-in-official-mailbird.html （Dec 14, 2026）。讀了報導的前半段；Mailbird 的安全通知原文沒有打開。

### Akira 勒索軟體集團的基礎設施被跨國執法行動查扣：300 多台伺服器與網域、300 萬歐元，一人在羅馬尼亞被捕

- 發生什麼事：來自 The Hacker News Dec 14, 2026 的報導，引用 Europol 與 Eurojust 的公告。行動代號是 Dystopia，在 December 9, 2026 執行。這一則是事件，沒有 CVE 編號。
  - 查扣：超過 300 台伺服器與網域，以及價值 300 萬歐元的加密貨幣與法定貨幣；另外取得日誌、加密貨幣錢包與通訊紀錄當證據。
  - 逮捕：一名 25 歲的烏克蘭公民在羅馬尼亞被捕，涉嫌替這個集團與其他犯罪集團經營防彈主機（bulletproof hosting）。逮捕令由瑞士發出，布加勒斯特上訴法院在 December 10, 2026 裁定暫時羈押。
  - 參與的國家：芬蘭、法國、德國、義大利、日本、荷蘭、波蘭、羅馬尼亞、瑞典、瑞士、英國、美國；民間的協力單位是 Bitdefender、Intel 471、Group-IB、Qintel。
  - 規模：Akira 從 2023 年 3 月出現以來，有 12,000 家企業受害，估計在全球勒索了 3.55 億歐元。
  - 組織方式：Europol 說 Akira 和一般出租勒索軟體的模式不同，成員是招募、審核後分派角色，收入集中起來支付基礎設施、招募與分紅。
  - 入侵方式：Eurojust 說這個集團用偷來的登入帳密，或利用網路裡的漏洞進入，再竊取並加密檔案。
- 受影響版本：不適用，這是執法行動。
- 嚴重度：不適用。
- 是否已有修補：不適用。
- 攻擊現況：Akira 是實際在活動的勒索軟體集團；這次是基礎設施被查扣，集團的核心成員有沒有被捕，報導沒有寫。
- 影響：和我們代理的產品沒有直接關係。對客戶的意義是：基礎設施被查扣通常只會讓這類集團停一陣子，不代表威脅消失，其他集團也還在。Akira 的入侵方式是偷來的帳密與沒修補的漏洞，對應的仍然是多因素驗證與修補時效這兩件基本的事。
- 來源：https://thehackernews.com/2026/12/police-seize-over-300-servers-and.html （Dec 14, 2026）。讀了報導的前半段；Europol 與 Eurojust 的公告原文沒有打開。

