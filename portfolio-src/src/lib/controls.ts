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
  const persist=(key:'language'|'theme',value:Locale|Theme)=>{
    if(root.dataset.rememberPreferences!=='true')return;
    try{localStorage.setItem('halakoo-portfolio-'+key,value)}catch{}
    const url=new URL(location.href),param=key==='language'?'lang':'theme';
    if(url.searchParams.has(param)){url.searchParams.set(param,value);history.replaceState(null,'',url)}
    if(key==='theme'){root.dataset.portfolioTheme=value;root.style.colorScheme=value}
  };
  const params=new URLSearchParams(location.search);
  const initialLocale=params.get('lang');if(initialLocale==='en'||initialLocale==='fa')setLocale(initialLocale);else if(root.dataset.rememberPreferences==='true')setLocale(root.lang==='fa'?'fa':'en');
  const initialTheme=params.get('theme');if(initialTheme==='dark'||initialTheme==='light'){document.body.dataset.theme=initialTheme;themeButton.setAttribute('aria-pressed',String(initialTheme==='light'));}
  if(root.dataset.rememberPreferences==='true')themeButton.setAttribute('aria-pressed',String(document.body.dataset.theme==='light'));
  en?.addEventListener('click',()=>setLocale('en'));
  fa?.addEventListener('click',()=>setLocale('fa'));
  localeButton?.addEventListener('click',()=>{const locale=root.lang==='fa'?'en':'fa';setLocale(locale);persist('language',locale)});
  themeButton.addEventListener('click',()=>{
    const theme:Theme=document.body.dataset.theme==='light'?'dark':'light';
    document.body.dataset.theme=theme;
    themeButton.setAttribute('aria-pressed',String(theme==='light'));
    persist('theme',theme);
  });
}
