export type Locale = 'en' | 'fa';
export type Theme = 'dark' | 'light';
const titles: Record<Locale,string> = {
  en:'MohammadReza Halakoo | AI Research & Engineering',
  fa:'محمدرضا هلاکو | پژوهش و مهندسی هوش مصنوعی'
};
export function initControls(): void {
  const root=document.documentElement;
  const en=document.getElementById('en');
  const fa=document.getElementById('fa');
  const themeButton=document.getElementById('theme');
  if(!en||!fa||!themeButton)return;
  const setLocale=(locale:Locale)=>{
    root.lang=locale;
    root.dir=locale==='fa'?'rtl':'ltr';
    en.setAttribute('aria-pressed',String(locale==='en'));
    fa.setAttribute('aria-pressed',String(locale==='fa'));
    document.title=titles[locale];
  };
  en.addEventListener('click',()=>setLocale('en'));
  fa.addEventListener('click',()=>setLocale('fa'));
  themeButton.addEventListener('click',()=>{
    const theme:Theme=document.body.dataset.theme==='light'?'dark':'light';
    document.body.dataset.theme=theme;
    themeButton.setAttribute('aria-pressed',String(theme==='light'));
  });
}
