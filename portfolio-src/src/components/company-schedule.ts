export type ScheduleDestination = 'home'|'meeting'|'recreation'|'reflection'|'hr'|'facilities-women'|'facilities-men'|'rest'|'webinar'|'pantry'|'security'|'cafeteria'|'management'|'infra';
export type SchedulePhase = Readonly<{
 id:string; titleFa:string; titleEn:string; start:number; end:number; destination:ScheduleDestination; descriptionFa:string; descriptionEn:string;
}>;
export const SCHEDULE_START=8*60;
export const SCHEDULE_END=18*60;
export const DEFAULT_SCHEDULE_MINUTE=8*60+30;
export const SCHEDULE_SPEEDS=[1,2,4] as const;
export type ScheduleSpeed=(typeof SCHEDULE_SPEEDS)[number];
const phase=(id:string,titleFa:string,titleEn:string,start:number,end:number,destination:ScheduleDestination,descriptionFa:string,descriptionEn:string):SchedulePhase=>Object.freeze({id,titleFa,titleEn,start,end,destination,descriptionFa,descriptionEn});
export const SCHEDULE_PHASES:readonly SchedulePhase[]=Object.freeze([
 phase('arrival','ورود و پذیرش','Arrival & reception',480,505,'security','ورود نمایشی و کنترل دسترسی عمومی؛ نه حضور واقعی.','Illustrative arrival and access protocol; not real attendance.'),
 phase('work-am','کار تخصصی صبح','Morning focus',505,600,'home','متخصصان نمایشی، کار تیمی و ابزارهای نقش خود را نشان می‌دهند.','Illustrative specialists demonstrate their role and tools.'),
 phase('standup','جلسه هماهنگی','Team stand-up',600,625,'meeting','هماهنگ‌کننده و نمایندگان بخش‌ها اولویت‌ها را مرور می‌کنند.','A coordinator and department delegates review priorities.'),
 phase('break','وقفه و نوشیدنی','Pantry break',625,640,'pantry','زمان کوتاه نوشیدنی و تجدید انرژی.','A brief beverage and recharge break.'),
 phase('focus-am','تمرکز پیش از ظهر','Focus block',640,715,'home','ادامه کارهای نمونه و بررسی خروجی‌ها.','Continue illustrative tasks and review outputs.'),
 phase('reflection','نماز و تأمل','Prayer & reflection',715,740,'reflection','زمان نمونه برای نماز، تأمل یا سکوت؛ اوقات شرعی واقعی نیست.','Sample interval for prayer, reflection or quiet; not actual prayer times.'),
 phase('lunch','ناهار و غذا','Lunch',740,780,'cafeteria','صرف غذا و معاشرت در سالن غذاخوری.','A meal and social break in the cafeteria.'),
 phase('rest','استراحت کوتاه','Quiet rest',780,795,'rest','استراحت آرام و دور از میز کار.','Quiet recovery away from workstations.'),
 phase('work-pm','کار تخصصی عصر','Afternoon focus',795,855,'home','بازگشت به وظایف و ساخت نمونه‌های کاری.','Return to role-based illustrative work.'),
 phase('webinar','وبینار و یادگیری','Webinar & learning',855,900,'webinar','جلسه آموزشی و تبادل دانش به‌صورت نمایشی.','Illustrative knowledge-sharing and learning session.'),
 phase('hr','منابع انسانی و پشتیبانی','HR & people support',900,930,'hr','زمان نمونه برای هماهنگی منابع انسانی و پشتیبانی؛ نه رخداد واقعی کارکنان.','Sample HR and people-support interval, not a personnel event.'),
 phase('recreation','تفریح و بازی','Recreation',930,945,'recreation','وقفه اختیاری برای بازی و تعامل گروهی.','An optional playful, social break.'),
 phase('review-work','مرور کار و کیفیت','Work & quality review',945,975,'home','بازبینی نمونه خروجی و کنترل کیفیت.','Review illustrative outputs and quality checks.'),
 phase('operations-review','پایش چرخه عملیات','Operations review',975,1000,'infra','مرور نمونه ساخت، تست، انتشار و پایش در آزمایشگاه زیرساخت.','Illustrative build, test, deploy and observation review.'),
 phase('review','جلسه جمع‌بندی','Daily review',1000,1025,'meeting','جلسه نمونه برای هماهنگی پایان روز.','Illustrative end-of-day coordination.'),
 phase('management-wrap','مرور مدیریت','Management review',1025,1050,'management','مرور اولویت‌ها و شواهد نمونه در اتاق مدیریت.','Illustrative priority and evidence review in the management suite.'),
 phase('close','پایان روز کاری','Day close',1050,1080,'home','جمع‌بندی وظایف، ذخیره نمونه و پایان روز نمایشی.','Wrap up illustrative tasks and close the simulated day.'),
]);
const span=SCHEDULE_END-SCHEDULE_START;
export function normalizeScheduleMinute(minute:number):number{
 if(!Number.isFinite(minute)) return DEFAULT_SCHEDULE_MINUTE;
 return SCHEDULE_START+((minute-SCHEDULE_START)%span+span)%span;
}
export function clampScheduleMinute(minute:number):number{
 if(!Number.isFinite(minute))return DEFAULT_SCHEDULE_MINUTE;
 return Math.min(SCHEDULE_END-1,Math.max(SCHEDULE_START,Math.floor(minute)));
}
export function scheduleAt(minute:number):SchedulePhase{
 const n=normalizeScheduleMinute(minute);
 return SCHEDULE_PHASES.find(p=>p.start<=n&&n<p.end)??SCHEDULE_PHASES[0];
}
export function schedulePhaseIndex(minute:number):number{
 return SCHEDULE_PHASES.indexOf(scheduleAt(minute));
}
export function schedulePhaseStep(minute:number,direction:-1|1):SchedulePhase{
 const n=SCHEDULE_PHASES.length;
 return SCHEDULE_PHASES[(schedulePhaseIndex(minute)+direction+n)%n];
}
export function formatScheduleTime(minute:number):string{
 const n=Math.max(0,Math.floor(Number.isFinite(minute)?minute:DEFAULT_SCHEDULE_MINUTE));
 return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
}
/** 1× advances two illustrative minutes per wall-clock second; no actual clock or prayer service. */
export function advanceSchedule(minute:number,elapsedMs:number,speed:ScheduleSpeed=1):number{
 const dt=Number.isFinite(elapsedMs)?Math.max(0,elapsedMs):0;
 const safeSpeed=SCHEDULE_SPEEDS.includes(speed)?speed:1;
 return normalizeScheduleMinute(normalizeScheduleMinute(minute)+dt*.002*safeSpeed);
}
