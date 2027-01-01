import CompanyCommute from './CompanyCommute';
import CompanyMonthlyTour from './CompanyMonthlyTour';
import CompanyDailyEvidence from './CompanyDailyEvidence';
import CompanyCommandEvidence from './CompanyCommandEvidence';
import {CompanyAmbience} from './CompanyAmbience';
import {CompanyPersonaDirectory} from './CompanyPersonaDirectory';
import {personaFor,personaName,groupLabel} from './company-personas';
import {Fragment,useEffect,useRef,useState,type CSSProperties} from 'react';
import snapshot from './company-office-events.json';
import {specialistsFor} from './company-office-specialists';
import {SpecialistStation} from './CompanySpecialistStation';
import CompanyImmersiveFloor from './CompanyImmersiveFloor';
import {CompanyAgentNetwork} from './CompanyAgentNetwork';
import CompanySchedulePanel from './CompanySchedulePanel';
import {useCompanySchedule} from './use-company-schedule';
import {formatScheduleTime} from './company-schedule';
import {toolsForRole,taskVoiceForRole} from './company-role-tools';
import {CompanyMobileDock,type CompanyMobileTab} from './CompanyMobileDock';
type Lang='fa'|'en'; type Theme='dark'|'light';
type Department={id:string;code:string;en:string;fa:string;color:string;missionEn:string;missionFa:string};
const departments:Department[]=[
 {id:'engineering',code:'01',en:'Engineering',fa:'مهندسی نرم‌افزار',color:'mint',missionEn:'Architecture, frontend and backend',missionFa:'معماری، فرانت‌اند و بک‌اند'},
 {id:'vision',code:'02',en:'Vision Lab',fa:'آزمایشگاه بینایی',color:'gold',missionEn:'OCR and document intelligence',missionFa:'OCR و پردازش اسناد'},
 {id:'speech',code:'03',en:'Speech Lab',fa:'آزمایشگاه گفتار',color:'blue',missionEn:'Speech recognition and transcription',missionFa:'تشخیص گفتار و رونویسی'},
 {id:'research',code:'04',en:'Trading Research',fa:'پژوهش ترید',color:'violet',missionEn:'Reproducible experiments and evidence',missionFa:'آزمایش بازتولیدپذیر و شواهد'},
 {id:'learning',code:'05',en:'Learning',fa:'آموزش',color:'sky',missionEn:'Interactive AI learning experiences',missionFa:'تجربه یادگیری تعاملی AI'},
 {id:'quality',code:'06',en:'Quality & Release',fa:'کیفیت و تحویل',color:'rose',missionEn:'Acceptance, access and release review',missionFa:'پذیرش، دسترس‌پذیری و بررسی انتشار'},
 {id:'infra',code:'07',en:'Atlas & Infrastructure',fa:'اطلس و زیرساخت',color:'mint',missionEn:'Tool catalog, DevOps and platform design',missionFa:'کاتالوگ ابزار، دواپس و معماری پلتفرم'},
 {id:'content',code:'08',en:'Content Studio',fa:'استودیوی محتوا',color:'gold',missionEn:'Editorial production and public publishing',missionFa:'تولید محتوا و انتشار عمومی'},
 {id:'seo',code:'09',en:'SEO & Discovery',fa:'سئو و یافت‌پذیری',color:'blue',missionEn:'Search visibility and content structure',missionFa:'دیده‌شدن در جست‌وجو و ساختار محتوا'},
 {id:'agents',code:'10',en:'Agent Coordination',fa:'هماهنگی ایجنت‌ها',color:'violet',missionEn:'Workflow coordination and routing',missionFa:'هماهنگی فرایند و مسیریابی'},
 {id:'design',code:'11',en:'Product & UX',fa:'محصول و تجربه کاربری',color:'sky',missionEn:'Human-centered interaction design',missionFa:'طراحی تعامل انسان‌محور'},
 {id:'models',code:'12',en:'AI & Model Research',fa:'هوش مصنوعی و پژوهش مدل‌ها',color:'rose',missionEn:'Model evaluation and benchmarks',missionFa:'ارزیابی مدل و بنچمارک'},
 {id:'frontend',code:'13',en:'Frontend',fa:'فرانت‌اند',color:'mint',missionEn:'React UI, responsive layout and motion',missionFa:'رابط React، چیدمان واکنش‌گرا و موشن'},
 {id:'backend',code:'14',en:'Backend & API',fa:'بک‌اند و API',color:'sky',missionEn:'API contracts, queues and reliability',missionFa:'قرارداد API، صف و پایداری'},
 {id:'marketing',code:'15',en:'Marketing',fa:'بازاریابی',color:'gold',missionEn:'Audience, packaging and experiments',missionFa:'مخاطب، بسته‌بندی محتوا و آزمایش'},
 {id:'health',code:'16',en:'Health & Wellbeing',fa:'سلامت و رفاه',color:'mint',missionEn:'Illustrative psychology, medical and employee wellbeing support',missionFa:'پشتیبانی نمایشی روان‌شناسی، پزشکی و رفاه کارکنان'}
];
function readPreference(key:string){try{return localStorage.getItem('halakoo-portfolio-'+key)}catch{return null}}
function writePreference(key:string,value:string){try{localStorage.setItem('halakoo-portfolio-'+key,value)}catch{}}
function Desk({code}:{code:string}){
 const props={className:'office-desk',viewBox:'0 0 160 88','aria-hidden':true as const};
 const avatar=(x:number,y:number)=><g transform={'translate('+x+' '+y+')'}><ellipse cx="0" cy="12" rx="10" ry="4" className="desk-shadow"/><path d="M-9 0-5-6 7-6 10 0 7 9-7 9Z" fill="var(--chair)" stroke="var(--desk-edge)"/><g className="office-avatar"><path d="M-5-4q5-6 10 0l2 7-14 0Z" fill="var(--room-line)" stroke="var(--desk-edge)"/><rect x="-7" y="-15" width="14" height="12" rx="3" fill="var(--office-paper)" stroke="var(--desk-edge)"/><path d="M0-15v-4" stroke="var(--room-line)" strokeWidth="1.5"/><circle cx="0" cy="-20" r="1.4" fill="var(--room-line)"/><rect x="-4.5" y="-11.7" width="9" height="4.3" rx="1.5" fill="var(--monitor-frame)"/><circle cx="-2.5" cy="-9.5" r=".9" fill="var(--room-line)"/><circle cx="2.5" cy="-9.5" r=".9" fill="var(--room-line)"/></g></g>;
 const floor=<><path d="M9 35 80 7 151 35 80 77Z" fill="var(--room-floor)" stroke="var(--desk-edge)"/><path d="m9 35 71 42 71-42v7L80 84 9 42Z" fill="var(--desk-edge)" opacity=".55"/></>;
 if(code==='10'||code==='11'||code==='01')return <svg {...props}>{floor}<path d="M23 39 80 17 138 39 80 66Z" fill="var(--desk-top)" stroke="var(--desk-edge)"/><path d="m23 39 57 27 58-27v7L80 73 23 46Z" fill="var(--desk-side)"/>{avatar(47,25)}{avatar(110,25)}{avatar(75,69)}<path d="m55 39 15-6 13 6-15 6Z" fill="var(--office-paper)" stroke="var(--desk-edge)"/><path d="m83 38 16-6 12 6-16 7Z" fill="var(--room-line)" stroke="var(--desk-edge)"/></svg>;
 if(code==='07')return <svg {...props}>{floor}<g stroke="var(--desk-edge)"><path d="M27 27l28-11 0 39-28 11Z" fill="var(--monitor-frame)"/><path d="M27 27 46 36 73 25 55 16Z" fill="var(--desk-top)"/><path d="m46 36 27-11v39L46 75Z" fill="var(--desk-side)"/><path d="M83 27 111 16v39L83 66Z" fill="var(--monitor-frame)"/><path d="m83 27 19 9 27-11-18-9Z" fill="var(--desk-top)"/><path d="m102 36 27-11v39l-27 11Z" fill="var(--desk-side)"/></g>{[36,44,52].map(y=><g key={y} stroke="var(--room-line)" strokeWidth="2"><path d={'M30 '+y+'l19 -7'}/><path d={'M86 '+y+'l19 -7'}/></g>)}{avatar(77,68)}</svg>;
 if(code==='05'||code==='12')return <svg {...props}>{floor}<path d="M23 28 54 16 75 28 43 40Z" fill="var(--desk-top)" stroke="var(--desk-edge)"/><path d="m23 28 20 12v35L23 63Z" fill="var(--desk-side)"/><path d="m43 40 32-12v35L43 75Z" fill="var(--monitor-frame)"/>{[44,54,64].map(y=><g key={y} stroke="var(--room-line)" strokeWidth="3"><path d={'M47 '+y+'l24 -9'}/></g>)}<path d="m86 40 35-13 25 14-35 14Z" fill="var(--desk-top)" stroke="var(--desk-edge)"/><path d="m86 40 25 15 35-14v8l-35 14-25-15Z" fill="var(--desk-side)"/><path d="m102 42 13-4 10 5-13 5Z" fill="var(--office-paper)"/>{avatar(115,66)}</svg>;
 return <svg {...props}>{floor}<path d="M28 34 85 13 138 41 80 64Z" fill="var(--desk-top)" stroke="var(--desk-edge)"/><path d="m28 34 52 30 58-23v10L80 74 28 44Z" fill="var(--desk-side)"/><path d="m78 21 29-10 15 9-29 12Z" fill="var(--monitor-frame)" stroke="var(--desk-edge)"/><g transform="translate(88 18) skewY(-20)" stroke="var(--room-line)" strokeWidth="1.7" fill="none">{code==='04'?<><path d="M0 10V4m5 7V0m5 9V3m5 3V-2"/><path d="m-2 7h4m1-4h4m1 3h4m1-5h4" strokeWidth="3"/></>:code==='03'?<path d="M0 5 3 5 5 0 8 10 10 2 12 7 16 5"/>:code==='06'?<path d="m1 5 5 5 10-12"/>:code==='09'?<path d="M0 10V0M0 10h17M2 8l5-3 4 2 6-7"/>:<><path d="m1 1-3 4 3 4m13-8 3 4-3 4m-5-10-4 12"/></>}</g><path d="m91 32 2 5 7-3" stroke="var(--desk-edge)" strokeWidth="2" fill="none"/><path d="m63 42 24-9 12 7-24 9Z" fill="var(--office-paper)" stroke="var(--desk-edge)"/>{(code==='02'||code==='08')&&<g transform="translate(47 26)" stroke="var(--desk-edge)"><path d="M0 7l-6 13m6-13 7 12m-7-12v14" fill="none" strokeWidth="2"/><path d="M-7-2 9-7 14 2 0 8Z" fill="var(--monitor-frame)"/><ellipse cx="4" cy="1" rx="5" ry="4" fill="var(--room-line)"/></g>}{code==='03'&&<g transform="translate(46 20)" stroke="var(--desk-edge)"><path d="M4 13v13m-7 0 13 0" fill="none" strokeWidth="2"/><rect x="0" y="0" width="8" height="14" rx="4" fill="var(--room-line)"/><path d="M-3 5v4a7 7 0 0 0 14 0V5" fill="none" strokeWidth="2"/></g>}{avatar(85,67)}</svg>;
}

type Point={x:number;y:number};
type Walk={id:string;path:string;color:string;duration:number;delay:number};
const routes=[
 {from:'engineering',to:'quality',color:'#65b69b',duration:24,delay:-5},
 {from:'vision',to:'speech',color:'#e4b56e',duration:20,delay:-9},
 {from:'research',to:'models',color:'#b8a4ed',duration:30,delay:-18},
 {from:'learning',to:'content',color:'#84bade',duration:23,delay:-2},
 {from:'infra',to:'seo',color:'#86c8a9',duration:26,delay:-13},
 {from:'agents',to:'design',color:'#e09aab',duration:19,delay:-8},
 {from:'frontend',to:'backend',color:'#65b69b',duration:25,delay:-12},
 {from:'marketing',to:'content',color:'#e4b56e',duration:28,delay:-15},
] as const;
function roundTrip(points:Point[]){
 const compact=points.filter((p,i)=>!i||Math.hypot(p.x-points[i-1].x,p.y-points[i-1].y)>0.1);
 const all=[...compact,...compact.slice(0,-1).reverse()];
 return 'M '+all.map(p=>p.x.toFixed(2)+' '+p.y.toFixed(2)).join(' L ');
}
function Rover(){
 return <svg viewBox="0 0 34 38" className="office-rover-art" aria-hidden="true">
  <ellipse cx="17" cy="33" rx="11" ry="3" fill="#071216" opacity=".28"/>
  <g className="rover-legs" fill="#486168" stroke="#1b3037" strokeWidth="1.2"><rect x="10" y="26" width="5.5" height="8" rx="2"/><rect x="19" y="26" width="5.5" height="8" rx="2"/></g>
  <rect x="7" y="16" width="20" height="13" rx="5" fill="currentColor" stroke="#223b42" strokeWidth="1.5"/>
  <path d="M7 20 3 24m24-4 4 4" stroke="#dbe9e3" strokeWidth="2.4" strokeLinecap="round"/>
  <rect x="8" y="3" width="18" height="15" rx="5" fill="#e1ede7" stroke="#20363d" strokeWidth="1.5"/>
  <rect x="11" y="7" width="12" height="7" rx="2.5" fill="#243b43"/>
  <circle cx="14" cy="10.5" r="1.5" fill="currentColor"/><circle cx="20" cy="10.5" r="1.5" fill="currentColor"/>
  <path d="M17 3V0" stroke="currentColor" strokeWidth="1.5"/><circle cx="17" cy="0.8" r="1.2" fill="currentColor"/>
  <rect x="13" y="20" width="8" height="3" rx="1.5" fill="#e1ede7" opacity=".85"/>
 </svg>;
}
function useOfficeRoutes(ref:React.RefObject<HTMLDivElement|null>){
 const [walks,setWalks]=useState<Walk[]>([]);
 useEffect(()=>{
  const floor=ref.current;if(!floor)return;let raf=0;
  const measure=()=>{const origin=(floor.querySelector('.office-walkers')||floor).getBoundingClientRect();const room=(id:string)=>floor.querySelector<HTMLElement>('[data-room="'+id+'"]');
   const halls=[...floor.querySelectorAll<HTMLElement>('.office-hall')].filter(el=>el.getBoundingClientRect().height>0).map(el=>el.getBoundingClientRect());
   const station=(id:string)=>{const a=room(id);if(!a)return null;const box=a.getBoundingClientRect(),desk=a.querySelector('.office-desk')?.getBoundingClientRect();const hall=halls.find(h=>h.top>=box.bottom-3);if(!hall||!desk)return null;return {x:box.left+box.width/2-origin.left,y:Math.min(desk.bottom-10,box.bottom-15)-origin.top,hallY:hall.top+hall.height/2-origin.top};};
   setWalks(routes.flatMap((r,i)=>{const a=station(r.from),b=station(r.to);if(!a||!b)return [];
    const lane=i%2===0?14+2*(i%3):origin.width-14-2*(i%3);
    const ya=a.hallY+(i%3-1)*3,yb=b.hallY+(i%3-1)*3;
    const points=[{x:a.x,y:a.y},{x:a.x,y:ya},...(Math.abs(ya-yb)<2?[]:[{x:lane,y:ya},{x:lane,y:yb}]),{x:b.x,y:yb},{x:b.x,y:b.y}];
    return [{id:r.from+'-'+r.to,path:roundTrip(points),color:r.color,duration:r.duration,delay:r.delay}];
   }));
  };
  const schedule=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(measure)};
  const observer=new ResizeObserver(schedule);observer.observe(floor);floor.querySelectorAll('.office-room').forEach(el=>observer.observe(el));schedule();
  return()=>{observer.disconnect();cancelAnimationFrame(raf)};
 },[ref]);
 return walks;
}
export default function CompanyOffice(){
 const [lang,setLang]=useState<Lang>('en'),[theme,setTheme]=useState<Theme>('dark'),[selected,setSelected]=useState('engineering'),[roleIndex,setRoleIndex]=useState(0),[view,setView]=useState<'office'|'network'>('office'),[campusPage,setCampusPage]=useState<'inside'|'commute'|'tour'>('inside'),[paused,setPaused]=useState(false),[reduced,setReduced]=useState(false),[ready,setReady]=useState(false),[mobileTab,setMobileTab]=useState<CompanyMobileTab>('office'),[compactMobile,setCompactMobile]=useState(false);

 useEffect(()=>{const media=window.matchMedia('(prefers-reduced-motion: reduce)');const sync=()=>setReduced(media.matches);sync();media.addEventListener('change',sync);setPaused(readPreference('office-motion')==='paused');return()=>media.removeEventListener('change',sync)},[]);
 useEffect(()=>{const mq=window.matchMedia('(max-width:768px)');const sync=()=>{setCompactMobile(mq.matches);if(!mq.matches)setMobileTab('office')};sync();mq.addEventListener('change',sync);return()=>mq.removeEventListener('change',sync)},[]);useEffect(()=>{if(!compactMobile)setMobileTab(view)},[view,compactMobile]);const navigateMobile=(tab:CompanyMobileTab)=>{setMobileTab(tab);if(tab==='office'||tab==='network'){setView(tab);setCampusPage('inside')}if(typeof window!=='undefined')window.scrollTo({top:0,behavior:'auto'})};const motion=!ready||paused||reduced?'paused':'running';const sceneMotion=compactMobile&&(mobileTab==='schedule'||mobileTab==='team')?'paused':motion;const clock=useCompanySchedule(undefined,true);useEffect(()=>{if(paused||reduced)clock.setPlaying(false)},[paused,reduced]);
 const toggleMotion=()=>{if(reduced)return;setPaused(v=>{writePreference('office-motion',v?'running':'paused');return !v})};
 useEffect(()=>{const p=new URLSearchParams(location.search);const l=p.get('lang')||readPreference('language'),t=p.get('theme')||readPreference('theme');setLang(l==='fa'?'fa':'en');setTheme(t==='light'?'light':'dark');setReady(true)},[]);
 useEffect(()=>{if(!ready)return;const root=document.documentElement;root.lang=lang;root.dir=lang==='fa'?'rtl':'ltr';root.dataset.officeTheme=theme;delete root.dataset.officePending;root.style.colorScheme=theme;document.title=lang==='fa'?'دفتر عملیات هوش مصنوعی | محمدرضا هلاکو':'AI Operations Office | MohammadReza Halakoo';writePreference('language',lang);writePreference('theme',theme)},[ready,lang,theme]);
 const tr=(en:string,fa:string)=>lang==='fa'?fa:en;
 const label=(v:{en:string;fa:string})=>v[lang]; const dept=departments.find(d=>d.id===selected)!;const events=snapshot.events.filter(e=>e.department===selected);const specialists=specialistsFor(selected);const selectedSpecialist=specialists[Math.min(roleIndex,specialists.length-1)];
 return <main className="company-office" id="main" data-motion={motion} data-mobile-tab={mobileTab} aria-label={tr('AI Operations Office','دفتر عملیات هوش مصنوعی')} dir={lang==='fa'?'rtl':'ltr'} lang={lang}>
 <header className="office-header"><a href="../../#work" className="office-home"><span aria-hidden="true">←</span> {tr('Portfolio / Work','پورتفولیو / پروژه‌ها')}</a><span className="office-mobile-title">{tr('My Company','شرکت من')}</span><div className="office-controls"><button type="button" className="office-button" onClick={()=>setLang(lang==='en'?'fa':'en')} aria-label={tr('FA — Switch to Persian','EN — تغییر به انگلیسی')}>{lang==='fa'?'EN':'FA'}</button><button type="button" className="office-button" onClick={()=>setTheme(theme==='dark'?'light':'dark')} aria-label={tr('Toggle theme','تغییر پوسته')}>{theme==='dark'?'☼':'☾'}</button></div></header>
 <section className="office-intro"><div><p className="office-eyebrow">{tr('MY COMPANY / PUBLIC PORTFOLIO','شرکت من / پورتفولیو عمومی')}</p><h1>{tr('AI Operations Office','دفتر عملیات هوش مصنوعی')}</h1><p>{tr('Explore 16 departments, 13 facilities and 48 specialist roles.','۱۶ دپارتمان، ۱۳ فضای خدماتی و ۴۸ نقش تخصصی.')}</p></div><div className="office-status"><span className="office-badge">{tr('HISTORICAL EVIDENCE','شواهد تاریخی')}</span><strong>{snapshot.asOf}</strong><small>{tr('Live agent status unknown','وضعیت زنده ایجنت‌ها نامعلوم')}</small></div></section>
 <div className="office-notice"><span aria-hidden="true">ⓘ</span><p>{tr('The workday and robot motions are illustrative. Live agent status is unknown.','روز کاری و حرکت ربات‌ها نمایشی است؛ وضعیت زنده ایجنت‌ها نامعلوم است.')}</p></div>
 <div className="office-grid"><section className="office-map-panel" aria-label={tr('Department floor plan','نقشه بخش‌ها')}><div className="office-panel-head"><div><h2>{tr('Operations floor','طبقه عملیات')}</h2><p>{tr('Inspect a character, desk or room.','شخصیت، میز یا اتاق را انتخاب کن.')}</p></div><CompanyAmbience lang={lang}/><button type="button" className="office-button office-motion-control" disabled={reduced} aria-pressed={motion==='paused'} aria-label={reduced?tr('Reduced motion enabled','حرکت کاهش‌یافته فعال است'):paused?tr('Resume office motion','ادامه حرکت دفتر'):tr('Pause office motion','توقف حرکت دفتر')} title={paused?tr('Resume motion','ادامه حرکت'):tr('Pause motion','توقف حرکت')} onClick={toggleMotion}><span aria-hidden="true">{motion==='paused'?'▶':'Ⅱ'}</span></button></div><div className="office-schedule-quick" data-phase={clock.phase.id}><div className="office-schedule-quick-time"><time dir="ltr">{formatScheduleTime(clock.minute)}</time><span>{tr('Sample time','زمان نمونه')}</span></div><strong>{tr(clock.phase.titleEn,clock.phase.titleFa)}</strong><button type="button" className="office-button office-campus-jump" data-campus-jump aria-pressed={campusPage!=='inside'} aria-label={campusPage==='inside'?tr('Campus: neighborhood and bus','شهرک و سرویس'):tr('Office: back to office','بازگشت به دفتر')} onClick={()=>{setView('office');setMobileTab('office');setCampusPage(v=>v==='inside'?'commute':'inside')}}>{campusPage==='inside'?tr('Campus','شهرک'):tr('Office','دفتر')}</button><button type="button" className="office-button office-schedule-jump" onClick={()=>compactMobile?navigateMobile('schedule'):document.getElementById('office-day-schedule')?.scrollIntoView({behavior:'auto',block:'start'})}>{tr('Schedule','برنامه روز')}</button></div><div className="office-view-toggle" role="group" aria-label={tr('Office view','نمای دفتر')}><button type="button" className="office-button" aria-pressed={view==='office'} onClick={()=>{setView('office');setCampusPage('inside')}}>{tr('3D office','دفتر سه‌بعدی')}</button><button type="button" className="office-button" aria-pressed={view==='network'} onClick={()=>{setView('network');setCampusPage('inside')}}>{tr('Coordination network','شبکه هماهنگی')}</button></div>{view==='office'&&campusPage!=='inside'?<section className="office-exterior" aria-label={tr('Illustrative campus life','زندگی نمایشی شهرک')} data-campus-page={campusPage}><div className="office-campus-tabs" role="group" aria-label={tr('Campus activities','فعالیت‌های شهرک')}><button type="button" className="office-button" aria-pressed={campusPage==='commute'} data-campus-tab="commute" onClick={()=>setCampusPage('commute')}>{tr('Neighborhood & shuttle','محله و سرویس')}</button><button type="button" className="office-button" aria-pressed={campusPage==='tour'} data-campus-tab="tour" onClick={()=>setCampusPage('tour')}>{tr('Monthly tour','سفر ماهانه')}</button></div>{campusPage==='commute'?<CompanyCommute minute={clock.minute} lang={lang} motion={sceneMotion} theme={theme} playing={clock.playing} onSeek={minute=>{clock.setMinute(minute);if(sceneMotion==='running')clock.setPlaying(true)}}/>:<CompanyMonthlyTour lang={lang} motion={sceneMotion}/>}</section>:view==='office'?<CompanyImmersiveFloor departments={departments} selected={selected} onSelect={id=>{setSelected(id);setRoleIndex(0)}} lang={lang} motion={sceneMotion} theme={theme} schedule={{minute:clock.minute,phase:clock.phase.id,destination:clock.phase.destination}}/>:<CompanyAgentNetwork departments={departments} selected={selected} onSelect={id=>{setSelected(id);setRoleIndex(0)}} lang={lang} motion={sceneMotion}/>}<div id="office-day-schedule"><CompanySchedulePanel {...clock} lang={lang} motionEnabled={motion==='running'}/></div></section>
 <aside id="office-selected-detail" className={'office-detail '+dept.color} aria-live="polite"><div className="office-panel-head"><div><p className="office-eyebrow">{tr('DEPARTMENT','بخش')} / {dept.code}</p><h2>{tr(dept.en,dept.fa)}</h2><p>{tr(dept.missionEn,dept.missionFa)}</p></div><span className="office-badge">{tr('HISTORICAL','تاریخی')}</span></div><div className="office-detail-meta"><div><small>{tr('Operational status','وضعیت عملیات')}</small><strong>{tr('Unknown','نامعلوم')}</strong></div><div><small>{tr('Release receipts','رسیدهای انتشار')}</small><strong>{events.length}</strong></div></div><CompanyPersonaDirectory lang={lang} onSelect={(id,index)=>{setSelected(id);setRoleIndex(index)}}/><section className="office-workshop" aria-label={tr('Illustrative department workshop','کارگاه نمایشی بخش')}><div className="workshop-head"><div><h3>{tr('Specialist workshop','کارگاه متخصصان')}</h3><p>{tr('Illustrative robot names and roles; not real staff or live workloads.','نام و نقش ربات‌های نمایشی؛ نه کارکنان واقعی یا فعالیت زنده.')}</p></div><span className="office-badge">{tr('ILLUSTRATIVE','نمایشی')}</span></div><div className="workshop-stations">{specialists.map((role,index)=><button type="button" className="workshop-role" key={role.id} aria-pressed={index===roleIndex} data-role={role.id} onClick={()=>setRoleIndex(index)}><SpecialistStation role={role} index={index} persona={personaFor(dept.id,role.id)}/><strong className="persona-name">{personaName(personaFor(dept.id,role.id),lang)}</strong><span>{tr(role.en,role.fa)}</span></button>)}</div>{selectedSpecialist&&<div className="workshop-responsibility"><span className="office-eyebrow">{tr('ROLE RESPONSIBILITY','مسئولیت نقش')}</span><h4 data-persona-name>{personaName(personaFor(dept.id,selectedSpecialist.id),lang)}</h4><small className="persona-subtitle">{tr(selectedSpecialist.en,selectedSpecialist.fa)}{groupLabel(personaFor(dept.id,selectedSpecialist.id),lang)&&' · '+groupLabel(personaFor(dept.id,selectedSpecialist.id),lang)}</small><p>{taskVoiceForRole(dept.id,selectedSpecialist.id,lang)}</p><div className="office-role-tool-badges" aria-label={tr('Illustrative tools','ابزارهای نمونه')}>{toolsForRole(dept.id,selectedSpecialist.id).map(tool=><span className="office-role-tool" key={tool.id}>{tool.logo?<img src={tool.logo} alt="" width="18" height="18" decoding="async"/>:<span aria-hidden="true" className="office-role-tool-mark" style={{color:tool.color}}>{tool.mark}</span>}{tool.label}</span>)}</div><small>{tr('Reference tools, not activity verification.','ابزارهای مرجع؛ نه تأیید اجرای زنده.')}</small></div>}</section><CompanyDailyEvidence lang={lang} asOf={snapshot.asOf} events={snapshot.events} departments={departments} onSelectDepartment={id=>{setSelected(id);setRoleIndex(0)}}/><CompanyCommandEvidence lang={lang} asOf={snapshot.asOf} events={snapshot.events} departments={departments} selectedDepartment={selected} selectedRole={selectedSpecialist ? {fa:selectedSpecialist.fa,en:selectedSpecialist.en} : undefined} onSelectDepartment={id=>{setSelected(id);setRoleIndex(0)}}/></aside></div>
 <CompanyMobileDock tab={mobileTab} lang={lang} onTab={navigateMobile}/><footer className="office-footer"><span>{tr('Halakoo AI portfolio · concept view','پورتفولیو هوش مصنوعی هلاکو · نمای مفهومی')}</span><a href="../../#work">{tr('Back to Work','بازگشت به پروژه‌ها')} ↗</a></footer>
 </main>
}

