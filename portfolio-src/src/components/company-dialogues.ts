export type DialogueKind='briefing'|'meeting';
export type Dialogue={topic:[string,string];lines:Array<{speaker:[string,string];text:[string,string]}>};
const n:['Noushin Goodarzi','نوشین گودرزی']=['Noushin Goodarzi','نوشین گودرزی'],h:['Mohammadreza Halakoo','محمدرضا هلاکو']=['Mohammadreza Halakoo','محمدرضا هلاکو'];
const m1:[string,string]=['Engineering delegate','نماینده مهندسی'],m2:[string,string]=['Speech delegate','نماینده گفتار'],m3:[string,string]=['SEO delegate','نماینده سئو'];
export const dialogues:Record<DialogueKind,Dialogue[]>={
 briefing:[
 {topic:['Illustrative Interior Ministry project · progress','نمونه پروژه وزارت کشور · روند کار'],lines:[{speaker:n,text:['I have grouped the sample requirements and marked the open questions.','نیازمندی‌های نمونه را دسته‌بندی و پرسش‌های باز را مشخص کردم.']},{speaker:h,text:['Show the evidence and next acceptance test before closing the item.','شواهد و آزمون پذیرش بعدی را مشخص کن، سپس تسک را ببندیم.']}]},
 {topic:['Illustrative Interior Ministry project · quality','نمونه پروژه وزارت کشور · کیفیت'],lines:[{speaker:n,text:['The sample report is ready for quality review; the data is fictional.','گزارش نمونه آماده بازبینی کیفیت است؛ داده‌ها فرضی‌اند.']},{speaker:h,text:['Record the gaps and bring the next review checklist.','شکاف‌ها را ثبت کن و چک‌لیست بازبینی بعدی را بیاور.']}]},
 {topic:['Illustrative Interior Ministry project · delivery','نمونه پروژه وزارت کشور · مسیر تحویل'],lines:[{speaker:n,text:['I have outlined the sample delivery steps and their dependencies.','مراحل نمونه تحویل و وابستگی‌ها را مشخص کرده‌ام.']},{speaker:h,text:['Set the next milestone and keep unverified items open.','نقطه عطف بعدی را تعیین کن و موارد تأییدنشده را باز نگه دار.']}]},
 {topic:['Illustrative speech workflow · review','نمونه فرایند گفتار · بازبینی'],lines:[{speaker:n,text:['I am separating transcription errors from speaker-turn errors in the demo.','خطاهای رونویسی و تفکیک گوینده را در نمونه جدا می‌کنم.']},{speaker:h,text:['Compare them independently and attach the sample metrics.','هر کدام را جدا ارزیابی کن و متریک‌های نمونه را ضمیمه کن.']}]},
 ],
 meeting:[
 {topic:['Sprint planning · demo','برنامه‌ریزی اسپرینت · نمونه'],lines:[{speaker:m1,text:['Which interface should we validate first?','کدام رابط را اول اعتبارسنجی کنیم؟']},{speaker:m2,text:['Start with the microphone flow and the mobile screen.','از جریان میکروفون و صفحه موبایل شروع کنیم.']},{speaker:m3,text:['I will verify the public route and its metadata.','مسیر عمومی و متادیتا را بررسی می‌کنم.']}]},
 {topic:['Release quality · demo','کیفیت انتشار · نمونه'],lines:[{speaker:m2,text:['Let us keep the original transcript outside edits.','متن خام رونویسی را از ویرایش‌ها جدا نگه داریم.']},{speaker:m1,text:['Agreed. Compare UI, API and regression evidence.','توافق؛ شواهد رابط، API و رگرسیون را مقایسه کنیم.']}]},
 {topic:['Search experience · demo','تجربه جست‌وجو · نمونه'],lines:[{speaker:m3,text:['The sample search needs a direct route and readable Persian text.','جست‌وجوی نمونه مسیر مستقل و متن فارسی خوانا می‌خواهد.']},{speaker:m1,text:['We will check the route, keyboard and mobile layout together.','مسیر، صفحه‌کلید و چیدمان موبایل را با هم چک می‌کنیم.']}]},
 {topic:['Handoff · demo','تحویل بین تیم‌ها · نمونه'],lines:[{speaker:m1,text:['I will record the API contract.','قرارداد API را ثبت می‌کنم.']},{speaker:m2,text:['I will prepare a reproducible audio fixture.','یک نمونه صوتی بازتولیدپذیر آماده می‌کنم.']},{speaker:m3,text:['And I will document only confirmed publication evidence.','و من فقط شواهد انتشار تأییدشده را ثبت می‌کنم.']}]},
 ],
};
