import { overview } from './v5-components.mjs';
export { renderSecurity } from './v5-components.mjs';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const v5Sections = [['index','摘要'],['products','產品動態'],['knowledge','新知識'],['deep-dive','深入主題'],['cve','CVE'],['taiwan','台灣 IT'],['ai','AI'],['maintenance','清單維護']];
const ids = value => [...new Set(JSON.stringify(value).match(/CVE-\d{4}-\d{4,}/g) || [])];
const states = ['有更新','無更新','無法確認','無公開來源'];
export function validateV5(meta, rows, read) {
 const fail = reason => {throw Error(`${meta.date} v5：${reason}`);};
 const watch = meta.product_watch;
 if (!Array.isArray(watch) || watch.length !== 26 || new Set(watch.map(x=>x.name)).size !== 26 || watch.some(x=>!states.includes(x.status))) fail('product_watch 必須為 26 筆不同產品與有效狀態');
 for (const state of states) if (watch.filter(x=>x.status===state).length !== rows.filter(x=>x.state===state).length) fail('product_watch 狀態與產品總表不一致');
 if (meta.display?.knowledge?.length !== 3 || meta.display?.deep_dive?.length !== 1) fail('knowledge 必須 3 筆、deep_dive 必須 1 筆');
 const dd=meta.display.deep_dive[0];
 if (!Number.isInteger(dd.track)||dd.track<1||dd.track>9||!dd.track_name) fail('deep_dive 主題線無效');
 for (const item of watch) {
  if (typeof item.latest_version !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(item.last_checked) || !(item.vendor_last_update === null || /^\d{4}-\d{2}(?:-\d{2})?$/.test(item.vendor_last_update)) || !(item.vendor_last_update === null ? item.vendor_last_update_kind === null : ['release','advisory'].includes(item.vendor_last_update_kind))) fail('product_watch 欄位無效');
 }
 const entries=[meta.attention,...(meta.display.products||[]),...(meta.display.cve||[])];
 for (const entry of entries) {
  if (!entry) continue;
  const wanted=ids({...entry,security:undefined});
  for (const id of wanted) if (!entry.security?.some(s=>s.cve_id===id)) fail(`${id} 缺對應 security`);
 }
 const records=entries.flatMap(x=>x?.security||[]);
 for(const id of ids(meta.cve_ids)) if(!records.some(x=>x.cve_id===id)) fail(`${id} 缺對應 security`);
 for(const part of ['products','cve','README']) for(const id of ids(read(part))) if(!records.some(x=>x.cve_id===id)) fail(`${part} ${id} 缺對應 security`);
 const monday=new Date(meta.date+'T12:00:00+08:00').getUTCDay()===1;
 if (monday && (!meta.coverage || !Array.isArray(meta.weekend_digest))) fail('週一缺 coverage 或 weekend_digest');
 if(meta.coverage && (!Number.isFinite(Date.parse(meta.coverage.from))||!Number.isFinite(Date.parse(meta.coverage.to)))) fail('coverage 時間無效');
 read('deep-dive');
}
export function compareSecurity(a,b) {
 return Number(b.kev?.listed===true)-Number(a.kev?.listed===true) || (b.epss?.percentile ?? -1)-(a.epss?.percentile ?? -1);
}
export function securityRecords(meta) {
 const records=[...(meta.display?.cve||[]),...(meta.display?.products||[]),meta.attention].flatMap(x=>x?.security||[]);
 return [...new Map(records.map(x=>[x.cve_id,x])).values()].sort(compareSecurity);
}

export function renderV5Overview(day,file,link,render){return overview(day,file,link,render,securityRecords(day.meta));}
