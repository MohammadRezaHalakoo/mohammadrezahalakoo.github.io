export type TourLang='fa'|'en';
export type Destination=Readonly<{id:string;fa:string;en:string;noteFa:string;noteEn:string;palette:[string,string,string,string]}>;
export const TOUR_DESTINATIONS:readonly Destination[]=[
{id:'isfahan',fa:'اصفهان',en:'Isfahan',noteFa:'پل‌های تاریخی، باغ و مسیر طبیعت',noteEn:'Historic bridges, gardens and nature',palette:['#c9dded','#ffbd82','#54786d','#db9c63']},
{id:'mashhad',fa:'مشهد',en:'Mashhad',noteFa:'مسیر فرهنگی و دامنه‌های کوهستان',noteEn:'Cultural route and mountain foothills',palette:['#bacce6','#f4e3b4','#607f88','#d9af66']},
{id:'kerman',fa:'کرمان',en:'Kerman',noteFa:'چشم‌انداز کویر و معماری خشتی',noteEn:'Desert landscapes and earthen architecture',palette:['#e8c1ad','#fce0a7','#a87866','#c68548']},
{id:'shiraz',fa:'شیراز',en:'Shiraz',noteFa:'باغ ایرانی و میراث فرهنگی',noteEn:'Persian gardens and cultural heritage',palette:['#c3d6c6','#ffe2b1','#6b996e','#b68e59']},
{id:'gilan',fa:'گیلان',en:'Gilan',noteFa:'جنگل و طبیعت سرسبز شمال',noteEn:'Forests and green northern scenery',palette:['#bdd7d7','#dfedc8','#5a8b6b','#87a66e']},
{id:'yazd',fa:'یزد',en:'Yazd',noteFa:'بادگیرها و افق کویری',noteEn:'Windcatchers and desert horizons',palette:['#d9b7a4','#f8d7a4','#aa836e','#c69b6b']},
];
const BASE_YEAR=2027;
export const DEFAULT_TOUR_DATE='2027-01-21';
export function monthAt(date:string=DEFAULT_TOUR_DATE,offset=0){
 const parts=/^(\d{4})-(0[1-9]|1[0-2])(?:-\d{2})?$/.exec(date);
 const year=parts?Number(parts[1]):BASE_YEAR,month=parts?Number(parts[2]):1;
 const bounded=Number.isFinite(offset)?Math.max(-120,Math.min(120,Math.trunc(offset))):0;
 const index=year*12+month-1+bounded,y=Math.floor(index/12),m=(index%12+12)%12+1;
 const cycle=((index-BASE_YEAR*12)%TOUR_DESTINATIONS.length+TOUR_DESTINATIONS.length)%TOUR_DESTINATIONS.length;
 return {year:y,month:m,date:String(y).padStart(4,'0')+'-'+String(m).padStart(2,'0')+'-21',destination:TOUR_DESTINATIONS[cycle]};
}
