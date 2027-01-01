import {useId} from 'react';
import {clampScheduleMinute,formatScheduleTime,scheduleAt,schedulePhaseStep,SCHEDULE_START,SCHEDULE_END,SCHEDULE_PHASES,SCHEDULE_SPEEDS,type SchedulePhase,type ScheduleSpeed} from './company-schedule';
import {SchedulePulse,useSchedulePhaseMotion} from './CompanyScheduleMotion';

export type CompanySchedulePanelProps={
 minute:number;setMinute:(value:number)=>void;playing:boolean;setPlaying:(value:boolean)=>void;lang:'fa'|'en';phase?:SchedulePhase;
 speed?:ScheduleSpeed;setSpeed?:(value:ScheduleSpeed)=>void;reduced?:boolean;motionEnabled?:boolean;
};
const icons:Record<string,string>={home:'•',meeting:'◇',recreation:'♧',reflection:'◒',hr:'◎',rest:'☾',webinar:'▣',pantry:'♨',security:'⬡',cafeteria:'◉'};
export default function CompanySchedulePanel({minute,setMinute,playing,setPlaying,lang,speed=1,setSpeed,reduced=false,motionEnabled=true}:CompanySchedulePanelProps){
 const labelId=useId(),scrubberId=useId(),speedId=useId(),active=scheduleAt(minute);const phaseRef=useSchedulePhaseMotion(active.id,motionEnabled&&!reduced);
 const fa=lang==='fa',tr=(en:string,faText:string)=>fa?faText:en;
 const label=(p:SchedulePhase)=>fa?p.titleFa:p.titleEn;
 const previous=schedulePhaseStep(minute,-1),next=schedulePhaseStep(minute,1);
 function go(p:SchedulePhase){setMinute(p.start);setPlaying(false)}
 return <section className="company-schedule" aria-labelledby={labelId} lang={lang} dir={fa?'rtl':'ltr'}>
  <header className="schedule-heading"><div><div className="schedule-eyebrow"><SchedulePulse active={playing&&motionEnabled&&!reduced}/>{tr('Illustrative Tehran workday','روز کاری نمایشی تهران')}</div><h2 id={labelId}>{tr('Daily rhythm','ریتم روزانه')}</h2></div><div className="schedule-time"><time dir="ltr">{formatScheduleTime(minute)}</time><span>{tr('Simulation','شبیه‌سازی')}</span></div></header>
  <div className="schedule-main"><div ref={phaseRef} className="schedule-phase" aria-live={playing?'off':'polite'}><div className="schedule-icon" aria-hidden="true">{icons[active.destination]??'•'}</div><div><h3>{label(active)}</h3><span dir="ltr" className="schedule-phase-time">{formatScheduleTime(active.start)} – {formatScheduleTime(active.end)}</span><p>{fa?active.descriptionFa:active.descriptionEn}</p></div></div>
  <div className="schedule-controls" role="group" aria-label={tr('Simulation controls','کنترل شبیه‌سازی')}><button type="button" className="schedule-control" onClick={()=>go(previous)} aria-label={tr('Previous phase','مرحله قبلی')} title={label(previous)}><span aria-hidden="true">{fa?'→':'←'}</span></button><button type="button" className="schedule-control schedule-primary" onClick={()=>setPlaying(!playing)} disabled={reduced} aria-pressed={playing} aria-label={playing?tr('Pause day simulation','توقف شبیه‌سازی روز'):tr('Play day simulation','پخش شبیه‌سازی روز')}><span aria-hidden="true">{playing?'Ⅱ':'▶'}</span><span>{playing?tr('Pause','توقف'):tr('Play','پخش')}</span></button><button type="button" className="schedule-control" onClick={()=>go(next)} aria-label={tr('Next phase','مرحله بعدی')} title={label(next)}><span aria-hidden="true">{fa?'←':'→'}</span></button>{setSpeed&&<label className="schedule-speed"><span className="schedule-visually-hidden" id={speedId}>{tr('Simulation speed','سرعت شبیه‌سازی')}</span><select aria-labelledby={speedId} dir="ltr" value={speed} onChange={event=>setSpeed(Number(event.target.value) as ScheduleSpeed)} disabled={reduced}>{SCHEDULE_SPEEDS.map(n=><option key={n} value={n}>{n}×</option>)}</select></label>}</div></div>
  <div className="schedule-scrub"><div className="schedule-track" aria-hidden="true">{SCHEDULE_PHASES.map((p,i)=><span key={p.id} className={p.id===active.id?'is-current':''} data-step={i%4} style={{flex:p.end-p.start}}/>)}</div><label className="schedule-visually-hidden" htmlFor={scrubberId}>{tr('Select illustrative time','انتخاب زمان نمایشی')}</label><input id={scrubberId} type="range" dir="ltr" min={SCHEDULE_START} max={SCHEDULE_END-1} step={1} value={clampScheduleMinute(minute)} aria-valuetext={formatScheduleTime(minute)} onChange={event=>{setPlaying(false);setMinute(Number(event.target.value))}}/><div className="schedule-hours" aria-hidden="true" dir="ltr"><span>08:00</span><span>10:00</span><span>12:00</span><span>14:00</span><span>16:00</span><span>18:00</span></div></div>
  <div className="schedule-next"><span>{tr('Next','بعدی')}: <b>{label(next)}</b></span><time dir="ltr">{formatScheduleTime(next.start)}</time></div>
  <p className="schedule-footnote">{reduced?tr('Reduced motion: autoplay is disabled. Choose a time or phase manually.','حرکت کاهش‌یافته: پخش خودکار غیرفعال است؛ زمان یا مرحله را دستی انتخاب کن.'):tr('Sample schedule · 1× = 2 simulated minutes/sec. Not real attendance or prayer times.','برنامه نمونه · ۱× = ۲ دقیقهٔ نمایشی در ثانیه؛ نه حضور یا اوقات شرعی واقعی.')}</p>
 </section>;
}
export {CompanySchedulePanel};
