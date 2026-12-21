(() => {
 const root=document.documentElement;
 const button=document.querySelector('.v5-motion');
 if(!document.body.classList.contains('v5'))return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let enabled=true;try{enabled=localStorage.getItem('mb-motion')!=='off';}catch{}
 const sync=()=>{root.dataset.v5Motion=enabled&&!reduce.matches?'on':'off';if(button){button.hidden=reduce.matches;button.textContent=`動態：${enabled?'開':'關'}`;button.setAttribute('aria-pressed',String(enabled));}};
 button?.addEventListener('click',()=>{enabled=!enabled;try{localStorage.setItem('mb-motion',enabled?'on':'off');}catch{}sync();});reduce.addEventListener('change',sync);sync();
 let visible=true;const pause=()=>root.toggleAttribute('data-v5-paused',document.hidden||!visible);document.addEventListener('visibilitychange',pause);
 const dawn=document.querySelector('.dawn');if(dawn)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;pause();}).observe(dawn);
 const current=document.querySelector('.v5-current');
 if(current){
  document.querySelector('.v5-nav summary').append(current);
  const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){
   const id=entry.target.id; current.textContent='目前：'+(document.querySelector('.v5-nav a[href="#'+id+'"]')?.textContent||entry.target.querySelector('h2')?.textContent||'頭條');
   document.querySelectorAll('.v5-nav a[href^="#"]').forEach(link=>{if(link.hash==='#'+id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
  }},{rootMargin:'-72px 0px -60% 0px'});
  document.querySelectorAll('.v5-page>section[id],.v5-page>aside[id]').forEach(x=>observer.observe(x));
 }
 document.addEventListener('keydown',event=>{if(event.key==='Escape')document.querySelectorAll('.v5-nav details[open]').forEach(x=>{x.open=false;x.querySelector('summary').focus();});});
})();
(() => {
 const menu=document.querySelector('.v5-nav details');if(!menu)return;
 const small=matchMedia('(max-width: 1023px)');let locked=[];
 const unlock=()=>{locked.forEach(([node,value])=>node.inert=value);locked=[];menu.classList.remove('v5-modal');};
 const sync=()=>{unlock();if(!menu.open||!small.matches){if(!menu.open)menu.querySelector('summary').focus();return;}menu.classList.add('v5-modal');const motion=document.querySelector('.v5-motion');if(motion)menu.append(motion);let node=menu;while(node.parentElement&&node!==document.body){for(const sibling of node.parentElement.children)if(sibling!==node){locked.push([sibling,sibling.inert]);sibling.inert=true;}node=node.parentElement;}document.querySelectorAll('main,footer,.skip-link').forEach(el=>{locked.push([el,el.inert]);el.inert=true;});menu.querySelector('a')?.focus();};
 menu.addEventListener('toggle',sync);small.addEventListener('change',sync);
 menu.addEventListener('click',event=>{if(event.target.closest('a')){menu.open=false;unlock();}});
 menu.addEventListener('keydown',event=>{if(event.key!=='Tab'||!menu.open||!small.matches)return;const nodes=[...menu.querySelectorAll('summary,a[href],button')];const first=nodes[0],last=nodes.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}});
})();
