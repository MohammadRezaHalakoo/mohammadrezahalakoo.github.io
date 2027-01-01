export type Signal='network'|'api'|'code'|'scan'|'text'|'chart'|'wave'|'split'|'candles'|'check'|'book'|'layout'|'stamp'|'grid'|'server'|'video'|'motion';
export type Specialist={id:string;en:string;fa:string;taskEn:string;taskFa:string;signal:Signal};
export const roleDesigns: {department:string;roles:Specialist[]}[]=[
  {
    "department": "engineering",
    "roles": [
      {
        "id": "architect",
        "en": "Systems architect",
        "fa": "معمار سیستم",
        "taskEn": "Map service boundaries and component contracts before implementing a product.",
        "taskFa": "مرز سرویس‌ها و قرارداد کامپوننت‌ها را پیش از پیاده‌سازی محصول ترسیم می‌کند.",
        "signal": "network"
      },
      {
        "id": "integrator",
        "en": "Integration engineer",
        "fa": "مهندس یکپارچه‌سازی",
        "taskEn": "Trace the portfolio route and API dependency chain.",
        "taskFa": "زنجیره وابستگی مسیر پورتفولیو و API را ترسیم می‌کند.",
        "signal": "api"
      },
      {
        "id": "reviewer",
        "en": "Code reviewer",
        "fa": "بازبین کد",
        "taskEn": "Inspect a change for evidence, readability and regressions.",
        "taskFa": "تغییر کد را از نظر شواهد، خوانایی و رگرسیون بررسی می‌کند.",
        "signal": "code"
      }
    ]
  },
  {
    "department": "vision",
    "roles": [
      {
        "id": "layout",
        "en": "Document layout researcher",
        "fa": "پژوهشگر چیدمان سند",
        "taskEn": "Design detection of text regions and reading order for Persian OCR.",
        "taskFa": "تشخیص ناحیه متن و ترتیب خواندن OCR فارسی را طراحی می‌کند.",
        "signal": "scan"
      },
      {
        "id": "recognition",
        "en": "OCR recognition engineer",
        "fa": "مهندس بازشناسی OCR",
        "taskEn": "Evaluate cropped printed or handwritten samples separately.",
        "taskFa": "نمونه‌های چاپی یا دست‌نویس برش‌خورده را جداگانه ارزیابی می‌کند.",
        "signal": "text"
      },
      {
        "id": "vision-eval",
        "en": "Vision evaluation specialist",
        "fa": "متخصص ارزیابی بینایی",
        "taskEn": "Compare character errors and per-field accuracy on held-out documents.",
        "taskFa": "خطای نویسه و دقت فیلد را روی سندهای آزمون مقایسه می‌کند.",
        "signal": "chart"
      }
    ]
  },
  {
    "department": "speech",
    "roles": [
      {
        "id": "streaming",
        "en": "Streaming ASR engineer",
        "fa": "مهندس ASR استریم",
        "taskEn": "Design short real-time transcription and buffering experiments.",
        "taskFa": "آزمایش رونویسی لحظه‌ای و بافر صوتی کوتاه را طراحی می‌کند.",
        "signal": "wave"
      },
      {
        "id": "diarization",
        "en": "Speech evaluation & research lead",
        "fa": "سرپرست پژوهش و ارزیابی گفتار",
        "taskEn": "Lead the sample speech quality evaluation, including anonymous speaker-turn boundaries.",
        "taskFa": "ارزیابی نمونه کیفیت گفتار و مرز نوبت‌های گویندگی ناشناس را راهبری می‌کند.",
        "signal": "split"
      },
      {
        "id": "language",
        "en": "Persian transcript reviewer",
        "fa": "بازبین رونویسی فارسی",
        "taskEn": "Review punctuation, half-spaces and edit precision against reference text.",
        "taskFa": "نشانه‌گذاری، نیم‌فاصله و دقت ویرایش را با متن مرجع می‌سنجد.",
        "signal": "text"
      }
    ]
  },
  {
    "department": "research",
    "roles": [
      {
        "id": "market-data",
        "en": "Market data auditor",
        "fa": "ممیز داده بازار",
        "taskEn": "Validate timestamp and OHLC consistency before historical experiments.",
        "taskFa": "پیش از آزمایش تاریخی، زمان و سازگاری OHLC را بررسی می‌کند.",
        "signal": "candles"
      },
      {
        "id": "backtest",
        "en": "Trading research lead",
        "fa": "مدیر تیم ترید",
        "taskEn": "Compare causal strategies and costs using held-out historical samples.",
        "taskFa": "استراتژی‌ها و هزینه‌ها را روی نمونه‌های تاریخی خارج از آموزش مقایسه می‌کند.",
        "signal": "chart"
      },
      {
        "id": "risk",
        "en": "Risk validation specialist",
        "fa": "متخصص اعتبارسنجی ریسک",
        "taskEn": "Inspect drawdown, uncertainty and robustness without promising returns.",
        "taskFa": "افت سرمایه، عدم قطعیت و پایداری را بدون وعده بازده بررسی می‌کند.",
        "signal": "check"
      }
    ]
  },
  {
    "department": "learning",
    "roles": [
      {
        "id": "curriculum",
        "en": "Curriculum designer",
        "fa": "طراح برنامه درسی",
        "taskEn": "Organize AI Academy modules into explicit learning paths.",
        "taskFa": "ماژول‌های آکادمی AI را در مسیرهای یادگیری مشخص مرتب می‌کند.",
        "signal": "book"
      },
      {
        "id": "learning-motion",
        "en": "Interactive learning designer",
        "fa": "طراح یادگیری تعاملی",
        "taskEn": "Design purposeful concept replays such as retrieval to grounded answer.",
        "taskFa": "بازنمایی هدفمند مفاهیم مانند بازیابی تا پاسخ مستند را طراحی می‌کند.",
        "signal": "network"
      },
      {
        "id": "assessment",
        "en": "Assessment specialist",
        "fa": "متخصص سنجش یادگیری",
        "taskEn": "Author short active-recall checks and record wrong-answer patterns.",
        "taskFa": "آزمون بازیابی فعال و الگوهای پاسخ نادرست را طراحی می‌کند.",
        "signal": "check"
      }
    ]
  },
  {
    "department": "quality",
    "roles": [
      {
        "id": "browser-qa",
        "en": "Browser QA engineer",
        "fa": "مهندس کنترل کیفیت مرورگر",
        "taskEn": "Test navigation, links and repeated disclosure on desktop and mobile.",
        "taskFa": "ناوبری، لینک و باز و بسته شدن بخش‌ها را در دسکتاپ و موبایل تست می‌کند.",
        "signal": "layout"
      },
      {
        "id": "a11y",
        "en": "Accessibility reviewer",
        "fa": "بازبین دسترس‌پذیری",
        "taskEn": "Check keyboard focus, 44 px controls and reduced-motion behavior.",
        "taskFa": "فوکوس کیبورد، کنترل ۴۴ پیکسلی و کاهش حرکت را بررسی می‌کند.",
        "signal": "check"
      },
      {
        "id": "release",
        "en": "Quality & software delivery lead",
        "fa": "مسئول کنترل کیفیت و تحویل نرم‌افزار",
        "taskEn": "Confirm build receipts and exact public version boundaries.",
        "taskFa": "رسید ساخت و مرز دقیق نسخه عمومی را تأیید می‌کند.",
        "signal": "stamp"
      }
    ]
  },
  {
    "department": "infra",
    "roles": [
      {
        "id": "atlas-curator",
        "en": "Atlas taxonomy curator",
        "fa": "متخصص طبقه‌بندی اطلس",
        "taskEn": "Classify source-linked tools and avoid claiming unverified installs.",
        "taskFa": "ابزارهای دارای منبع را طبقه‌بندی می‌کند، نه نصب تأییدنشده.",
        "signal": "grid"
      },
      {
        "id": "ops",
        "en": "DevOps engineer",
        "fa": "مهندس دواپس",
        "taskEn": "Design scoped CI, health checks and rollback plans.",
        "taskFa": "CI محدود، بررسی سلامت و طرح بازگردانی را طراحی می‌کند.",
        "signal": "server"
      },
      {
        "id": "runtime",
        "en": "Infrastructure monitoring specialist",
        "fa": "متخصص پایش و بهینه‌سازی زیرساخت",
        "taskEn": "Measure resource and context budget on correctly scoped tests.",
        "taskFa": "منابع و بودجه کانتکست را در آزمون‌های محدود اندازه می‌گیرد.",
        "signal": "chart"
      }
    ]
  },
  {
    "department": "content",
    "roles": [
      {
        "id": "story",
        "en": "Story editor",
        "fa": "ویراستار روایت",
        "taskEn": "Develop original storyboards, visual hooks and shot structure.",
        "taskFa": "استوری‌بورد، شروع بصری و ساختار نماهای اصیل را می‌سازد.",
        "signal": "video"
      },
      {
        "id": "motion",
        "en": "Motion designer",
        "fa": "طراح موشن",
        "taskEn": "Animate localized elements while preserving only approved source assets.",
        "taskFa": "اجزای موضعی را با حفظ دارایی‌های مجاز متحرک می‌کند.",
        "signal": "motion"
      },
      {
        "id": "publish",
        "en": "Publishing specialist",
        "fa": "متخصص انتشار",
        "taskEn": "Review captions, thumbnail and release visibility before publishing.",
        "taskFa": "کپشن، کاور و وضعیت دسترسی را پیش از انتشار مرور می‌کند.",
        "signal": "stamp"
      }
    ]
  },
  {
    "department": "seo",
    "roles": [
      {
        "id": "crawl",
        "en": "Technical SEO engineer",
        "fa": "مهندس سئوی فنی",
        "taskEn": "Inspect public URLs, redirects, canonical links and sitemap coverage.",
        "taskFa": "URL عمومی، ریدایرکت، canonical و پوشش سایت‌مپ را بررسی می‌کند.",
        "signal": "network"
      },
      {
        "id": "query",
        "en": "Topic-mapping researcher",
        "fa": "پژوهشگر نقشه موضوعی",
        "taskEn": "Group Persian and English discovery intents without ranking guarantees.",
        "taskFa": "قصد جستجوی فارسی و انگلیسی را بدون تضمین رتبه دسته‌بندی می‌کند.",
        "signal": "grid"
      },
      {
        "id": "search-quality",
        "en": "Content discoverability reviewer",
        "fa": "بازبین یافت‌پذیری محتوا",
        "taskEn": "Evaluate headings, text, schema and accessibility evidence.",
        "taskFa": "هدینگ، متن، اسکیما و شواهد دسترس‌پذیری محتوا را می‌سنجد.",
        "signal": "check"
      }
    ]
  },
  {
    "department": "agents",
    "roles": [
      {
        "id": "planner",
        "en": "Agent planner",
        "fa": "برنامه‌ریز ایجنت",
        "taskEn": "Define scoped tasks, acceptance tests and stop conditions before work.",
        "taskFa": "تسک محدود، آزمون پذیرش و شرایط توقف را پیش از اجرا تعریف می‌کند.",
        "signal": "book"
      },
      {
        "id": "router",
        "en": "Tool and skill router",
        "fa": "مسیریاب ابزار و اسکیل",
        "taskEn": "Match the required capability to a verified tool or source, not a guessed install.",
        "taskFa": "قابلیت لازم را با ابزار یا منبع احرازشده تطبیق می‌دهد، نه نصب فرضی.",
        "signal": "network"
      },
      {
        "id": "coordinator",
        "en": "Evidence coordinator",
        "fa": "هماهنگ‌کننده شواهد",
        "taskEn": "Reconcile independent outputs and distinguish measured evidence from unknowns.",
        "taskFa": "خروجی‌های مستقل را جمع‌بندی و شواهد اندازه‌گیری‌شده را از نامعلوم جدا می‌کند.",
        "signal": "check"
      }
    ]
  },
  {
    "department": "design",
    "roles": [
      {
        "id": "ux",
        "en": "UX designer",
        "fa": "طراح تجربه کاربر",
        "taskEn": "Map user journeys, RTL shell behavior and meaningful feedback.",
        "taskFa": "مسیر کاربر، رفتار RTL و بازخورد معنادار را طراحی می‌کند.",
        "signal": "layout"
      },
      {
        "id": "visual",
        "en": "Visual system designer",
        "fa": "طراح سیستم بصری",
        "taskEn": "Maintain coherent typography, icons, contrast and theme tokens.",
        "taskFa": "تایپوگرافی، آیکون، کنتراست و توکن‌های پوسته را یکپارچه نگه می‌دارد.",
        "signal": "grid"
      },
      {
        "id": "interaction",
        "en": "Interaction designer",
        "fa": "طراح تعامل",
        "taskEn": "Design subtle state transitions and intentional animated feedback.",
        "taskFa": "گذار وضعیت و بازخورد متحرک هدفمند و ملایم را طراحی می‌کند.",
        "signal": "motion"
      }
    ]
  },
  {
    "department": "models",
    "roles": [
      {
        "id": "benchmark",
        "en": "AI team lead",
        "fa": "مدیر تیم هوش مصنوعی",
        "taskEn": "Define comparable model cohorts, inputs and metric denominators.",
        "taskFa": "گروه‌های مقایسه‌پذیر مدل، داده ورودی و مخرج متریک را تعریف می‌کند.",
        "signal": "chart"
      },
      {
        "id": "data-curator",
        "en": "Dataset steward",
        "fa": "مسئول مجموعه داده",
        "taskEn": "Track dataset provenance, license and split integrity.",
        "taskFa": "منشأ، مجوز و یکپارچگی بخش‌های داده را دنبال می‌کند.",
        "signal": "book"
      },
      {
        "id": "experiment",
        "en": "Experiment auditor",
        "fa": "ممیز آزمایش",
        "taskEn": "Check leakage, frozen holdout and reproducibility receipts.",
        "taskFa": "نشت داده، آزمون ثابت و رسید بازتولیدپذیری را بررسی می‌کند.",
        "signal": "check"
      }
    ]
  },
  {
    "department": "frontend",
    "roles": [
      {
        "id": "react",
        "en": "React component engineer",
        "fa": "مهندس کامپوننت React",
        "taskEn": "Implement typed reusable UI states and semantic interactions.",
        "taskFa": "وضعیت‌های قابل استفاده مجدد و تعامل معنایی را با TypeScript پیاده می‌کند.",
        "signal": "code"
      },
      {
        "id": "frontend-motion",
        "en": "Frontend motion specialist",
        "fa": "متخصص موشن فرانت‌اند",
        "taskEn": "Animate actual interface state using scoped CSS and safe motion controls.",
        "taskFa": "وضعیت واقعی رابط را با CSS محدود و کنترل ایمن موشن متحرک می‌کند.",
        "signal": "motion"
      },
      {
        "id": "responsive",
        "en": "Responsive UI engineer",
        "fa": "مهندس رابط واکنش‌گرا",
        "taskEn": "Check Persian and English layouts across accessible mobile controls.",
        "taskFa": "چیدمان فارسی و انگلیسی را روی کنترل‌های دسترس‌پذیر موبایل می‌سنجد.",
        "signal": "layout"
      }
    ]
  },
  {
    "department": "backend",
    "roles": [
      {
        "id": "api-contract",
        "en": "API contract engineer",
        "fa": "مهندس قرارداد API",
        "taskEn": "Specify request, response and error contracts with typed validation.",
        "taskFa": "قرارداد ورودی، خروجی و خطا را با اعتبارسنجی نوع‌دار تعریف می‌کند.",
        "signal": "api"
      },
      {
        "id": "backend-service",
        "en": "Backend service engineer",
        "fa": "مهندس سرویس بک‌اند",
        "taskEn": "Design bounded jobs, retries, rate limits and health checks.",
        "taskFa": "کار محدود، تلاش مجدد، سقف درخواست و سلامت سرویس را طراحی می‌کند.",
        "signal": "server"
      },
      {
        "id": "data-guard",
        "en": "Data integrity specialist",
        "fa": "متخصص یکپارچگی داده",
        "taskEn": "Verify input schema, permissions and safe retention boundaries.",
        "taskFa": "ساختار ورودی، مجوزها و مرز نگهداری ایمن داده را اعتبارسنجی می‌کند.",
        "signal": "check"
      }
    ]
  },
  {
    "department": "marketing",
    "roles": [
      {
        "id": "audience",
        "en": "Audience researcher",
        "fa": "پژوهشگر مخاطب",
        "taskEn": "Compare public-facing audiences and matched content experiments.",
        "taskFa": "مخاطب عمومی و آزمایش‌های همسان محتوا را مقایسه می‌کند.",
        "signal": "chart"
      },
      {
        "id": "campaign",
        "en": "Campaign strategist",
        "fa": "استراتژیست کمپین",
        "taskEn": "Define a content objective, appropriate channel and credible test.",
        "taskFa": "هدف محتوا، کانال مناسب و آزمون معتبر را تعریف می‌کند.",
        "signal": "grid"
      },
      {
        "id": "measurement",
        "en": "Marketing measurement specialist",
        "fa": "متخصص سنجش بازاریابی",
        "taskEn": "Record only available engagement metrics and their observation windows.",
        "taskFa": "فقط متریک تعامل در دسترس و بازه مشاهده آن را ثبت می‌کند.",
        "signal": "check"
      }
    ]
  },
  {
  "department": "health",
  "roles": [
    {
      "id": "psychologist",
      "en": "Psychology support specialist",
      "fa": "متخصص روان‌شناسی",
      "taskEn": "Illustrate a quiet, voluntary support consultation and referral to qualified care.",
      "taskFa": "گفت‌وگوی حمایتی اختیاری و ارجاع به متخصص واجد صلاحیت را به‌صورت نمونه نمایش می‌دهد.",
      "signal": "text"
    },
    {
      "id": "medical",
      "en": "Medical wellbeing specialist",
      "fa": "متخصص پزشکی و سلامت",
      "taskEn": "Illustrate appointment coordination and confidential referral, not diagnosis.",
      "taskFa": "هماهنگی نوبت و ارجاع محرمانه را نمایش می‌دهد؛ نه تشخیص پزشکی.",
      "signal": "check"
    },
    {
      "id": "wellness",
      "en": "Employee wellbeing coordinator",
      "fa": "هماهنگ‌کننده رفاه کارکنان",
      "taskEn": "Illustrate workplace breaks and voluntary wellbeing resources without personal records.",
      "taskFa": "استراحت و منابع رفاهی اختیاری را بدون ثبت اطلاعات شخصی نمایش می‌دهد.",
      "signal": "book"
    }
  ]
}
];
export const specialistsFor=(department:string):Specialist[]=>roleDesigns.find(group=>group.department===department)?.roles??[];

