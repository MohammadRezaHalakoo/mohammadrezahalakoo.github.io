export type DialogueKind='briefing'|'briefing-ai'|'briefing-trade'|'briefing-project'|'meeting'|'recreation'|'rest';
export type Dialogue={topic:[string,string];lines:Array<{speaker:[string,string];text:[string,string]}>};
const n:['Noushin Goodarzi','نوشین گودرزی']=['Noushin Goodarzi','نوشین گودرزی'],h:['Mohammadreza Halakoo','محمدرضا هلاکو']=['Mohammadreza Halakoo','محمدرضا هلاکو'];
const m1:[string,string]=['Mohammad Khorsand','محمد خرسند'],m2:[string,string]=['Parsa','پارسا'],m3:[string,string]=['Mahsa','مهسا'];
export const dialogues:Record<DialogueKind,Dialogue[]>={
 briefing:[
 {topic:['Illustrative Interior Ministry project · progress','نمونه پروژه وزارت کشور · روند کار'],lines:[{speaker:n,text:['I have grouped the sample requirements and marked the open questions.','نیازمندی‌های نمونه را دسته‌بندی و پرسش‌های باز را مشخص کردم.']},{speaker:h,text:['Show the evidence and next acceptance test before closing the item.','شواهد و آزمون پذیرش بعدی را مشخص کن، سپس تسک را ببندیم.']}]},
 {topic:['Illustrative Interior Ministry project · quality','نمونه پروژه وزارت کشور · کیفیت'],lines:[{speaker:n,text:['The sample report is ready for quality review; the data is fictional.','گزارش نمونه آماده بازبینی کیفیت است؛ داده‌ها فرضی‌اند.']},{speaker:h,text:['Record the gaps and bring the next review checklist.','شکاف‌ها را ثبت کن و چک‌لیست بازبینی بعدی را بیاور.']}]},
 {topic:['Illustrative Interior Ministry project · delivery','نمونه پروژه وزارت کشور · مسیر تحویل'],lines:[{speaker:n,text:['I have outlined the sample delivery steps and their dependencies.','مراحل نمونه تحویل و وابستگی‌ها را مشخص کرده‌ام.']},{speaker:h,text:['Set the next milestone and keep unverified items open.','نقطه عطف بعدی را تعیین کن و موارد تأییدنشده را باز نگه دار.']}]},
 {topic:['Illustrative speech workflow · review','نمونه فرایند گفتار · بازبینی'],lines:[{speaker:n,text:['I am separating transcription errors from speaker-turn errors in the demo.','خطاهای رونویسی و تفکیک گوینده را در نمونه جدا می‌کنم.']},{speaker:h,text:['Compare them independently and attach the sample metrics.','هر کدام را جدا ارزیابی کن و متریک‌های نمونه را ضمیمه کن.']}]},
 ],
 'briefing-ai':[
 {topic:['AI research · sample planning','پژوهش AI · برنامه نمونه'],lines:[{speaker:['Amin Tohidifar','امین توحیدی فر'],text:['I will compare the sample benchmarks on identical test data.','بنچمارک‌های نمونه را با داده آزمون یکسان مقایسه می‌کنم.']},{speaker:h,text:['Keep the quality gates and mark the unverified results.','گیت‌های کیفیت و موارد تأییدنشده را مشخص کن.']}]},
 {topic:['AI research · sample review','پژوهش AI · مرور نمونه'],lines:[{speaker:['Amin Tohidifar','امین توحیدی فر'],text:['The next sample milestone is reproducible evaluation.','نقطه عطف نمونه بعدی ارزیابی بازتولیدپذیر است.']},{speaker:h,text:['Document assumptions and the independent review.','فرضیات و بازبینی مستقل را مستند کن.']}]}
 ],
 'briefing-trade':[
 {topic:['Trading research · simulated review','پژوهش ترید · مرور نمایشی'],lines:[{speaker:['Morteza Rajabi','مرتضی رجبی'],text:['I will test sample hypotheses without assuming future returns.','فرضیه‌های نمونه را بدون فرض سود آینده آزمایش می‌کنم.']},{speaker:h,text:['Keep historical evidence separate from simulation.','شواهد تاریخی را از شبیه‌سازی جدا کن.']}]},
 {topic:['Trading research · risk demo','پژوهش ترید · نمونه ریسک'],lines:[{speaker:['Morteza Rajabi','مرتضی رجبی'],text:['The sample review prioritizes drawdown and reproducibility.','اولویت مرور نمونه افت سرمایه و بازتولیدپذیری است.']},{speaker:h,text:['Record the acceptance conditions before testing.','شرایط پذیرش را پیش از آزمون ثبت کن.']}]}
 ],
 'briefing-project':[
 {topic:['Project delivery · sample coordination','تحویل پروژه · هماهنگی نمونه'],lines:[{speaker:['Mohammadreza Khorsand','محمدرضا خرسند'],text:['I am outlining sample milestones and unresolved dependencies.','نقاط عطف و وابستگی‌های باز نمونه را مشخص می‌کنم.']},{speaker:h,text:['Mark only independently verified work as complete.','فقط کار تأییدشده مستقل را تکمیل‌شده علامت بزن.']}]},
 {topic:['Project delivery · sample review','تحویل پروژه · مرور نمونه'],lines:[{speaker:['Mohammadreza Khorsand','محمدرضا خرسند'],text:['The demo handoff lists acceptance evidence and remaining work.','تحویل نمونه شامل شواهد پذیرش و کارهای باقی‌مانده است.']},{speaker:h,text:['Keep owners and the next checks clear.','مسئول و کنترل بعدی را مشخص کن.']}]}
 ],
 recreation:[
 {topic:['Recreation · sample game','اتاق بازی · تعامل نمونه'],lines:[{speaker:m1,text:['Your turn; let us play a short round.','نوبت توست؛ یک دور کوتاه بازی کنیم.']},{speaker:m2,text:['Then we will return to the next task.','بعد به وظیفه بعدی برمی‌گردیم.']}]},
 {topic:['Recreation · sample team break','اتاق بازی · وقفه تیمی نمونه'],lines:[{speaker:m1,text:['A small break before the next work block.','قبل از کار بعدی یک وقفه کوتاه داشته باشیم.']},{speaker:m2,text:['Good idea; keep the game friendly.','ایده خوبی است؛ دوستانه بازی کنیم.']}]}
 ],
 rest:[
 {topic:['Rest lounge · quiet break','اتاق استراحت · وقفه آرام'],lines:[{speaker:m1,text:['Let us take a quiet break.','چند دقیقه در آرامش استراحت کنیم.']},{speaker:m2,text:['We can continue after the break.','بعد از استراحت ادامه می‌دهیم.']}]},
 {topic:['Rest lounge · sample pause','اتاق استراحت · توقف نمونه'],lines:[{speaker:m1,text:['No work decisions during the break.','در زمان استراحت تصمیم کاری نمی‌گیریم.']},{speaker:m2,text:['We will review the tasks later.','بعداً وظایف را مرور می‌کنیم.']}]}
 ],
 meeting:[
 {topic:['Sprint planning · demo','برنامه‌ریزی اسپرینت · نمونه'],lines:[{speaker:m1,text:['Which interface should we validate first?','کدام رابط را اول اعتبارسنجی کنیم؟']},{speaker:m2,text:['Start with the microphone flow and the mobile screen.','از جریان میکروفون و صفحه موبایل شروع کنیم.']},{speaker:m3,text:['I will verify the public route and its metadata.','مسیر عمومی و متادیتا را بررسی می‌کنم.']}]},
 {topic:['Release quality · demo','کیفیت انتشار · نمونه'],lines:[{speaker:m2,text:['Let us keep the original transcript outside edits.','متن خام رونویسی را از ویرایش‌ها جدا نگه داریم.']},{speaker:m1,text:['Agreed. Compare UI, API and regression evidence.','توافق؛ شواهد رابط، API و رگرسیون را مقایسه کنیم.']}]},
 {topic:['Search experience · demo','تجربه جست‌وجو · نمونه'],lines:[{speaker:m3,text:['The sample search needs a direct route and readable Persian text.','جست‌وجوی نمونه مسیر مستقل و متن فارسی خوانا می‌خواهد.']},{speaker:m1,text:['We will check the route, keyboard and mobile layout together.','مسیر، صفحه‌کلید و چیدمان موبایل را با هم چک می‌کنیم.']}]},
 {topic:['Handoff · demo','تحویل بین تیم‌ها · نمونه'],lines:[{speaker:m1,text:['I will record the API contract.','قرارداد API را ثبت می‌کنم.']},{speaker:m2,text:['I will prepare a reproducible audio fixture.','یک نمونه صوتی بازتولیدپذیر آماده می‌کنم.']},{speaker:m3,text:['And I will document only confirmed publication evidence.','و من فقط شواهد انتشار تأییدشده را ثبت می‌کنم.']}]},
 ],
};
