export function initHeaderOffset(): void {
  const root=document.documentElement;
  const header=document.querySelector<HTMLElement>('.top');
  if(!header)return;
  const sync=()=>{root.style.scrollPaddingTop=`${Math.ceil(header.getBoundingClientRect().height)+8}px`;};
  sync();
  if('ResizeObserver' in window)new ResizeObserver(sync).observe(header);
  window.addEventListener('resize',sync);
}
