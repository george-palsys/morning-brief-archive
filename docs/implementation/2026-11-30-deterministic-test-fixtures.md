# 2026-11-30：測試輸入固定化，解除零更新日的部署阻擋

- 基準：main `2a449602f17a4e31090d7847caaa4fca6ed14ab6`。
- 狀態：本機驗證完成；送 PR 到 main，不合併、不部署。
- 原因：首頁八則新聞測試把即時 products/ 複製到測試輸入，卻固定斷言四個狀態分組。11/30 更新為 0，合法資料只有三組，因此 npm test 阻擋 build。

## 變更與 fixture 來源

1. `site/fixtures/archive.json` 固定上述基準的 11/19 舊版單檔、11/19 與 11/21 分頁、這兩天的索引條目；來源 SHA 記在 JSON。只在測試暫存輸入重建，不覆寫正式歸檔。
2. `site/test.mjs` 的 legacy、imported、v4 與首頁測試改讀固定歸檔 fixture。產品狀態沿用既有 `site/fixtures/preview.json`，不讀即時 products/。四組順序 updated、unknown、nosource、unchanged 的原斷言完整保留。
3. 新增零更新回歸案例：從固定產品總表把 updated 改為 unchanged，同步測試 metadata；斷言仍有 26 列、三組及 unknown、nosource、unchanged 順序。
4. 掃描三個測試檔後，`weekly-guards.test.mjs` 沒有歸檔讀取；`d14.test.mjs` 的 CLI、索引保護及產品頁結構案例仍刻意 build 真實歸檔，作為整合檢查。它們不要求固定新聞數或四組狀態，因此保留。products.yaml 是產品清單設定，README.md 是共用說明；仍複製目前版本。
5. 沒有改 build、正式一致性檢查、daily/、products/、items.jsonl 或 state/。

## 實際量測與合併前必過清單

本機環境：Windows、Node v25.8.2、npm 11.11.1；CI 使用 repo 既定 Ubuntu 24.04 與 Node 24，不能把本機結果當成 CI 結果。

| 檢查 | 實際指令 | 結果／必過條件 |
|---|---|---|
| 安裝 | `npm.cmd ci --ignore-scripts` | exit 0；8 packages，0 vulnerabilities |
| 基準重現 | `npm.cmd test` | 基準 exit 1；74 tests、73 pass、1 fail；分組 actual 3、expected 4 |
| 最終測試 | `npm.cmd test` | exit 0；75 tests、75 pass、0 fail、0 skipped；15576 ms |
| 對比 | `npm.cmd run check:contrast` | exit 0；46 pairs、2 themes |
| 正式 build | `npm.cmd run build -- --base-path /morning-brief-archive/` | exit 0；117 HTML、26/26 products、13 daily editions、215 search items、1 warning |
| 差異格式 | `git diff --check` | exit 0；無輸出 |
| 歸檔不變 | `git diff --name-only -- daily products items.jsonl state` | exit 0；無輸出 |
| CI | PR 的 Static site workflow | 合併前必須實際 success；建立 PR 前尚未執行，不以本機結果代替 |

正式 build 的 warning：首頁新聞錨點缺失 `daily/2026-11-30/cve.html`，退回段落頁；本次不修改歸檔資料。

檢查完整測試來源的指令：`rg -n 'readFileSync|cpSync|build\(' site -g '*test.mjs'`。預期固定數量的單元案例讀 fixtures，d14 的真實 build 整合案例仍保留。

## 未驗證與回復

- 公開站實際部署、真機、瀏覽器視覺、螢幕閱讀器與列印：未驗證。
- CI 狀態由 PR 與交付回報提供實際 run 連結；本紀錄不預先宣稱綠燈。
- 未合併時關閉 PR 即可放棄；正式站未因本次工作變動。若日後合併需回復，由維護者經新 PR revert 本次 commit；驗證指令 `npm test`，預期回到原測試狀態（在零更新日會重現原失敗）。
