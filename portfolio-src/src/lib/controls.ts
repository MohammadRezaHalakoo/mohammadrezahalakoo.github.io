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
  const localeButton=document.getElementById('locale-toggle');
  if((!localeButton&&(!en||!fa))||!themeButton)return;
  const setLocale=(locale:Locale)=>{
    root.lang=locale;
    root.dir=locale==='fa'?'rtl':'ltr';
    en?.setAttribute('aria-pressed',String(locale==='en'));
    fa?.setAttribute('aria-pressed',String(locale==='fa'));
    if(localeButton){const label=locale==='fa'?'EN — تغییر زبان به انگلیسی':'فا — Switch to Persian';localeButton.setAttribute('aria-label',label);localeButton.setAttribute('title',label);const text=localeButton.querySelector('span');if(text)text.textContent=locale==='fa'?'EN':'فا';}
    document.title=titles[locale];
  };
  const params=new URLSearchParams(location.search);
  const initialLocale=params.get('lang');if(initialLocale==='en'||initialLocale==='fa')setLocale(initialLocale);
  const initialTheme=params.get('theme');if(initialTheme==='dark'||initialTheme==='light'){document.body.dataset.theme=initialTheme;themeButton.setAttribute('aria-pressed',String(initialTheme==='light'));}
  en?.addEventListener('click',()=>setLocale('en'));
  fa?.addEventListener('click',()=>setLocale('fa'));
  localeButton?.addEventListener('click',()=>setLocale(root.lang==='fa'?'en':'fa'));
  themeButton.addEventListener('click',()=>{
    const theme:Theme=document.body.dataset.theme==='light'?'dark':'light';
    document.body.dataset.theme=theme;
    themeButton.setAttribute('aria-pressed',String(theme==='light'));
  });
}
