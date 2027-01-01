export type EstateSchedule={minute:number;phase:string;destination:string};
export const estateFacilities=[
 {id:'meeting',en:'Meeting hall',fa:'اتاق جلسات',descriptionEn:'Collaborative planning around a conference table.',descriptionFa:'برنامه‌ریزی مشترک دور میز کنفرانس.',x:-22.5,z:-13,color:0x79b5a2},
 {id:'recreation',en:'Game & recreation',fa:'اتاق بازی و تفریح',descriptionEn:'A shared break space with a tabletop game and arcade.',descriptionFa:'فضای استراحت مشترک با بازی رومیزی و آرکید.',x:22.5,z:-13,color:0xc9a0ea},
 {id:'reflection',en:'Prayer & reflection',fa:'نمازخانه و تأمل',descriptionEn:'Quiet space with rugs and a low bookshelf.',descriptionFa:'فضای آرام با سجاده و قفسه کوتاه.',x:-22.5,z:-6.5,color:0x78bba9},
 {id:'hr',en:'People operations',fa:'منابع انسانی',descriptionEn:'A dedicated space for supportive conversations.',descriptionFa:'محیط اختصاصی گفتگو و امور منابع انسانی.',x:22.5,z:-6.5,color:0xe9a690},
 {id:'facilities-women',en:'Women’s facilities',fa:'سرویس بانوان',descriptionEn:'Privacy-first amenity; no agent is assigned a gender.',descriptionFa:'امکانات خصوصی؛ هیچ ایجنتی جنسیت‌گذاری نشده است.',x:-22.5,z:0,color:0x9ea8c4},
 {id:'facilities-men',en:'Men’s facilities',fa:'سرویس آقایان',descriptionEn:'Privacy-first amenity; no agent is assigned a gender.',descriptionFa:'امکانات خصوصی؛ هیچ ایجنتی جنسیت‌گذاری نشده است.',x:22.5,z:0,color:0x9ea8c4},
 {id:'rest',en:'Rest lounge',fa:'اتاق استراحت',descriptionEn:'A quiet lounge with seating and greenery.',descriptionFa:'سالن آرام با نشیمن و فضای سبز.',x:-22.5,z:6.5,color:0x8bc4e3},
 {id:'webinar',en:'Webinar theatre',fa:'سالن وبینار',descriptionEn:'Presentation screen, lectern and audience seating.',descriptionFa:'نمایشگر ارائه، جایگاه سخنران و صندلی مخاطبان.',x:22.5,z:6.5,color:0x88a5ee},
 {id:'pantry',en:'Hospitality & pantry',fa:'خدمات و آبدارخانه',descriptionEn:'A small preparation counter, vending machine and refreshments.',descriptionFa:'محل مسئول خدمات، چرخ پذیرایی، دستگاه فروش خودکار و آماده‌سازی دمنوش و میان‌وعده‌های نمونه.',x:-22.5,z:13,color:0xe8c383},
 {id:'security',en:'Security reception',fa:'حراست و پذیرش',descriptionEn:'Visitor reception and illustrative security monitors.',descriptionFa:'پذیرش مراجع و نمایشگرهای نمایشی حراست.',x:22.5,z:13,color:0x91b3c5},
 {id:'cafeteria',en:'Cafeteria',fa:'غذاخوری',descriptionEn:'Communal dining area with several tables.',descriptionFa:'غذاخوری مشترک با چند میز.',x:-22.5,z:19.5,color:0xe8ac73},
 {id:'infra',en:'Infrastructure lab',fa:'آزمایشگاه زیرساخت',descriptionEn:'Server racks and illustrative operational status.',descriptionFa:'رک‌های سرور و وضعیت نمایشی زیرساخت.',x:22.5,z:19.5,color:0x6ab8c5},
 {id:'management',en:'Halakoo · management office',fa:'اتاق هلاکو · مدیریت',descriptionEn:'A quiet office for planning and review.',descriptionFa:'اتاق هماهنگ‌کننده طلایی برای گزارش‌های نمایشی و مرور اولویت‌ها.',x:0,z:19.5,color:0xe6c16c},
] as const;
export type EstateFacility=typeof estateFacilities[number];
export const normalizeDestination=(value:string)=>({reception:'security',workstations:'home',prayer:'reflection',dining:'cafeteria'} as Record<string,string>)[value]||value;
