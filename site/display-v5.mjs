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
 const records=[meta.attention,...(meta.display?.products||[]),...(meta.display?.cve||[])].flatMap(x=>x?.security||[]);
 return [...new Map(records.map(x=>[x.cve_id,x])).values()].sort(compareSecurity);
}
export function renderSecurity(records) {
 return records.map(s=>`<article class="v5-security news-card" id="cve-${esc(s.cve_id)}"><h3><a href="https://nvd.nist.gov/vuln/detail/${esc(s.cve_id)}">${esc(s.cve_id)}</a></h3>${(s.cvss||[]).map(x=>`<p>${esc(x.source)} CVSS ${esc(x.version)}：${esc(x.score)}</p><meter min="0" max="10" value="${Number.isFinite(x.score)?x.score:0}" aria-label="${esc(x.source)} CVSS">${esc(x.score)}</meter>`).join('')}${s.redhat?`<p>Red Hat：${esc(s.redhat.severity)}${s.redhat.draft?'（draft）':''}</p>`:''}<p>NVD：${esc(s.nvd_status || '查證狀態未記錄')}</p><p>CISA KEV：${s.kev?.listed===true?'已列入 · 已遭利用':s.kev?.listed===false?'未列入':'查證狀態未記錄'} · catalog ${esc(s.kev?.catalog_version || '版本未記錄')}${s.kev?.listed?` · 加入 ${esc(s.kev.date_added)} · 到期 ${esc(s.kev.due)} · 勒索軟體使用 ${esc(s.kev.ransomware)}`:''}</p><p>FIRST EPSS：${s.epss?`機率 ${(s.epss.score*100).toFixed(2)}% · 百分位 ${(s.epss.percentile*100).toFixed(1)}% · ${esc(s.epss.date)}`:'尚無分數'} · 查證 ${esc(s.checked_at)}</p>${s.epss?`<meter min="0" max="1" value="${s.epss.percentile}" aria-label="EPSS 百分位">${s.epss.percentile}</meter>`:''}</article>`).join('');
}
function renderCompact(records) {
 return `<div class="v5-compact">${records.map(s=>`<span><a href="#cve-${esc(s.cve_id)}">${esc(s.cve_id)}</a> ${(s.cvss||[]).map(x=>esc(x.source)+' '+esc(x.score)).join(' / ')} · NVD ${esc(s.nvd_status)} · EPSS ${s.epss?(s.epss.percentile*100).toFixed(1)+'%':'尚無分數'}${s.kev?.listed?' · KEV':''}</span>`).join('')}</div>`;
}
const coverageTime = value => {
 const d = new Date(value);
 const parts = new Intl.DateTimeFormat('zh-TW', {timeZone:'Asia/Taipei',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false,weekday:'short'}).formatToParts(d);
 const get=type=>parts.find(x=>x.type===type)?.value;
 return get('month')+'/'+get('day')+'（'+get('weekday').replace('週','')+'）'+get('hour')+':'+get('minute');
};
export function renderV5Overview(day, file, link, render) {
 const m=day.meta;
 const panel=(key,label)=>`<section class="v5-panel reveal kw-host" id="${key}"><h2>${label}</h2>${(m.display[key]||[]).map(x=>`<article><span class="kw" aria-hidden="true">${esc(x.keyword)}</span><h3>${esc(x.short)}</h3>${link(file,`${day.base}/${key==='deep_dive'?'deep-dive':key}.html`,'完整內容')}</article>`).join('')}</section>`;
 const weekend=render.weekendHtml ? `<section id="weekend">${render.weekendHtml}</section>` : m.weekend_digest?`<section id="weekend"><h2>週末補看</h2><ol>${m.weekend_digest.map(x=>`<li>${esc(x.section)} · ${esc(x.date)} <a href="${esc(/^[a-z]+:/i.test(x.href) ? render.url(x.href) : link(file, `${day.base}/${render.url(x.href)}`, '').match(/href="([^"]+)"/)[1])}">${esc(x.title)}</a></li>`).join('')}</ol></section>`:'';
 return `<div class="v5-page"><div class="v5-progress" aria-hidden="true"></div><div class="dawn" aria-hidden="true"></div><h1>${esc(m.date)} ${esc(m.weekday)} 晨報</h1>${m.coverage?`<p class="coverage">涵蓋 ${esc(coverageTime(m.coverage.from))} 到 ${esc(coverageTime(m.coverage.to))}</p>`:''}<nav class="v5-nav" aria-label="段落導覽"><details><summary>本頁段落</summary>${[['attention','頭條'],...(m.weekend_digest?[['weekend','週末補看']]:[]),['products','產品'],['cve','CVE'],['knowledge','新知識'],['deep-dive','深入'],['taiwan','台灣 IT'],['ai','AI']].map(([id,label])=>`<a href="#${id}">${label}</a>`).join('')}<div class="v5-menu-site"><h2>網站</h2>${[['index.html','首頁'],['daily/index.html','日報'],['products/index.html','產品'],['search/index.html','搜尋'],['about.html','關於']].map(([target,label])=>link(file,target,label)).join('')}</div></details><span class="v5-current" aria-live="off"></span><button class="v5-motion" hidden>動態：開</button></nav><aside class="v5-attention" id="attention"><h2>${esc(m.attention?.title)}</h2><p>${esc(m.attention?.summary)}</p>${renderCompact(m.attention?.security||[])}</aside>${weekend}<div class="v5-dashboard">${states.map(state=>`<a href="#products"><strong>${m.product_watch.filter(x=>x.status===state).length}</strong>${state}</a>`).join('')}<a href="#knowledge"><strong>3</strong>新知識</a><a href="#deep-dive"><strong>1</strong>深入主題</a></div><section id="products"><h2>產品追蹤</h2>${states.map(state=>`<section><h3>${state} ${m.product_watch.filter(x=>x.status===state).length} 項</h3><ul>${m.product_watch.filter(x=>x.status===state).map(x=>`<li>${esc(x.name)} ${esc(x.latest_version)} · 原廠最近一次更新 ${esc(x.vendor_last_update||'未讀到')} ${esc(x.vendor_last_update_kind==='release'?'版本':x.vendor_last_update_kind==='advisory'?'公告':'')} · 最後檢查 ${esc(x.last_checked)}</li>`).join('')}</ul></section>`).join('')}</section><section id="cve"><h2>CVE</h2>${renderSecurity(securityRecords(m))}</section>${panel('knowledge','新知識')}<section class="dd-card" id="deep-dive"><p>深入主題 · ${m.display.deep_dive[0].track}／9 ${esc(m.display.deep_dive[0].track_name)}</p>${panel('deep_dive','深入主題')}</section>${panel('taiwan','台灣 IT')}${panel('ai','AI')}</div>`;
}
