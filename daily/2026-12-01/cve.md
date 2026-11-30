# CVE 重大新聞｜2026-12-01

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

今天 5 則。第一則和我們的產品線相關：OpenShift 的 cluster-ingress-operator 權限過大，Red Hat 評 Important，OpenShift Container Platform 4 與 5 列為受影響，還沒有列出修正 errata。其餘四則是 Java 與訊息中介軟體常見的開源元件：Apache Struts、RabbitMQ、Erlang/OTP、Apache Camel。

- CVE-2026-98432（Linux kernel，Red Hat 評 Critical）：OpenShift Container Platform 5.0.3 已修補，見[產品動態](products.md)。

CISA KEV 今天沒有新增（catalogVersion 仍是 2026.11.27，共 1808 筆）。

### 【與我們的產品線相關】CVE-2026-136125：OpenShift 的 cluster-ingress-operator 有一個 ClusterRole 權限過大，拿到該 service account 的人可以升到等同 cluster-admin，Red Hat 評 Important

- 發生什麼事：GitHub Advisory Database 在 2026-11-30 收錄 CVE-2026-136125。Red Hat 的 CVE 資料寫：啟用 GatewayAPIWithoutOLM 功能時套用的 `openshift-ingress-operator-sail-library` ClusterRole，對 RBAC 資源給了 `escalate` 與 `bind`，並對整個叢集的 secrets、serviceaccounts、namespaces、clusterroles、clusterrolebindings 給了大範圍的增刪改權限。攻擊者如果先拿到 ingress-operator 的 service account token，就能建立等同 cluster-admin 的 ClusterRole 並綁給任意對象。Red Hat 的資料把公開日期寫成 2026-08-11。
- 受影響版本：Red Hat 列為受影響的是 Red Hat OpenShift Container Platform 4（openshift4/ose-cluster-ingress-rhel9-operator）與 Red Hat OpenShift Container Platform 5（openshift5/ose-cluster-ingress-rhel9-operator）；Red Hat OpenShift Container Platform 4 的 openshift4/ose-cluster-ingress-operator 列為不受影響。確切的小版本範圍，資料沒有寫。
- 嚴重度：Red Hat 評 Important，8.7（CVSS 3.1，Red Hat 的資料標示為 draft）。GitHub Advisory Database 列為 high、8.7，該筆標示為 GitHub 尚未審查（unreviewed）。
- 是否已有修補：Red Hat 的資料今天沒有列出任何修正 errata；說明寫修法是把 `escalate`、`bind` 換成明確列舉的最小權限。緩解做法一欄寫沒有符合 Red Hat 標準的緩解方式。
- 攻擊現況：Red Hat 寫這個漏洞本身不提供取得 token 的途徑，要先入侵 ingress-operator 的 service account（控制平面的特權身分，不對外曝露）才用得上。沒有讀到遭利用的報告，不在 CISA KEV。
- 影響：和我們的產品線相關的是 OpenShift。這是「已經進到叢集裡的人可以再往上升」的問題，不是從外面直接打得進來的漏洞。原廠還沒有發產品公告，所以寫在這裡；有啟用 GatewayAPIWithoutOLM 的叢集先記下來，等 Red Hat 出 errata 再排更新。可以用 `oc get clusterrole openshift-ingress-operator-sail-library` 看叢集上有沒有這個 ClusterRole。
- 來源：https://access.redhat.com/hydra/rest/securitydata/cve/CVE-2026-136125.json （Red Hat 的 CVE 資料 API）。GitHub Advisory Database 的 GHSA-4rh4-9v6w-vw29 只讀了已抓下來的清單資料，沒有另外打開網頁。

### CVE-2026-133636、CVE-2026-133637、CVE-2026-133638、CVE-2026-133639、CVE-2026-133640、CVE-2026-133641、CVE-2026-133642、CVE-2026-133643、CVE-2026-133644、CVE-2026-133649：Apache Struts 一次公告十個漏洞（S2-079 到 S2-088），最高是 important 的路徑解讀不一致，可繞過以 URL 樣式做的存取限制，修在 6.13.0 與 7.5.0

- 發生什麼事：Apache Struts 在 2026-11-30 於 oss-security 郵件論壇貼出十則公告。各則內容如下。CVE-2026-133642（S2-086，important）：Struts 決定要執行哪個 action 時，用的是收到的原始路徑，不是 servlet container 已解碼並正規化的路徑；兩者可能不同，所以在 Struts 前面用 security-constraint、URL 樣式的 filter 或反向代理規則做的存取限制可以被繞過，`struts.action.excludePattern` 排除的路徑也可能仍被 Struts 處理。CVE-2026-133637（S2-081，moderate）：使用 Bean Validation plugin 時，驗證訊息裡帶入的送出值可能被當成運算式執行，可能導致遠端程式碼執行；Struts 7 只有在關掉 OGNL allowlist（預設開啟）時受影響。CVE-2026-133638（S2-082，moderate）：使用 Execute and Wait Interceptor 時，Token Interceptor 與 Token Session Interceptor 可能接受應用程式沒有發過的 token，防 CSRF 的保護失效。CVE-2026-133640（S2-084，moderate）：CVE-2026-104712 在 6.12.0 與 7.4.0 的修補不完整，綁定到 java.math.BigDecimal 屬性的參數經 property tag 或表單欄位輸出時，回應可以比請求大很多個數量級，不需登入就能耗盡 CPU 與對外頻寬。CVE-2026-133641（S2-085，moderate）：同樣是 BigDecimal，經 number tag 或本地化訊息輸出時在伺服器上產生極大字串，耗盡 CPU 與記憶體。CVE-2026-133636（S2-080，low）：預設 interceptor stack 裡的 Fetch Metadata Interceptor 沒有照文件執行資源隔離政策，部分跨站請求被放行。CVE-2026-133639（S2-083，low）：使用 Javatemplates plugin 時，UI tag 的額外屬性沒有做 HTML escape，可造成 XSS。CVE-2026-133643（S2-087，low）：doubleselect tag 設了 doubleMultiple 時，預選值寫進產生的 script 沒有正確 escape，可造成 XSS。CVE-2026-133644（S2-088，low）：`@HttpPost` 這類 HTTP method 標註放在 action 的預設方法上、而 action mapping 沒有明寫方法名稱時，限制不會生效。CVE-2026-133649（S2-079，low）：只有 Struts 6.9.0，標註只寫在 action class 上、而設定指名要呼叫的方法時，限制不會生效。
- 受影響版本：CVE-2026-133642 與 CVE-2026-133638 是 Apache Struts 2.1.2 到 2.3.37、2.5.0 到 2.5.33、6.0.0 到 6.12.0、7.0.0 到 7.4.0。CVE-2026-133637 是 2.5.0 到 2.5.33、6.0.0 到 6.12.0、7.0.0 到 7.4.0。CVE-2026-133640 與 CVE-2026-133641 是 2.5.12 到 2.5.33、6.0.0 到 6.12.0、7.0.0 到 7.4.0。CVE-2026-133636 是 6.0.0 到 6.12.0、7.0.0 到 7.4.0。CVE-2026-133639 是 2.2.1 到 2.3.37、2.5.0 到 2.5.33、6.0.0 到 6.12.0、7.0.0 到 7.4.0。CVE-2026-133643 是 2.1.8 到 2.3.37、2.5.0 到 2.5.33、6.0.0 到 6.12.0、7.0.0 到 7.4.0。CVE-2026-133644 是 6.2.0 到 6.13.0、7.0.0 到 7.4.0。CVE-2026-133649 只有 6.9.0。
- 嚴重度：Apache 的評級是 important 一個（CVE-2026-133642）、moderate 四個（CVE-2026-133637、CVE-2026-133638、CVE-2026-133640、CVE-2026-133641）、low 五個（CVE-2026-133636、CVE-2026-133639、CVE-2026-133643、CVE-2026-133644、CVE-2026-133649）。公告沒有附 CVSS 分數。GitHub Advisory Database 對 CVE-2026-133637 列 8.8（high，該筆標示為尚未審查），這一筆只讀了已抓下來的清單資料。
- 是否已有修補：有。CVE-2026-133649 修在 6.10.0；CVE-2026-133644 只修在 7.5.0，6.x 沒有修，公告建議 6.x 把限制改寫在 action class 上；其餘八個都是升到 6.13.0 或 7.5.0。公告沒有給 2.3.x 與 2.5.x 的修正版本。
- 攻擊現況：十則公告都沒有寫遭利用；不在 CISA KEV。
- 影響：Struts 不是我們代理的產品，今天也沒有讀到 IBM 或 Red Hat 說 WebSphere 或 JBoss EAP 本身受影響，所以沒有標成與產品線相關。但金融與公部門客戶跑在 WebSphere Application Server、WebSphere Liberty、JBoss EAP 上的自家 Java 應用，不少還在用 Struts，其中 2.3.x、2.5.x 是這次公告沒有給修正版本的舊線。最要先看的是 CVE-2026-133642：存取控制如果寫在 web.xml 的 security-constraint，或寫在前端 IBM HTTP Server、JBCS httpd、3scale 的 URL 規則上，就符合被繞過的條件；在 Struts 內用 interceptor 做授權的不受這個繞過影響。用 Black Duck SCA 掃應用的相依元件，可以列出哪些系統帶了哪一版 Struts。
- 來源：https://seclists.org/oss-sec/2026/q4/933 ；https://seclists.org/oss-sec/2026/q4/928 ；https://seclists.org/oss-sec/2026/q4/929 ；https://seclists.org/oss-sec/2026/q4/931 ；https://seclists.org/oss-sec/2026/q4/932 ；https://seclists.org/oss-sec/2026/q4/927 ；https://seclists.org/oss-sec/2026/q4/930 ；https://seclists.org/oss-sec/2026/q4/934 ；https://seclists.org/oss-sec/2026/q4/935 ；https://seclists.org/oss-sec/2026/q4/936

### GHSA-cfvg-5q96-8mhm（尚無 CVE 編號）：RabbitMQ 管理介面的 OAuth2 登入代理不驗證呼叫者，連得到管理埠的人可以讓 broker 替他向身分提供者要 token

- 發生什麼事：RabbitMQ 專案公告 GHSA-cfvg-5q96-8mhm。The Hacker News 在 2026-11-30 報導，寫維護者是上週後段公開：management plugin 內有一個代理，把登入流程的 token 請求轉給身分提供者；受影響版本裡，這個代理會回應沒有驗證過的呼叫者，替缺少 client secret 的請求補上 broker 自己存的 client secret，而且把要求的 scope 原樣轉出去。匿名呼叫者因此可以讓 broker 當自己的 OAuth2 client，拿到身分提供者願意給的 scope 的已簽章 token。條件是 management 與 OAuth2 兩個 plugin 都啟用而且設了 client secret；能不能拿到完整管理員權限，要看身分提供者有沒有把管理員 scope 給 broker 的 client。機制的描述出自 The Hacker News 的轉述；版本與分數出自專案公告頁。
- 受影響版本：RabbitMQ 4.4.0（含）到 4.4.1 之前、4.3.3（含）到 4.3.8 之前、4.2.9（含）到 4.2.13 之前。
- 嚴重度：RabbitMQ 專案評 Critical，9.1（CVSS 4.0）。公告內文引用通報者建議的 9.8（CVSS 3.1）。兩個分數各自照抄。
- 是否已有修補：有，RabbitMQ 4.4.1、4.3.8、4.2.13。The Hacker News 寫 4.4.1 與 4.3.8 自 2026-11-16 起就可取得。暫時緩解（公告內文）：移除 `management.oauth_client_secret`，或在管理埠前面加一層驗證。
- 攻擊現況：The Hacker News 寫目前沒有攻擊的報告。公告頁的 CVE 欄位是 No known CVE。
- 影響：和我們的產品線沒有直接關係，RabbitMQ 不是我們代理的產品（我們的訊息中介軟體是 IBM MQ 與 Confluent Platform）。客戶環境裡有 RabbitMQ 的，只有管理介面接了 OAuth2 登入的才受影響；管理埠不要對不該連的網段開放。
- 來源：https://github.com/rabbitmq/rabbitmq-server/security/advisories/GHSA-cfvg-5q96-8mhm ；https://thehackernews.com/2026/11/critical-rabbitmq-oauth2-flaw-could.html

### CVE-2026-124286：Erlang/OTP 的 TLS 用戶端在 TLS 1.2 下不必收到伺服器憑證就完成交握，中間人可以冒充任何伺服器

- 發生什麼事：Erlang/OTP 專案在 2026-11-24 發布公告 GHSA-7mff-v332-665j，The Hacker News 在 2026-11-30 報導。設成完整驗證伺服器（verify_peer）的 Erlang/OTP TLS 用戶端，遇到惡意伺服器不送 Certificate 訊息、只送沒有簽章的 ServerKeyExchange 時，仍會完成 TLS 1.2 交握（例如 ECDHE_RSA）。位在中間人位置的攻擊者可以冒充任何 TLS 伺服器，讀取並竄改全部流量。公告寫預設的用戶端設定就受影響；TLS 1.3 的連線不受影響，不使用 ServerKeyExchange 的 cipher suite（RSA key transport、ECDH_RSA、ECDH_ECDSA）不受影響，伺服器端不受影響。
- 受影響版本：OTP 17.0 以上、ssl 應用程式 5.3.4 以上，到修補版本之前。
- 嚴重度：Erlang/OTP 專案評 Critical，9.1（公告頁顯示的是 CVSS 4.0 的指標）。
- 是否已有修補：有。OTP 29.0.3、28.5.0.9、27.3.4.14；對應的 ssl 是 11.7.3、11.6.0.8、11.2.12.10。暫時緩解：用戶端只用 TLS 1.3；公告另外給了只留靜態 RSA 金鑰交換的做法，但寫明不建議。
- 攻擊現況：公告與報導都沒有寫遭利用；不在 CISA KEV。
- 影響：和我們的產品線沒有直接關係。受影響的是用 Erlang 或 Elixir 寫、會主動對外發 TLS 連線的程式。RabbitMQ 跑在 Erlang/OTP 上，它連 LDAP、OAuth2 身分提供者或別的 broker 時是 TLS 用戶端；RabbitMQ 自己有沒有就這個漏洞發說明，今天沒有查。自架 RabbitMQ 的客戶可以用 `rabbitmq-diagnostics erlang_version` 看 OTP 版本。
- 來源：https://github.com/erlang/otp/security/advisories/GHSA-7mff-v332-665j ；https://thehackernews.com/2026/11/critical-erlangotp-tls-flaw-could-let.html

### CVE-2026-105966、CVE-2026-105968、CVE-2026-103873：Apache Camel 三個元件的授權與資訊洩漏漏洞，camel-undertow 的 WebSocket 端點不檢查驗證與角色，修在 4.18.6、4.22.2 與 4.23.0

- 發生什麼事：Apache Camel 在 2026-11-30 於 oss-security 郵件論壇貼出三則公告。CVE-2026-105966：camel-undertow 設定的 securityProvider 與 allowedRoles 沒有套用到 WebSocket 端點，用戶端不必通過 HTTP 端點那一套驗證與角色檢查就能開啟 WebSocket consumer。CVE-2026-105968：camel-netty-http 比對 security constraint 的角色時用的是子字串比對，不是完全相等，名稱裡剛好包含所需角色字串的其他角色也會通過。CVE-2026-103873：camel-spring-ws 沒有把 HeaderFilterStrategy 套到送出的 SOAP 回應，Camel 內部的 header（名稱以 Camel、camel 或 org.apache.camel. 開頭）會回傳給遠端用戶端。
- 受影響版本：三筆都是 Apache Camel 4.0.0 到 4.18.6 之前、4.19.0 到 4.22.2 之前；分別在 org.apache.camel:camel-undertow、org.apache.camel:camel-netty-http、org.apache.camel:camel-spring-ws。
- 嚴重度：公告附的分數：CVE-2026-105966 是 7.5（CVSS 3.1，high）；CVE-2026-105968 是 5.9（CVSS 3.1，medium）；CVE-2026-103873 是 5.3（CVSS 3.1，medium）。
- 是否已有修補：有，4.18.x LTS 升到 4.18.6，4.22.x LTS 升到 4.22.2，或升到 4.23.0。CVE-2026-103873 另有暫時做法：在產生回應之前用 removeHeaders EIP 把 Camel 內部的 header 拿掉。
- 攻擊現況：三則公告都沒有寫遭利用；不在 CISA KEV。
- 影響：和我們的產品線沒有直接關係，沒有標成與產品線相關。Camel 是系統整合常用的 Java 框架；Red Hat 的 Camel 產品有沒有受影響，今天沒有查。客戶自己用 Camel 寫整合路由、又用到 camel-undertow 的 WebSocket 而且靠 allowedRoles 做管制的，第一筆就成立，要升版。
- 來源：https://seclists.org/oss-sec/2026/q4/939 ；https://seclists.org/oss-sec/2026/q4/940 ；https://seclists.org/oss-sec/2026/q4/938
