# 晨報 v5 實作紀錄

2026-12-21，基底 main `5516d007bc6f7c51cf7771e4f3f9276aa2368de0`。

## 變更

- 建置接受 spec_version 3、4、5；v5 採獨立 overview renderer，沿用 v4 摘要與 display 一致性檢查。
- v5 新增 product_watch、security、deep_dive、coverage、weekend_digest；深入主題頁與段落導覽。
- 四條 v5 建置檢查；額外驗證產品狀態、日期、主題線。
- CVE 依 KEV、EPSS 百分位排序，頭條使用同筆 security；查不到的資料輸出來源與狀態。
- 產品總表解析新舊欄數，新欄只在來源有提供時輸出；未修改正式產品資料。
- v5 專用晨光、資訊卡、深色、關鍵詞、捲動效果、段落選單、動態控制；保留 CSP。
- 週一與平日 fixture；五種 security 樣本；舊版測試及新增拒絕條件、排序、HTML escaping 測試。

## 驗證與實際結果

執行 `npm ci`：added 8 packages；found 0 vulnerabilities。

執行 `npm test`：

```text
ℹ tests 82
ℹ pass 82
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
```

執行 `npm run check:contrast`：

```text
CONTRAST OK: 78 pairs × 2 themes
```

執行 `node site/build.mjs --output <新的空輸出目錄>`：

```text
BUILD OK: 264 HTML pages; 26/26 product pages; 34 daily editions; 615 search items; 0 warnings; mode=production
```

對基底與修改後輸出的每個 HTML 做 bytes 比較：264 份、差異 0。新增色彩 token 未覆寫原有 token；v5 CSS/JS 僅供 v5 頁面載入。整個輸出目錄並非逐 byte 相同，design-tokens.css 新增了未被舊版使用的 token。

新增 v5.js：2683 bytes（2.62 KiB），gzip 1116 bytes（1.09 KiB），低於 15 KB。

Headless Chrome，fixture 頁面，viewport 高 900：320 淺色、360 淺色、1280 淺色、360 深色、320 的 200% 根字級全部 scrollWidth = clientWidth。減少動態與無 JS：晨光 animationName = none，內容仍存在。7 張全頁截圖及 Tab 前十項的實際順序另存交付資料夾。沒有瀏覽器 pageerror。

200% 測試使用本機獨立 CSS 檔，沒有放寬產出 CSP；這是文字大小模擬，未驗證瀏覽器使用者介面的 200% 縮放。

NVD：執行 `curl.exe -I -L --max-time 30 https://nvd.nist.gov/vuln/detail/CVE-2024-3094`，本環境 HTTP 403 Forbidden；因此只證明該次請求被阻擋，不能宣稱網址可讀。官方文件頁同次讀取無可讀內容。未更動為猜測的替代網址。

## 尚未完成的外部驗收與限制

- 未經獨立驗證、安全審查、Iris 設計複審、owner 放行；未公開部署預覽、未合併。
- 尚未逐項量測 Iris 第一屏門檻；導覽縮細、細節版面與全規格一致性仍需設計複審。
- Tab 順序有記錄；手機選單焦點圈限、Esc、可見性暫停已實作但未做完整互動驗收。
- 真機、Safari、Firefox、螢幕閱讀器、OS 深色與手動深色兩種路徑的逐項比較未驗證。
- 週末 KEV 清單保留摘要 Markdown 的週末段落；沒有在網站建置階段連網重查 KEV。
- fixture 為測試資料，CVE 編號、分數與日期組合不代表真實公告，不能當成正式晨報。
- 沒有修改 SPEC.md、daily/、products/、items.jsonl、state/；未修改 PR #47。

## 回復

此 PR 不含資料遷移。未合併時關閉草稿 PR 即可；合併後如需回復，另開 revert PR，重跑 `npm test` 與 `npm run check:contrast`，預期全部通過後交由 owner 決定部署。不要強制覆寫 main。
