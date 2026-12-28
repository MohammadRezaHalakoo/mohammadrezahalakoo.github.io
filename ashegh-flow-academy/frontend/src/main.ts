import "./ui.css";
const loaded=new Set<string>(),pending=new Set<string>();
for(const id of ['risk-lab','prompt-lab']){
 const panel=document.getElementById(id);
 if(!panel)continue;
 async function activate(){
  if(!panel||panel.hidden||loaded.has(id)||pending.has(id))return;
  pending.add(id);
  const placeholder=document.createElement('p');placeholder.setAttribute('role','status');placeholder.textContent='در حال آماده‌سازی ابزار یادگیری…';
  // Preserve the static content until opening; remove inactive legacy form controls while the island loads.
  const snapshot=[...panel.childNodes];panel.replaceChildren(placeholder);
  try{const module=await import('./labs');module.mountLab(panel,id);panel.dataset.reactMounted='true';loaded.add(id)}
  catch(e){panel.replaceChildren(...snapshot);const msg=document.createElement('p');msg.setAttribute('role','alert');msg.textContent='ابزار بارگذاری نشد؛ صفحه را دوباره باز کنید.';panel.prepend(msg);console.error(e)}
  finally{pending.delete(id)}
 }
 new MutationObserver(activate).observe(panel,{attributes:true,attributeFilter:['hidden']});
 void activate();
}
