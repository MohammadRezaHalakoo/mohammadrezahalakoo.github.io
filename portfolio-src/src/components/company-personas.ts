// Names are fictional display identities for robots, never staff records or likenesses.
export type PersonaStyle='soft'|'visor'|'neutral'|'lead';
export type Persona={fa:string;en:string;style:PersonaStyle;accent:string;group:string};
export const personas:Record<string,Persona>={
  "engineering:architect": {
    "fa": "محمد خرسند",
    "en": "Mohammad Khorsand",
    "style": "lead",
    "accent": "#71c4b1",
    "group": "engineering"
  },
  "engineering:integrator": {
    "fa": "سینا سری",
    "en": "Sina Sari",
    "style": "neutral",
    "accent": "#e9aa82",
    "group": "product"
  },
  "engineering:reviewer": {
    "fa": "محمد دباغ",
    "en": "Mohammad Dabbagh",
    "style": "neutral",
    "accent": "#9fbaf0",
    "group": "product"
  },
  "vision:layout": {
    "fa": "آوا",
    "en": "Ava",
    "style": "soft",
    "accent": "#d8a2d9",
    "group": "vision"
  },
  "vision:recognition": {
    "fa": "نیما",
    "en": "Nima",
    "style": "visor",
    "accent": "#f5d08d",
    "group": "vision"
  },
  "vision:vision-eval": {
    "fa": "هانیه",
    "en": "Hanieh",
    "style": "soft",
    "accent": "#82c7da",
    "group": "vision"
  },
  "speech:streaming": {
    "fa": "پارسا",
    "en": "Parsa",
    "style": "visor",
    "accent": "#71c4b1",
    "group": "speech"
  },
  "speech:diarization": {
    "fa": "نوشین گودرزی",
    "en": "Noushin Goodarzi",
    "style": "soft",
    "accent": "#e9aa82",
    "group": "speech"
  },
  "speech:language": {
    "fa": "آرمان",
    "en": "Arman",
    "style": "neutral",
    "accent": "#9fbaf0",
    "group": "speech"
  },
  "research:market-data": {
    "fa": "کیان",
    "en": "Kian",
    "style": "visor",
    "accent": "#d8a2d9",
    "group": "trade"
  },
  "research:backtest": {
    "fa": "مرتضی رجبی",
    "en": "Morteza Rajabi",
    "style": "lead",
    "accent": "#f5d08d",
    "group": "trade-lead"
  },
  "research:risk": {
    "fa": "شایان",
    "en": "Shayan",
    "style": "neutral",
    "accent": "#82c7da",
    "group": "trade"
  },
  "learning:curriculum": {
    "fa": "مریم",
    "en": "Maryam",
    "style": "soft",
    "accent": "#71c4b1",
    "group": "learning"
  },
  "learning:learning-motion": {
    "fa": "رادین",
    "en": "Radin",
    "style": "neutral",
    "accent": "#e9aa82",
    "group": "learning"
  },
  "learning:assessment": {
    "fa": "نازنین",
    "en": "Nazanin",
    "style": "soft",
    "accent": "#9fbaf0",
    "group": "learning"
  },
  "quality:browser-qa": {
    "fa": "سارا دادمرزی",
    "en": "Sara Dadmarzi",
    "style": "soft",
    "accent": "#d8a2d9",
    "group": "people"
  },
  "quality:a11y": {
    "fa": "مهشید یارعلی",
    "en": "Mahshid Yarali",
    "style": "soft",
    "accent": "#f5d08d",
    "group": "product"
  },
  "quality:release": {
    "fa": "میلاد اسماعیلیان",
    "en": "Milad Esmaeilian",
    "style": "visor",
    "accent": "#82c7da",
    "group": "quality"
  },
  "infra:atlas-curator": {
    "fa": "یاور ساوالانپور",
    "en": "Yavar Savalanpour",
    "style": "visor",
    "accent": "#71c4b1",
    "group": "database"
  },
  "infra:ops": {
    "fa": "محمدرضا داورزنی",
    "en": "Mohammadreza Davarzani",
    "style": "lead",
    "accent": "#e9aa82",
    "group": "devops"
  },
  "infra:runtime": {
    "fa": "امیرحسین افتخاری کنزرکی",
    "en": "Amirhossein Eftekhari Kanzaraki",
    "style": "neutral",
    "accent": "#9fbaf0",
    "group": "devops"
  },
  "content:story": {
    "fa": "رها",
    "en": "Raha",
    "style": "soft",
    "accent": "#d8a2d9",
    "group": "content"
  },
  "content:motion": {
    "fa": "امید",
    "en": "Omid",
    "style": "visor",
    "accent": "#f5d08d",
    "group": "content"
  },
  "content:publish": {
    "fa": "سهیل",
    "en": "Soheil",
    "style": "neutral",
    "accent": "#82c7da",
    "group": "content"
  },
  "seo:crawl": {
    "fa": "مهسا",
    "en": "Mahsa",
    "style": "soft",
    "accent": "#71c4b1",
    "group": "seo"
  },
  "seo:query": {
    "fa": "یاسین",
    "en": "Yasin",
    "style": "neutral",
    "accent": "#e9aa82",
    "group": "seo"
  },
  "seo:search-quality": {
    "fa": "یلدا",
    "en": "Yalda",
    "style": "soft",
    "accent": "#9fbaf0",
    "group": "seo"
  },
  "agents:planner": {
    "fa": "محمدرضا خرسند",
    "en": "Mohammadreza Khorsand",
    "style": "lead",
    "accent": "#d8a2d9",
    "group": "project"
  },
  "agents:router": {
    "fa": "پیمان بختیاری",
    "en": "Peyman Bakhtiari",
    "style": "neutral",
    "accent": "#f5d08d",
    "group": "project"
  },
  "agents:coordinator": {
    "fa": "امیرحسین زمانی",
    "en": "Amirhossein Zamani",
    "style": "visor",
    "accent": "#82c7da",
    "group": "agents"
  },
  "design:ux": {
    "fa": "علیرضا توزند جانی",
    "en": "Alireza Tozand Jani",
    "style": "lead",
    "accent": "#71c4b1",
    "group": "product"
  },
  "design:visual": {
    "fa": "محمد مهربانی",
    "en": "Mohammad Mehrabani",
    "style": "visor",
    "accent": "#e9aa82",
    "group": "product"
  },
  "design:interaction": {
    "fa": "شقایق مسعودی",
    "en": "Shaghayegh Masoudi",
    "style": "soft",
    "accent": "#9fbaf0",
    "group": "product"
  },
  "models:benchmark": {
    "fa": "امین توحیدی فر",
    "en": "Amin Tohidifar",
    "style": "soft",
    "accent": "#d8a2d9",
    "group": "ai-lead"
  },
  "models:data-curator": {
    "fa": "مهدی رفیعی",
    "en": "Mahdi Rafiei",
    "style": "neutral",
    "accent": "#f5d08d",
    "group": "ai"
  },
  "models:experiment": {
    "fa": "حبیب ابراهیمی",
    "en": "Habib Ebrahimi",
    "style": "soft",
    "accent": "#82c7da",
    "group": "ai"
  },
  "frontend:react": {
    "fa": "عماد تقی پور",
    "en": "Emad Taghipour",
    "style": "visor",
    "accent": "#71c4b1",
    "group": "frontend"
  },
  "frontend:frontend-motion": {
    "fa": "سحر",
    "en": "Sahar",
    "style": "soft",
    "accent": "#e9aa82",
    "group": "frontend"
  },
  "frontend:responsive": {
    "fa": "بهنام",
    "en": "Behnam",
    "style": "neutral",
    "accent": "#9fbaf0",
    "group": "frontend"
  },
  "backend:api-contract": {
    "fa": "عرفان",
    "en": "Erfan",
    "style": "neutral",
    "accent": "#d8a2d9",
    "group": "backend"
  },
  "backend:backend-service": {
    "fa": "نگار",
    "en": "Negar",
    "style": "soft",
    "accent": "#f5d08d",
    "group": "backend"
  },
  "backend:data-guard": {
    "fa": "رضا",
    "en": "Reza",
    "style": "visor",
    "accent": "#82c7da",
    "group": "backend"
  },
  "marketing:audience": {
    "fa": "ریحانه",
    "en": "Reyhaneh",
    "style": "soft",
    "accent": "#71c4b1",
    "group": "marketing"
  },
  "marketing:campaign": {
    "fa": "میثم",
    "en": "Meysam",
    "style": "lead",
    "accent": "#e9aa82",
    "group": "marketing"
  },
  "marketing:measurement": {
    "fa": "ترانه",
    "en": "Taraneh",
    "style": "soft",
    "accent": "#9fbaf0",
    "group": "marketing"
  },
   "health:psychologist":{"fa":"آزاده","en":"Azadeh","style":"soft","accent":"#71c4b1","group":"health"},
 "health:medical":{"fa":"حسام","en":"Hesam","style":"visor","accent":"#82c7da","group":"health"},
 "health:wellness":{"fa":"پرنیان","en":"Parnian","style":"soft","accent":"#e9aa82","group":"health"},
  "service-attendant":{"fa":"هومن","en":"Houman","style":"neutral","accent":"#f5d08d","group":"service"},
 "courier-0": {
    "fa": "مانی",
    "en": "Mani",
    "style": "neutral",
    "accent": "#d8a2d9",
    "group": "coordination"
  },
  "courier-1": {
    "fa": "ناوا",
    "en": "Nava",
    "style": "soft",
    "accent": "#f5d08d",
    "group": "coordination"
  },
  "courier-2": {
    "fa": "دارا",
    "en": "Dara",
    "style": "visor",
    "accent": "#82c7da",
    "group": "coordination"
  },
  "courier-3": {
    "fa": "آرین",
    "en": "Arin",
    "style": "lead",
    "accent": "#71c4b1",
    "group": "coordination"
  }
};
export const personaFor=(department:string,role:string)=>personas[department+':'+role];
export const courierPersona=(id:string)=>personas[id];
export const personaName=(p:Persona|undefined,lang:'fa'|'en')=>p?.[lang]??'';
export const groupLabel=(p:Persona|undefined,lang:'fa'|'en')=>p&&groupLabels[p.group]?.[lang==='fa'?1:0]||'';
const groupLabels:Record<string,[string,string]>={
 "service":["Hospitality service","مسئول خدمات"],"quality":["Quality and software delivery","کنترل کیفیت و تحویل نرم‌افزار"],
 "ai-lead":["AI team lead","مدیر تیم هوش مصنوعی"],"ai":["AI specialists","متخصصان هوش مصنوعی"],"trade-lead":["Trading team lead","مدیر تیم ترید"],"health":["Health & wellbeing","سلامت و رفاه"],
  "agents": ["Agent coordination","هماهنگی ایجنت‌ها"],
  "engineering": [
    "Engineering lead / C-level",
    "تیم لید فنی / سطح C"
  ],
  "product": [
    "Project & product",
    "پروژه و محصول"
  ],
  "project": [
    "Project management",
    "مدیریت پروژه"
  ],
  "people": [
    "People & Scrum",
    "منابع انسانی و اسکرام"
  ],
  "database": [
    "Database",
    "دیتابیس"
  ],
  "devops": [
    "DevOps",
    "دواپس"
  ],
  "trade": [
    "Trading research",
    "ترید"
  ]
};
