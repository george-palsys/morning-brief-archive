# CVE 重大新聞｜2026-12-14

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 4 則，都沒有 CVE 編號，也都和我們代理的產品沒有直接的漏洞關係。四則依序是 Ledger 硬體錢包 Bitcoin app 的簽章亂數缺陷、Microsoft 公開的 Windows 後門 ShadowWraith、中國背景的 StormBamboo 釣魚攻擊（報導提到用了台灣政府的電子郵件帳號）、捷克內政部遭攻擊後關閉整個網路。週末沒有新的重大漏洞公告被選進來，這四則都是事件或手法的說明，都只讀了媒體報導。

直接影響我們產品、原廠已經發布產品公告的 CVE，寫在產品動態，這裡不重複。今天產品動態沒有新的公告，所以這裡沒有要列的。

CISA KEV 今天讀到的是 catalogVersion 2026.12.11，共 1826 筆，和上一次讀到的相同，沒有新增。

提醒兩筆到期日：CVE-2026-140097（Vite）的 KEV 到期日是今天 2026-12-14，2026-12-12 的晨報寫過；CVE-2026-0342（Palo Alto Networks PAN-OS）的到期日是 2026-12-24。

### Ledger 硬體錢包的 Bitcoin app 簽章用的亂數有偏差，簽夠多次後私鑰可以被算出來；Ledger 要受影響的使用者升級到 2.6.0 並把資產移走

- 發生什麼事：來自 The Hacker News Dec 12, 2026 的報導。Ledger 是加密貨幣硬體錢包廠商。問題出在它 SDK 裡產生亂數的 API：產生的數值有偏差，攻擊者收集到足夠多的簽章之後，可以反推出私鑰。這一則沒有 CVE 編號。
  - 條件：用 2.6.0 之前的 Ledger Bitcoin app、從 Taproot（bc1p 開頭）帳號送出過比特幣的使用者。另外有 7 個 app 也受影響：Kaspa、Qtum、Acre、Babylon Vault、Core、Hashi、Solar。
  - Ledger 說它找到大約 1 BTC 的移轉符合被利用的特徵。
  - Galaxy Research 的統計：25 筆提領，共 5.67 BTC；大約簽過 55 個輸入之後金鑰就會曝光。
  - Bitquery 的統計：Ledger 示警前 10 天有 22 個 Taproot 位址被清空，共 1.19 BTC；示警之後又有 422 個。
  - 時間：修正的程式碼在 10 月 19 日併入，2.6.0 版的日期是 11 月 12 日。
  - Ledger 說硬體的亂數產生器本身不是原因，recovery phrase（還原片語）沒有外洩。技術報告還沒有發表。
- 受影響版本：Ledger Bitcoin app 2.6.0 之前的版本（Taproot 帳號），以及 Kaspa、Qtum、Acre、Babylon Vault、Core、Hashi、Solar 七個 app。報導沒有列出這七個 app 各自的修正版本。
- 嚴重度：沒有 CVE 編號，也沒有 CVSS 分數。
- 是否已有修補：有。升級到 Bitcoin app 2.6.0，再把資產移到新的位址；Ledger 建議換新的 recovery phrase。只升級不移走資產不夠，因為舊位址的私鑰可能已經被算出來。
- 攻擊現況：已有資產被移走：Ledger 自己找到大約 1 BTC，Galaxy Research 與 Bitquery 各有統計，三個數字不一樣，都照來源寫。
- 影響：和我們代理的產品沒有關係。值得記下來的是原因的類型：私鑰沒有外流、硬體也沒有被破解，只是簽章用的亂數品質不夠，簽的次數一多金鑰就保不住。這和我們做 GCM、QSE 與 Vault 時向客戶說明的是同一件事：金鑰的安全不只看金鑰放在哪裡，也看簽章與亂數的實作。客戶問起硬體錢包或 HSM 的亂數時，可以用這個例子，但要說明 Ledger 的技術報告還沒有發表，細節目前只有報導。
- 來源：https://thehackernews.com/2026/12/ledger-urges-affected-users-to-move.html （Dec 12, 2026）。讀了報導全文；Ledger 的公告、Galaxy Research 與 Bitquery 的原始資料都沒有打開。

### Microsoft 公開 Windows 後門 ShadowWraith：操作者送來 C# 原始碼，在記憶體裡編譯後執行；歸給與俄羅斯 Secret Blizzard 有關的 Storm-2453

- 發生什麼事：來自 The Hacker News Dec 12, 2026 的報導，引用 Microsoft 的分析。這一則不是漏洞，沒有 CVE 編號，是一支惡意程式的行為說明。
  - ShadowWraith 是 64 位元的 .NET 後門。操作者送來的是 C# 原始碼，後門在記憶體裡編譯後執行，可以跑一次就丟，也可以留下來當模組。磁碟上不會留下那段程式。
  - 通訊：每一則訊息用新產生的 32 位元組 AES 金鑰加密，金鑰再用 RSA 包起來，附簽過章的雜湊，外面再加一層 XOR 混淆，用 POST 送出。
  - 歸屬：Microsoft 以中等信心認為 Storm-2453 是 Secret Blizzard（也叫 Turla）底下的一支。
  - 對象：主要在亞洲與中東，另外有烏克蘭。報導沒有寫最初怎麼進去的、什麼時候開始、有多少受害者。
  - 同一批還有兩支工具：FrostyStash（Google 叫它 STOCKSTAY，6 月 25 日公開過）與 FrostyMorph（K1MORPHER）。Microsoft 釋出了解混淆工具，需要 .NET 10 SDK。
  - Microsoft Defender 的偵測名稱：`Backdoor:Win64/ShadowWraith.A!dha` 與 `Backdoor:MSIL/ShadowWraith.B!dha`。建議裡有一項是限制對外的 RDP 連線。
- 受影響版本：不是特定產品的漏洞。被植入的是 Windows 主機。
- 嚴重度：不適用，沒有 CVE 編號與 CVSS 分數。
- 是否已有修補：沒有修補可裝，因為不是漏洞。能做的是偵測與獵捕：用 Microsoft 公布的偵測名稱與指標比對，並限制對外的 RDP 連線。
- 攻擊現況：已在實際攻擊中使用。受害數量、開始時間與最初的入侵方式，報導都沒有寫。
- 影響：和我們代理的產品沒有直接關係。對象寫的是亞洲與中東，沒有點名台灣。對客戶有用的是兩個檢查點：一是端點防護有沒有涵蓋「在記憶體裡編譯執行」這類不落地的行為，只靠掃檔案抓不到；二是伺服器對外的 RDP 有沒有管制。公部門客戶問起時，照報導寫的範圍回答，不要延伸成「台灣已受害」。
- 來源：https://thehackernews.com/2026/12/microsoft-details-shadowwraith-windows.html （Dec 12, 2026）。讀了報導全文；Microsoft 的分析原文與解混淆工具都沒有打開。

### 中國背景的 StormBamboo 用尼泊爾與西藏水災當誘餌寄釣魚信給 200 多個對象；Volexity 說 3 月到 9 月至少五波攻擊用了台灣政府的電子郵件帳號

- 發生什麼事：來自 The Hacker News Dec 13, 2026 的報導，引用資安公司 Volexity 的研究。StormBamboo 也叫 Evasive Panda、Daggerfly。這一則沒有 CVE 編號，是釣魚攻擊的手法說明。
  - 2026 年 8 月這一波：用尼泊爾與西藏水災當主題，寄給 200 多個對象。信是從尼泊爾 Bagmati 省政府一個被入侵的帳號寄出的，惡意檔案放在被入侵的印度政府網站上。
  - 感染過程：TAR.GZ 裡面包 ZIP，這樣解開後 Windows 的「來自網際網路」標記（Mark of the Web）會不見；接著是載入器 HEADACHE（也叫 Roxwrapper），最後裝上 Sliver。Sliver 是開源的遠端控制框架。
  - 和台灣有關的部分，報導的原文是 3 月 26 日到 9 月 2 日之間至少五波攻擊「using compromised Indian government infrastructure and Taiwanese government email accounts」，也就是用了被入侵的印度政府設施與台灣政府的電子郵件帳號。報導沒有寫是哪個機關、幾個帳號。
  - 其中一個誘餌是 Word 格式的履歷，當事人是臺北市立聯合醫院的一位台灣人，檔案裡有一個 1.74MB 的 OLE 物件。
  - 其他手法：2026 年 6 月架假的 Lantern VPN 網站；2026 年 7 月入侵一個藏文新聞網站，用到 VShell 與 NIMPLANT。
- 受影響版本：不是特定產品的漏洞。對象是收到釣魚信的人與機關。
- 嚴重度：不適用，沒有 CVE 編號與 CVSS 分數。
- 是否已有修補：沒有修補可裝，因為不是漏洞。能做的是郵件與端點兩邊的管制：壓縮檔裡再包壓縮檔的附件要攔或要警示。
- 攻擊現況：已在實際攻擊中使用，3 月到 9 月至少五波。台灣這一邊有沒有機關確認帳號被盜用，報導沒有寫，我也沒有查到台灣官方的說明。
- 影響：和我們代理的產品沒有直接關係，但和我們的公部門客戶有關：報導說攻擊者用了台灣政府的電子郵件帳號寄信，代表從 `.gov.tw` 寄來的信也可能是釣魚信，不能只看寄件網域就放行。可以提醒客戶兩件事：一是郵件閘道對「壓縮檔包壓縮檔」的處理，二是寄件帳號被盜用時，SPF、DKIM 都會通過，要靠內容與行為判斷。哪個機關的帳號被用、是否已處理，目前沒有官方資訊，回答客戶時要說明這一點。
- 來源：https://thehackernews.com/2026/12/china-linked-hackers-use-nepal-tibet.html （Dec 13, 2026）。讀了報導全文；Volexity 的研究原文沒有打開，台灣官方的說明沒有查到。

### 捷克內政部遭網路攻擊後關閉整個網路，12 月 11 日 Citizen Portal、eDoklady 等線上服務停擺；攻擊類型與攻擊者都還沒有確認

- 發生什麼事：來自 BleepingComputer December 11, 2026 的報導。這一則沒有 CVE 編號，是事件。
  - 捷克內政部說遭到「very serious and powerful」的攻擊，決定把整個網路關掉來控制範圍。
  - 受影響的服務：December 11, 2026（星期五）Citizen Portal、PVS、eDoklady 無法使用。eDoklady 是捷克的數位身分證件 app。
  - 內政部說各項登記系統（registries）不是直接的目標。攻擊的類型、攻擊者是誰，都還沒有確認。
  - 報導另外提到希臘：12 月 9 日在 15 分鐘內記錄到來自 1,300 台電腦的 20,000 次入侵嘗試，部長說模式像是 AI 工具，沒有資料外洩的證據。
- 受影響版本：捷克內政部的網路與上面的線上政府服務。
- 嚴重度：不適用，沒有 CVE 編號與 CVSS 分數。
- 是否已有修補：不適用。內政部的處置是先關閉整個網路，報導沒有寫恢復時間。
- 攻擊現況：攻擊已發生。類型（例如是不是勒索軟體）與攻擊者都沒有確認。
- 影響：和我們代理的產品沒有直接關係。對公部門客戶有參考價值的是處置方式：主管機關選擇整個網路關掉，代價是數位身分與入口網站一起停。客戶在寫營運持續計畫或事件應變 SOP 時，可以拿來對照「斷網的決定由誰下、哪些對外服務會一起停、怎麼對外說明」。原因還沒有公布，不要推測是哪一種攻擊。
- 來源：https://www.bleepingcomputer.com/news/security/czech-government-shuts-down-it-systems-to-contain-cyberattack/ （December 11, 2026）。讀了報導全文；捷克內政部的公告原文沒有打開。

