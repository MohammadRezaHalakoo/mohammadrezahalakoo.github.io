// Initial lightweight button only. React and source lookup load on explicit click.
export function setupSiteGuide(){
 const lang=document.documentElement.lang==='en'?'en':'fa';
 const existing=document.getElementById('af-guide-host');if(existing?.dataset.bound==='true')return;
 const host=existing??document.createElement('div');host.id='af-guide-host';if(!existing)document.body.append(host);
 let launcher=host.querySelector<HTMLButtonElement>('.af-guide-launcher');if(!launcher){launcher=document.createElement('button');launcher.type='button';launcher.className='af-guide-launcher guide-action';const icon=document.createElement('span');icon.textContent='✦';icon.setAttribute('aria-hidden','true');icon.className='af-guide-icon';const label=document.createElement('span');label.textContent=lang==='en'?'Site guide':'راهنمای سایت';label.className='af-guide-label';launcher.append(icon,label);host.append(launcher)}
 const button=launcher;host.dataset.bound='true';
 button.addEventListener('click',async()=>{if(button.disabled)return;button.disabled=true;button.setAttribute('aria-busy','true');try{const m=await import('./mountGuide');host.replaceChildren();m.mountGuide(host)}catch{host.replaceChildren(button);button.disabled=false;button.removeAttribute('aria-busy');button.textContent=lang==='en'?'Site guide unavailable — retry':'راهنما باز نشد؛ تلاش مجدد';button.focus()}});
}
