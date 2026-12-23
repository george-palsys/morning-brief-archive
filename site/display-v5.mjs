import path from 'node:path';
import { overview } from './v5-data.mjs';
export { renderSecurity } from './v5-data.mjs';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const v5Sections = [['index','摘要'],['products','產品動態'],['knowledge','新知識'],['deep-dive','深入主題'],['cve','CVE'],['taiwan','台灣 IT'],['ai','AI'],['maintenance','清單維護']];
const ids = value => [...new Set(JSON.stringify(value).match(/CVE-\d{4}-\d{4,}/g) || [])];
export function realDate(value, monthOnly=false) {
 if(typeof value!=='string'||!(monthOnly?/^\d{4}-\d{2}(?:-\d{2})?$/:/^\d{4}-\d{2}-\d{2}$/).test(value))return false;
 const [year,month,day=1]=value.split('-').map(Number);const d=new Date(0);d.setUTCFullYear(year,month-1,day);d.setUTCHours(0,0,0,0);return d.getUTCFullYear()===year&&d.getUTCMonth()===month-1&&d.getUTCDate()===day;
}
export function realTime(value){return typeof value==='string'&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?\+08:00$/.test(value)&&realDate(value.slice(0,10))&&Number(value.slice(11,13))<24&&Number(value.slice(14,16))<60&&(value[16]!==':'||Number(value.slice(17,19))<60)&&Number.isFinite(Date.parse(value));}
const states = ['有更新','無更新','無法確認','無公開來源'];
export function validateV5(meta, rows, read, targetExists=()=>false) {
 const fail = reason => {throw Error(`${meta.date} v5：${reason}`);};
 const watch = meta.product_watch;
 if (!Array.isArray(watch) || watch.length !== 26 || new Set(watch.map(x=>x.name)).size !== 26 || watch.some(x=>!states.includes(x.status))) fail(`products/product_watch 第${Array.isArray(watch)?Math.min(watch.length,26)+1:1}則：必須為26筆不同產品與有效狀態`);
 // products/README.md is a snapshot of the newest edition only; older v5 days pass rows=null.
 if (rows) for (const state of states) if (watch.filter(x=>x.status===state).length !== rows.filter(x=>x.state===state).length) fail('products/product_watch 第1–26則：狀態與產品總表不一致');
 for(const [section,count] of [['knowledge',3],['deep_dive',1]]) if(meta.display?.[section]?.length!==count) fail(`display.${section} 第${Math.min(meta.display?.[section]?.length??0,count)+1}則：必須${count}筆`);
 const dd=meta.display.deep_dive[0];
 if (!Number.isInteger(dd.track)||dd.track<1||dd.track>9||!dd.track_name) fail('deep_dive 主題線無效');
 for (const item of watch) {
  if (typeof item.latest_version !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(item.last_checked) || !(item.vendor_last_update === null || /^\d{4}-\d{2}(?:-\d{2})?$/.test(item.vendor_last_update)) || !(item.vendor_last_update === null ? item.vendor_last_update_kind === null : ['release','advisory'].includes(item.vendor_last_update_kind))) fail('product_watch 欄位無效');
 }
 const entries=[meta.attention,...(meta.display.products||[]),...(meta.display.cve||[])];
 for (const [position,entry] of entries.entries()) {
  const section=position===0?'attention':position<=(meta.display.products||[]).length?'display.products':'display.cve';
  const number=position===0?1:section==='display.products'?position:position-(meta.display.products||[]).length;
  if (!entry) continue;
  const wanted=ids({...entry,security:undefined});
  for (const id of wanted) if (!entry.security?.some(s=>s.cve_id===id)) fail(`${section} 第${number}則 ${id} 缺對應 security`);
 }
 const records=entries.flatMap(x=>x?.security||[]);
 for(const record of records) if(!Array.isArray(record.cvss)||record.cvss.some(s=>!s||!Number.isFinite(s.score)||s.score<0||s.score>10||!['3.0','3.1','4.0',null].includes(s.version)||typeof s.source!=='string'||!s.source.trim())) fail(record.cve_id+' security.cvss 無效');
 for(const record of records) if(!realTime(record.checked_at)) fail(record.cve_id+' security.checked_at 必須是真實 ISO 8601 +08:00 日期');
 for(const [index,id] of ids(meta.cve_ids).entries()) if(!records.some(x=>x.cve_id===id)) fail(`meta.cve_ids 第${index+1}則 ${id} 缺對應 security`);
 for(const part of ['products','cve','README']) {const source=read(part);for(const id of ids(source)) if(!records.some(x=>x.cve_id===id)) fail(`${part}.md 第${source.slice(0,source.indexOf(id)).split(String.fromCharCode(10)).length}行 ${id} 缺對應 security`);}
 const monday=new Date(meta.date+'T12:00:00+08:00').getUTCDay()===1;
 if(monday&&!meta.coverage) fail('週一 coverage 第1則：缺 coverage');
 if(monday&&!Array.isArray(meta.weekend_digest)) fail('週一 weekend_digest 第1則：缺 weekend_digest');
 if(meta.coverage)for(const field of ['from','to'])if(!realTime(meta.coverage[field]))fail('coverage.'+field+' 第1則：非真實 ISO 8601 +08:00 日期');
 const check=(value,where,monthOnly=false)=>{if(!realDate(value,monthOnly))fail(where+'：非真實日期 '+String(value));};
 watch.forEach((item,i)=>{if(item.vendor_last_update!==null)check(item.vendor_last_update,'product_watch 第'+(i+1)+'則 vendor_last_update',true);check(item.last_checked,'product_watch 第'+(i+1)+'則 last_checked');});
 records.forEach((record,i)=>{for(const field of ['date_added','due'])if(record.kev?.listed===true||record.kev?.[field]!=null)check(record.kev[field],'security 第'+(i+1)+'則 kev.'+field);if(record.epss!=null)check(record.epss.date,'security 第'+(i+1)+'則 epss.date');});
 check(meta.date,'meta.date 第1則');
 if(!realTime(meta.collected_at))fail('meta.collected_at 第1則：非真實 ISO 8601 +08:00 日期');
 for(const [section,items]of Object.entries(meta.display))if(Array.isArray(items))items.forEach((item,i)=>{if(Object.hasOwn(item,'date'))check(item.date,'display.'+section+' 第'+(i+1)+'則 date');});
 for(const [i,item]of (meta.weekend_digest||[]).entries()){
  check(item.date,'weekend_digest 第'+(i+1)+'則 date');
  const target=typeof item.href==='string'?path.posix.normalize(path.posix.join('daily',meta.date,item.href)):'無效路徑';
  if(typeof item.href!=='string'||/^[\/]|[\\:?#\u0000-\u0020]/.test(item.href)||!target.startsWith('daily/')||!target.endsWith('.md')||!targetExists(target))fail('weekend_digest 第'+(i+1)+'則：目標不存在 '+target);
 }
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
