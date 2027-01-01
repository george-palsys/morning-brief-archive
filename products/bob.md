# Bob

[← 26 項產品現況](README.md)

- 全名：IBM Bob
- 原廠：IBM
- 最後檢查：2027-01-02
- 當天狀態：無更新

## 各來源目前看到的最新一筆

| 來源 | 類別 | 工具 | 最新一筆 | 日期 | 檢查結果 |
|---|---|---|---|---|---|
| [IBM Bob IDE Changelog](https://bob.ibm.com/docs/ide/changelog) | 新版本 | — | 2.4.0 | 2026-12 | 讀得到 |
| [Bob Shell Changelog](https://bob.ibm.com/docs/shell/changelog) | 新版本 | — | 2.2.0 | 2026-12 | 讀得到 |
| [IBM Bob Blog（每月 release 文章）](https://bob.ibm.com/blog/) | 新版本 | — | How the Bob model router works | 2026-11-04 | 讀得到 |
| [IBM Bob Blog RSS](https://bob.ibm.com/blog/rss.xml) | 新版本 | — | How the Bob model router works | 2026-11-04 | 讀得到 |
| [IBM Security Bulletins 入口，以產品名 IBM Bob 查詢](https://www.ibm.com/support/pages/bulletin/) | 安全公告 | — | node/7303276 | 2026-12-31 | 讀得到 |

## 最近動態

新的在上面，每天往上累加，舊的不刪。

### 2027-01-01

- 安全公告：IBM node/7303276（2026-12-31），「Multiple Vulnerabilities in IBM Bob」，Bob 本體帶到的元件共 139 個 CVE 編號，IBM Bob 1.0.2 到 2.3.0 受影響，修正是 IBM Bob V 2.4 與 Bob Shell 2.2.0。沒有暫時措施。今天逐一查證的兩個是 CVE-2026-140097（Vite，公告寫 9.8）與 CVE-2026-111497（Brotli，公告寫 9.8，EPSS 0.99999）。 → [當天產品動態](../daily/2027-01-01/products.md)
- 無法確認（個別項目，產品狀態不受影響）：其餘 137 個 CVE 沒有逐一查證；CVE 的數量是用程式從公告文字數的；沒有實際更新過。

### 2026-12-31

- 安全公告：IBM node/7303142（2026-12-30），IBM Bob Premium Package for DevSecOps 帶到的 npm 套件 node-tar（26 個）、minimatch（3 個）、glob（1 個）共 30 個 CVE，1.0.0、1.0.1、1.0.2 受影響，修正是 1.0.3，沒有暫時措施。公告上分數最高的是 minimatch 的 CVE-2026-140008（8.7）。 → [當天產品動態](../daily/2026-12-31/products.md)
- 無法確認（個別項目，產品狀態不受影響）：其餘 29 個 CVE 沒有逐一查證；這個套件和 Bob 本體的版本怎麼對應，公告沒有寫，套件的文件頁今天沒有打開；公告沒有寫這些套件在產品裡能不能被利用；公告頁面的 Change History 年份寫 2027，應是筆誤。

### 2026-12-23

- 新版本：IDE 2.4.0（December 2026）：Bob Desktop 工作區、任務在 Desktop／IDE／Shell 之間同步、「Open Bob Desktop first」預設開啟、Changes 面板可以 stage／commit／push。Shell 2.2.0（December 2026）：`--sandbox` 限制檔案系統與網路、`/review`、`/rollback`、`/undo`、共用機密改放作業系統的憑證保管庫。 → [當天產品動態](../daily/2026-12-23/products.md)
- 無法確認（個別項目，產品狀態不受影響）：兩個頁面都只寫到月份，沒有發布的日；沒有安裝，沙箱沒有實測。

### 2026-12-05

- 新版本：Bob Shell 2.1.0（changelog 寫 November 2026，沒有寫日）。新增 `/login` 與 `/logout`（可走瀏覽器，或 `/login <api-key>`）；SessionStart hook 在第一個 prompt 之前執行（啟動、接續、`/clear` 之後），新增 SessionEnd hook；`bob` 或 `bob chat` 後面可以直接接第一個 prompt；終端機畫面顯示經過的時間與費用，追問改用表單；`bob run` 新增 `--command-security`，逐一檢查 shell 指令（含 subagent），被標記或檢查做不完都會擋，沒有加旗標時略過檢查；`--workspace` 可給本機路徑或 URI，`--config-dir` 指定放 skills 與 modes 的本機目錄。Bob IDE 仍是 2.3.0。來源：https://bob.ibm.com/docs/shell/changelog → [當天產品動態](../daily/2026-12-05/products.md)
- 無法確認（個別項目，產品狀態不受影響）：2.1.0 是哪一天發布的，changelog 只寫到月份；Bob Blog 沒有對應這一版的文章。
