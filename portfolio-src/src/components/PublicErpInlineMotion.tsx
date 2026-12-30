import {useEffect,useRef,useState} from 'react';
import {type PublicReplayId} from './PublicErpReplay';
type Lang='fa'|'en';
export function PublicErpInlineMotion({id,lang,paused,onOpen}:{id:PublicReplayId;lang:Lang;paused:boolean;onOpen:()=>void}){
 const ref=useRef<HTMLElement>(null),[visible,setVisible]=useState(false),[active,setActive]=useState(true);
 const fa=lang==='fa',t=(a:string,b:string)=>fa?a:b,stock=id==='erp-7';
 useEffect(()=>{const el=ref.current;if(!el)return;const observe=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting));observe.observe(el);const change=()=>setActive(!document.hidden);change();document.addEventListener('visibilitychange',change);return()=>{observe.disconnect();document.removeEventListener('visibilitychange',change)}},[]);
 return <figure ref={ref} className="erp-inline-scene" data-scene={id} data-running={!paused&&visible&&active?'yes':'no'}>
 <svg viewBox="0 0 320 100" aria-hidden="true" focusable="false" className="erp-inline-art" style={{direction:"ltr"}}>
 {stock?<><rect x="99" y="12" width="122" height="62" rx="8" className="inline-shell"/><path d="M105 32H215M105 51H215" className="inline-line"/>
 {Array.from({length:5},(_,i)=><rect key={i} x={111+(i%3)*34} y={16+Math.floor(i/3)*19} width="25" height="15" rx="3" className="inline-stock"/>)}
 {[0,1,2,3].map(i=><g key={i} transform={'translate('+ (111+((i+5)%3)*34)+' '+(16+Math.floor((i+5)/3)*19)+')'}><rect width="25" height="15" rx="3" className={'inline-receipt receipt-'+i}/></g>)}
 <path d="M14 37H90M230 37H306" className="inline-track"/><path d="M81 30L91 37 81 44M297 30L307 37 297 44" className="inline-arrow"/><rect x="22" y="24" width="29" height="26" rx="4" className="inline-token inbound"/><rect x="245" y="24" width="29" height="26" rx="4" className="inline-token outbound"/>
 <text x="34" y="67" textAnchor="middle" className="inline-label">+4</text><text x="281" y="67" textAnchor="middle" className="inline-label">−3</text><text x="160" y="91" textAnchor="middle" className="inline-number">5 + 4 − 3 = 6</text>
 </>:<><circle cx="42" cy="38" r="25" className="inline-shell"/><circle cx="42" cy="38" r="18" className="inline-clock-ring"/><path d="M42 38V23M42 38L51 44" className="inline-clock-hand"/><circle cx="42" cy="38" r="2.5" className="inline-stock"/>
 {Array.from({length:8},(_,i)=><rect key={i} x={83+i*28} y="20" width="23" height="36" rx="4" className={i<6?'inline-hour':'inline-hour lost-hour'}/>)}
 <path d="M83 64H303" className="inline-track"/><text x="193" y="86" textAnchor="middle" className="inline-number">8h − 2h = 6h</text></>}
 </svg>
 <figcaption><strong>{stock?t('جریان موجودی:','Stock flow:'):t('زمان قابل استفاده:','Usable time:')} <bdi dir="ltr">{stock?t('۵ + ۴ − ۳ = ۶','5 + 4 − 3 = 6'):t('۸ − ۲ = ۶','8 − 2 = 6')}</bdi>{stock?'':t(' ساعت',' hours')}</strong><span>{stock?t('ورود و خروج، مانده را تغییر می‌دهد.','Receipts and issues change stock balance.'):t('زمان قابل استفاده، ظرفیت قطعی تولید نیست.','Usable time is not guaranteed output.')}</span></figcaption>
 <button className="story-launch inline-replay-link" aria-label={stock?t('بازپخش مرحله‌ای جریان موجودی','Step-by-step replay of stock flow'):t('بازپخش مرحله‌ای ظرفیت زمانی','Step-by-step replay of usable time')} onClick={onOpen}>{t('بازپخش مرحله‌ای','Step-by-step replay')} <span aria-hidden="true">↗</span></button>
 </figure>
}
export function ErpMotionToggle({lang,paused,onChange}:{lang:Lang;paused:boolean;onChange:()=>void}){return <button className="erp-motion-toggle" type="button" aria-pressed={paused} onClick={onChange}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">{paused?<path d="M8 5L19 12 8 19Z"/>:<path d="M9 5V19M15 5V19"/>}</svg><span>{lang==='fa'?'توقف موشن خودکار':'Pause automatic motion'}</span></button>}
