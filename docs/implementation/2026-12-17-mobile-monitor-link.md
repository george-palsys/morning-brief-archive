# 手機首頁產品監測連結還原

基準 main：1435a32b7a31bdecb6ce9d888375f7d67605c2ca。
移除 commit：2caa26c9509fb0cc8ec64ee0e60dc78c704e2ec1；git show 原樣差異見交付 removal-diff.txt。既有合併紀錄指出連結從未進 main，因此這裡「移除」指分支歷史。

## 還原
site/round3.mjs 的 visualNews section-head 還原 rows.length 條件的原始 a.mb-jump，href=#product-watch、文字「產品監測 ↓」。既有唯一 stack panel id 保留；不改面板順序。
site/assets/visuals/visual.css 已保留原規則：預設 display:none，max-width:1023px 顯示 inline-flex、44px 最小高度。無需修改 CSS。
site/test.mjs 將禁止連結改為檢查原始連結；既有唯一錨點測試保留。
未新增 inline script、style 屬性、CDN 或套件；CVE 樣式不變。檔案 UTF-8 寫入，測試通過連結中文精確比對。

## 驗證
從父資料夾執行：
npm.cmd --prefix local-restore test
預期並實際：exit 0，75 pass、0 fail。原樣輸出 delivery/npm-test.txt。
npm.cmd --prefix local-restore run build -- --output ../build-output --base-path /morning-brief-archive/
預期並實際：exit 0，236 HTML、26/26 products、30 daily editions、562 search items、0 warnings。原樣輸出 delivery/build.txt。
git -C local-restore diff --check
預期並實際：exit 0、無輸出。
git -C local-restore diff --name-only -- daily products items.jsonl state .github
預期並實際：無輸出。正式資料及排程未修改。

## 未驗證與回復
360×800、390×844 視覺、CVE 斷行與溢出、點擊捲動、鍵盤、深色、真機、其他瀏覽器、獨立驗證、安全審查、設計複審、CI、公開預覽同 SHA：未驗證。
公開站驗證：未驗證（合併後才能做）。
本次不提交、不推送、不開 PR、不部署；本機新副本可直接放棄。若未來合併後回復，另開 revert PR，驗證 npm test 預期全部通過。
## 修正版 v2
修正插值被拆壞造成字面 $ 與 {link(...)} 輸出的缺陷。新增首頁回歸斷言：不含 {link(、不含 $<a、閱讀 sub-link 存在、product-watch id 存在。
重新跑測試 75/75、exit 0；建置 236 HTML、0 warnings、exit 0。html-probe.json 檢查建置 index.html，兩種錯誤字面及 U+FFFD 均不存在；連結中文、sub-link、錨點存在。這不代表瀏覽器視覺已驗證。
歷史更正：git log -S mb-jump main 會列出 ae37f5c（新增）及 2caa26c（移除），因 main 可達合併分支歷史；不能說 main 歷史完全沒有 mb-jump。git log --first-parent -S mb-jump main -- site/round3.mjs 無輸出，PR #34 合併樹的模板也沒有 mb-jump；意指 main 第一父線已合併的模板未帶入連結。
2caa26c 是 PR #34 的合併 head，來源 feat/visual-kit-v1；目前亦為 main、feat/visual-kit-r4 等分支祖先，詳 removal-branches.txt。PR #35 後續視覺修正，#36/#37 文件紀錄；合併資訊見 pr-merge-history.txt。既有來源 docs/implementation/2026-11-21-visual-kit-r3-r4-merge-record.md 第 26 行。

## v3 交付修正與外部驗證
test.mjs 已移除全部 CR；從基準 clone 套用 change.patch 的檔案雜湊一致。證據改存 UTF-8。
Ada 轉述 Rigel 獨立驗證（本實作者未重做）：Edge 159.0.4402.55，http://127.0.0.1:8765/morning-brief-archive/index.html，直接載入、非 iframe。360×800 與 390×844：連結 74×44、點擊 URL 為 #product-watch、scrollY 1034、無水平溢出、CVE 斷行 0/11。1280 與 1440 隱藏；≤1023px 顯示、≥1024px 連結及 stack 目標隱藏，另顯示首屏產品監測面板，符合既有 CSS。這是外部報告引用，不是本實作者量測。
公開站驗證：未驗證（合併後才能做）。設計複審待 Iris。原未驗證清單仍適用，以上視覺結果僅引用 Rigel。
公開 PR #34～#37 的目前描述已從 GitHub API 讀回並附 pr-34.md 至 pr-37.md；未含九關原文，以下為依派工欄位整理的待核對清單，不宣稱原格式已取得。