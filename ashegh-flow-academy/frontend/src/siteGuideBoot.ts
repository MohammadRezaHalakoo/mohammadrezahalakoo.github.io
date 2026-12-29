// Initial lightweight button only. React and source lookup load on explicit click.
export function setupSiteGuide(){
 const lang=document.documentElement.lang==='en'?'en':'fa';
 const host=document.createElement('div');host.id='af-guide-host';document.body.append(host);
 const button=document.createElement('button');button.type='button';button.className='af-guide-launcher guide-action';const icon=document.createElement('span');icon.textContent='✦';icon.setAttribute('aria-hidden','true');icon.className='af-guide-icon';const label=document.createElement('span');label.textContent=lang==='en'?'Site guide':'راهنمای سایت';label.className='af-guide-label';button.append(icon,label);host.append(button);
 button.addEventListener('click',async()=>{if(button.disabled)return;button.disabled=true;button.setAttribute('aria-busy','true');try{const m=await import('./mountGuide');host.replaceChildren();m.mountGuide(host)}catch{host.replaceChildren(button);button.disabled=false;button.removeAttribute('aria-busy');button.textContent=lang==='en'?'Site guide unavailable — retry':'راهنما باز نشد؛ تلاش مجدد';button.focus()}});
}
