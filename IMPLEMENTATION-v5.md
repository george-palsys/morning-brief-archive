# 晨報 v5：僅資料建置與解析支援

依2026-12-21 12:15範圍變更，本PR不再包含視覺改版。

視覺成果已備份到 `site-v5-visual-archive-24ab49f`，指向 `24ab49f73cadaf96309bc982e037ac17b5ccb786`。未強制覆寫；本分支以一般commit將視覺資產還原／移除。

保留：spec_version 3/4/5、product_watch/security/deep_dive/coverage/weekend_digest解析、深入頁及段落導覽、四條v5檢查、新舊產品表欄數、fixture正式發布阻擋、checked_at驗證與escaping、NVD統一文字、v5最新時全站錨點測試。

輸出使用現有標題、段落、清單、dl等樸素markup，保留meta欄位與原始Markdown內容。security依KEV、EPSS排序。新增site/v5-data.mjs是建置時的資料轉HTML模組，不會送到瀏覽器。

移出：v5.css、v5.js、v5-components.mjs、儀表板、CVE新樣式、晨光、色彩token、動畫、選單、動態控制、contrast新增配對。site.css、design-tokens.css、contrast.mjs恢復基底main。

assets唯一差異為app.js的兩處既有搜尋邏輯：deep_dive篩選與顯示標籤（兼容deep-dive別名）。未新增瀏覽器JS檔、沒有新增事件處理或視覺功能；此為派工明文允許的最小必要資產例外。其餘assets保持main原樣。CSP字串保持不變。

執行與完整原始輸出：交付紀錄及PR描述內附npm test、check:contrast、v5 fixture與現有v4建置、四個失敗案例，以及264份HTML byte比對結果。測試新增案例只讀fixture。

未做：視覺截圖與視覺審查已不屬此PR範圍；沒有公開部署或合併。獨立驗證與安全確認仍待Ada派工。

回復：未合併可關閉草稿PR；若之後需回復，另開revert PR、跑npm test與check:contrast，交owner決定；不強制覆寫main。

## 相鄰版本與時間欄位補驗

- timeline只對相鄰日實際支援的part產生分頁連結；v4沒有deep-dive時回到其摘要。測試覆蓋v4的12/21與v5的12/22，並檢查所有頁面每個內部.html目標存在，含404的basePath。
- checked_at須符合ISO 8601時間與明確+08:00（秒數可省略），且Date.parse可解析；日期、Z、其他時區與空格格式均拒絕。
- 週一coverage與weekend_digest分開報錯；meta.cve_ids缺security附則數，Markdown缺security附實際行號。

## 週末目標與真實日期驗證

已核對PR #47分支的SPEC.md（commit a213cf05da5db1eb74ace2587ca74270a826395f）：weekend_digest.href是相對當日資料夾的分段檔，例如../2026-12-19/cve.md。fixture改用分段路徑並在暫存歸檔提供完整目標日期資料；建置只檢查此次input/daily內的實際檔案，不讀取其他真實歸檔。

日期驗證不只Date.parse：先檢格式，再比較UTC年月日是否完全相同，拒絕二月三十日等進位；月份格式檢查1–12。2028-02-29通過。時間要求+08:00，秒數可省略，時/分/秒範圍亦檢查。SPEC只寫ISO 8601含+08:00及無小數秒範例，沒有明文要求毫秒；依本次指示維持拒絕毫秒，不聲稱ISO標準本身禁止毫秒。

已檢欄位：meta.date、meta.collected_at、security.checked_at、coverage.from、coverage.to、product_watch.vendor_last_update（含YYYY-MM/null）、product_watch.last_checked、kev.date_added、kev.due、epss.date、weekend_digest.date、display各段條目的date（含deep_dive）。catalog_version是版本字串，Markdown自由文字不是結構化日期，兩者不套日期規則。
