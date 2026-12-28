# 新知識｜2026-12-29

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 3 則：兩則攻擊手法與防禦（AI 閘道 LiteLLM 被鎖定、PyPI 套件 adalflow 被推上九個帶後門的版本），一則架構與實務（GitHub 重做內部 DNS）。

### AI 閘道變成攻擊目標：攻擊者從網站前端一路打進 Kubernetes，拿走 LiteLLM 的主金鑰，自己簽了一把額度 100 萬美元的金鑰

- 類別：新攻擊手法與防禦技術
- 這是什麼：The Hacker News 2026-12-28 的報導，整理 Broadcom 與 Lupovis 兩家的觀察。LiteLLM 是放在應用程式與各家 AI 模型之間的閘道（proxy），集中保管各家模型的 API 金鑰、分配額度。報導講的是攻擊者開始專門找這一層下手。
- 原理：
  - Broadcom 的誘捕系統：2026-10-10 到 10-16，同一個 IP 對一臺假的 AI 閘道送了 267 個請求，目標是 LiteLLM proxy 與 MCP 工具的端點。
  - 試的手法有三種：伺服器端請求偽造（SSRF）去讀 AWS 的中繼資料；透過 MCP 工具端點注入 Python 程式碼；在 Authorization 標頭裡做 SQL 注入，目標是存憑證、模型設定與組態的三張資料表。
  - 另外在 7 秒內用預設或猜的 bearer token 試 /key/list 與 /config，並且反覆要 .git/config。Broadcom 說這個攻擊者沒有成功。
  - Lupovis 記錄的第一個實例：一家土耳其公司的 Next.js 前端先被 React2Shell 漏洞打進去，攻擊者接著進到 Kubernetes，從應用程式的環境變數拿到 LiteLLM 的主金鑰（master key）。
  - 拿到主金鑰之後：攻擊者自己簽了一把虛擬金鑰，額度設成 100 萬美元；整個過程有 53 個階段的指令。還在 Infisical（機密管理工具）裡驗證了九把還有效的 AI 供應商金鑰。
  - 第二個實例：透過一個已經有修補的 SQL 注入漏洞，把加密過的憑證撈出來。
  - 規模：Shodan 在 2026-12-21 找到 7,795 臺網頁標題含「LiteLLM」、直接對網際網路開放的主機。
  - 報導引述的重點：兩個實例裡 LiteLLM 的靜態加密都沒有被破解；第一個實例裡這不重要，因為同樣的金鑰放在應用程式讀得到的機密管理工具與環境變數裡。
  - 報導提到的漏洞編號我沒有另外查證，這裡不寫。
- 用在哪裡：AI 閘道集中了所有模型的金鑰與額度，被拿走主金鑰就等於整個 AI 預算與資料出口都交出去。
  - 和今天的產品動態有關：IBM 今天那份 GCM 安全公告列的 Python 套件裡就有 LiteLLM（兩個 CVE，公告寫 6.5 與 7.7）。GCM 怎麼用 LiteLLM、報導的攻擊手法在 GCM 上成不成立，公告沒有寫，我不推測。
  - 客戶自己架 AI 閘道時要檢查的三件事：管理端點（/key、/config 這類）有沒有對外開放；主金鑰是不是放在應用程式的環境變數裡；閘道的資料庫帳號權限是不是只給到必要的資料表。
  - 「資料庫有加密」不等於安全。金鑰如果同時放在應用程式讀得到的地方，攻擊者不必解密。這和 Vault 的用法有關：機密放進 Vault 之後，應用程式拿到的權杖權限範圍與存活時間才是重點。
  - 第一個實例的入口是網站前端，不是 AI 閘道本身。Kubernetes 裡前端 Pod 讀不讀得到別的命名空間的 Secret，是可以用 NeuVector 或網路政策限制的；這一句是我的對應，報導沒有寫。
  - 只讀了 The Hacker News 的報導，Broadcom 與 Lupovis 的原文沒有打開。
- 來源：https://thehackernews.com/2026/12/react2shell-attacker-steals-litellm.html （2026-12-28）。讀了報導；Broadcom 與 Lupovis 的原文沒有打開。

### PyPI 套件 adalflow 兩小時內被推上九個帶後門的版本：一 import 就執行，解除安裝後還留著

- 類別：新攻擊手法與防禦技術
- 這是什麼：The Hacker News 2026-12-28 報導 StepSecurity 的分析。adalflow 是一個做 LLM 應用的 Python 函式庫。2026-12-24，有人在兩個小時內往 PyPI 推了九個惡意版本（1.1.5 到 1.1.13），這些版本不在專案的 GitHub 程式庫裡。
- 原理：
  - 乾淨的最後一版是 1.1.4。攻擊者怎麼拿到發布權限，報導說還不清楚。
  - PyPI 已經把 adalflow 隔離（quarantine）；另外兩個套件 adalflow-runtime 與 adalflow-common 也被隔離。
  - 觸發方式：只要執行 `import adalflow` 就會跑，不必呼叫任何函式。
  - 備援的取得方式：惡意程式會透過 PyPI 的 JSON API 讀專案說明欄位裡藏的內容。也就是說只要連得到 pypi.org 就夠了，不需要連到攻擊者自己的主機。
  - 偷的東西：名稱含 key、token、secret、aws_ 等字樣的環境變數與 CI 的變數；雲端、Git、SSH、映像倉庫的憑證；shell 歷史紀錄；.env、.pem、.jks 這類檔案；瀏覽器資料與加密貨幣錢包。
  - 怎麼留下來：在 site-packages 放一個 `zzzz_adlrt.pth` 檔。Python 啟動時會自動處理 .pth 檔，所以把 adalflow 解除安裝之後它還在。
  - 在 Linux 上以 root 執行時還會：裝一個叫 dbus-session-helper 的 systemd 服務、加一筆每兩分鐘跑一次的 cron、在 PAM 設定加一行 pam_exec。
  - 報導的建議：檢查 12月24日晚上 9:48 之後的安裝紀錄（報導沒有寫時區）、把版本固定在 1.1.4、輪換機器上所有的憑證。
- 用在哪裡：這一則有兩個以前比較少見的細節：用套件庫本身當備援通道，以及用 .pth 檔在解除安裝後存活。
  - 只擋對外連線到不明主機是不夠的：建置機通常允許連 pypi.org，這個惡意程式就走這條路。
  - 事件處理時「把套件移掉」不算清乾淨。要另外找 site-packages 裡的 .pth 檔、systemd 服務、cron 與 PAM 設定。
  - 和 CI/CD 的關係：用 Nexus Repository 這類內部倉庫代理 PyPI 的客戶，可以在倉庫這一層擋下被隔離或太新的版本；有沒有設定這種政策要看各家的環境。這是一般做法，報導沒有寫。
  - 版本固定（pin）加上雜湊檢查，可以避免建置時自動拿到剛發布的惡意版本。
  - 我們代理的產品有沒有用到 adalflow，今天沒有查，不能說有或沒有。
  - 只讀了 The Hacker News 的報導，StepSecurity 的原文沒有打開。
- 來源：https://thehackernews.com/2026/12/nine-backdoored-adalflow-releases-on.html （2026-12-28）。讀了報導；StepSecurity 的原文沒有打開。

### GitHub 重做內部 DNS：三種軟體換成一種，區域資料改用物件儲存同步，上線前用正式流量的副本驗證

- 類別：架構與實務
- 這是什麼：GitHub 部落格 2026-12-28 的文章〈Re-architecting GitHub's DNS: Building a simpler, more resilient stack〉。講 GitHub 把內部的 DNS 架構從三種軟體的組合換成全部用 PowerDNS，新架構叫 Excelsior。
- 原理：
  - 舊架構有三層：Unbound 當遞迴解析器，NSD 當中間的權威伺服器，PowerDNS 當隱藏的主要伺服器（hidden primary）。
  - 新架構全部用 PowerDNS 的元件：Recursor（遞迴）、Authoritative（權威）、dnsdist（負載分配），每一個部署單位放在同一臺機器上。
  - 上線前的驗證：用 dnstap 把正式環境的查詢複製一份送到新架構（shadowing），比對兩邊的回應，確認一致才切換。
  - 區域資料的同步不用傳統的區域傳送（AXFR／IXFR）。改用 Lightning Stream：權威伺服器的資料存在 LMDB，Lightning Stream 透過物件儲存把變更同步到各處。
  - GitHub 為了這件事替 Simpleblob 這個函式庫貢獻了 Azure Blob 的後端。
  - 物件儲存不在查詢的路徑上：Blob Storage 斷線時，各臺伺服器仍然用本機的資料回應，只是暫時收不到新的變更。
  - 另外寫了一個 Zone Updater：定期向 Authoritative 的 REST API 問有哪些區域，再改寫 Recursor 的 forward-zones 設定。
- 用在哪裡：重點是換架構的方法：先用正式流量的副本比對，再切換；以及把「同步資料」和「回應查詢」拆開，讓同步的那一段壞掉不影響服務。
  - 「複製正式流量去打新系統、比對結果」這個做法可以用在任何要換掉的基礎服務，不只 DNS。客戶換負載平衡器或 API 閘道時也適用。
  - 「同步通道不在服務路徑上」是設計高可用時可以問的問題：中央的儲存或控制面斷線時，各節點還能不能用手上的資料繼續服務。
  - 和我們的產品沒有直接關係：PowerDNS 不在產品線裡。OpenShift 與 RKE2 叢集內的 DNS 是 CoreDNS，是另一回事。
  - 讀了 GitHub 的文章；PowerDNS 與 Lightning Stream 的文件沒有打開。
- 來源：https://github.blog/re-architecting-githubs-dns-building-a-simpler-more-resilient-stack （2026-12-28）。讀了文章；PowerDNS 與 Lightning Stream 的文件沒有打開。
