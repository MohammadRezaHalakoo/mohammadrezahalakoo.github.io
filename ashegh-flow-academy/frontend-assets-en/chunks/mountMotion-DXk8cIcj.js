import { a as e, i as t, n, t as r } from "./jsx-runtime-lYcfFNjY.js";
// .english-src/motionManifest.ts
var i = /* @__PURE__ */ e(t(), 1), a = n(), o = (e, t) => [e, t], s = (e, t, n, r, i) => ({
	kind: e,
	series: t,
	title: n,
	frames: r,
	limit: i
}), c = o("حجم این منبع تعداد مظنه است، نه حجم اجرای معامله.", "This source counts quotes, not executed-trade volume."), l = o("رخداد تاریخی توصیفی است؛ به تنهایی سیگنال، استراتژی یا پیش‌بینی نیست.", "A descriptive historical event alone is not a signal, strategy or prediction."), u = o("داده معاملات اجراشده و سمت مهاجم در منبع وجود ندارد؛ Delta، CVD و جذب قابل احراز نیستند.", "Executed trades and aggressor side are absent; Delta, CVD and absorption cannot be established."), d = o("این نمودار مفهومی است و هیچ سری قیمت یا داده معامله‌ای نمی‌سازد.", "This is a conceptual sequence and creates no market-price or trade series."), f = {
	"1:0": s("candles", "market", o("حراج؛ از مشاهده تا حرکت قیمت", "Auction: observe price discovery"), [
		o("ابتدا اولین کندل‌های بسته را ببین.", "Start with the first closed candles."),
		o("با آشکار شدن کندل، فقط تغییر مشاهده‌شده را ثبت کن.", "As each candle appears, record only the observed change."),
		o("علت و هویت سفارش‌ها از مسیر قیمت قابل اثبات نیست.", "Price alone cannot establish cause or order identity.")
	], l),
	"1:1": s("profile", "market", o("زمان و تعداد مظنه را جدا کن", "Separate time and quote counts"), [
		o("یک کندل یعنی یک بازه زمانی بسته.", "A candle represents one closed time interval."),
		o("تعداد مظنه‌های واقعی هر قیمت را مرحله‌ای جمع کن.", "Accumulate actual quote observations in each price bin."),
		o("فعالیت مظنه را با حجم اجرا اشتباه نگیر.", "Do not mistake quote activity for traded volume.")
	], c),
	"1:2": s("candles", "market", o("تعادل و گسترش در زمان", "Balance and expansion through time"), [
		o("پنجره را قبل از دیدن ادامه تعریف کن.", "Define the window before revealing later bars."),
		o("حرکت و بازگشت را بدون نام‌گذاری قطعی رژیم مشاهده کن.", "Observe movement and returns without prematurely naming a regime."),
		o("شرط تأیید را پیش از ادامه ثبت کن.", "Record a confirmation criterion before continuing.")
	], l),
	"2:0": s("candles", "market", o("چهار قیمت کندل واقعی", "Four prices of an actual candle"), [
		o("Open اولین و Close آخرین مظنه میانی دقیقه است.", "Open is the first midpoint quote; Close is the last."),
		o("High و Low بیشینه و کمینه همان دقیقه هستند.", "High and Low are the minute’s maximum and minimum."),
		o("با کندل بعدی فقط داده بسته جدید اضافه می‌شود.", "The next bar adds only newly closed data.")
	]),
	"2:1": s("structure", "structure", o("سایه در برابر بسته‌شدن", "Wick versus close"), [
		o("سوئینگ تنها بعد از بسته شدن دو کندل سمت راست شناخته می‌شود.", "A swing becomes known only after two right-hand candles close."),
		o("سایه و Close را نسبت به سطح شناخته‌شده مقایسه کن.", "Compare wick and Close against the known level."),
		o("عبور Close مشاهده شده؛ معنی روند به زمینه وابسته است.", "A close crossing is observed; trend meaning is contextual.")
	], l),
	"2:2": s("candles", "market", o("ترتیب و زمینه کندل‌ها", "Sequence and candle context"), [
		o("کندل‌های قبلی را به ترتیب بررسی کن.", "Review prior closed candles in chronological order."),
		o("بدنه و سایه آخرین کندل را در زمینه بررسی کن.", "Compare the latest body and wick in context."),
		o("تا زمان بسته‌شدن کندل بعدی چیزی درباره آن فرض نکن.", "Do not assume the next candle before its close.")
	], l),
	"3:0": s("structure", "structure", o("از سقف قبلی تا سوئینگ شناخته‌شده", "From prior high to confirmed swing"), [
		o("سقف بالقوه هنوز سوئینگ تأییدشده نیست.", "A prospective high is not yet a confirmed swing."),
		o("دو کندل سمت راست باید بسته شوند.", "Two right-hand candles must close."),
		o("فقط بعد از تأیید، سطح قابل اشاره است.", "Only after confirmation is the level known.")
	], l),
	"3:1": s("structure", "structure", o("زمان شناخت و تأیید سوئینگ", "Swing timing and knowledge"), [
		o("کندل پیوت و زمان شناخت آن متفاوت‌اند.", "Pivot location and knowledge time differ."),
		o("دو کندل بسته سمت راست را آشکار کن.", "Reveal two closed bars to the right."),
		o("بعد از زمان شناخت، عبور سطح را بررسی کن.", "Only after knowledge time, inspect a crossing.")
	], l),
	"3:2": s("structure", "structure", o("BOS؛ سقف قبلی و شکست با Close", "BOS: prior high and close crossing"), [
		o("سقف را پس از تأیید causal مشخص کن؛ آینده را نخوان.", "Identify the high only after causal confirmation."),
		o("سطح شناخته‌شده تا کندل بعد ثابت بماند.", "Keep the confirmed level fixed while stepping forward."),
		o("Close بالای سطح یک مشاهده است؛ BOS/CHoCH/MSS به زمینه و تعریف وابسته‌اند.", "Close above is an observation; BOS/CHoCH/MSS depend on context and definition.")
	], l),
	"4:0": s("structure", "structure", o("سطح قابل مشاهده، نقدینگی فرضی", "Observed level, hypothesized liquidity"), [
		o("پیوت را پس از تأیید نشان بده.", "Reveal the pivot only after confirmation."),
		o("سطح را با شاهد واقعی مشخص کن.", "Mark the observed level."),
		o("وجود سفارش توقف یا نقدینگی از قیمت به تنهایی ثابت نمی‌شود.", "Stop orders or liquidity are not proved by price alone.")
	], l),
	"4:1": s("sweep", "sweep", o("عبور سایه و بازگشت Close", "Wick crossing and close return"), [
		o("کف شناخته‌شده تنها بعد از دو کندل راست مشخص می‌شود.", "The low becomes known after two right-hand candles."),
		o("با گذشت کندل‌ها سطح را ثابت نگه دار.", "Keep that level fixed as bars are revealed."),
		o("سایه زیر کف و Close بالای آن را مشاهده کن، نه سفارش شکارشده.", "Observe the wick below and close back above, not a proven stop raid.")
	], l),
	"4:2": s("sweep", "sweep", o("بازگشت یا شکست پذیرفته‌شده", "Return versus accepted break"), [
		o("سطح را قبل از دیدن رخداد تعیین کن.", "Establish the level before seeing the event."),
		o("عبور سایه را از بسته‌شدن بیرون سطح جدا کن.", "Separate a wick crossing from a close outside."),
		o("پذیرش بعدی نیاز به معیار مستقل دارد.", "Subsequent acceptance needs an independent criterion.")
	], l),
	"5:0": s("candles", "fvg", o("دامنه و گسترش کندل‌ها", "Range and expansion"), [
		o("دامنه کندل‌های بسته را قبل از ادامه مشاهده کن.", "Inspect prior closed-bar ranges."),
		o("با آشکار شدن کندل جدید، دامنه و بدنه را مقایسه کن.", "Compare the new bar’s range and body."),
		o("اندازه بزرگ کندل به تنهایی قصد یا جریان سفارش را اثبات نمی‌کند.", "A large candle alone cannot establish intent or order flow.")
	], l),
	"5:1": s("fvg", "fvg", o("FVG سه کندلی؛ شاهد هندسی", "FVG: three-bar geometric observation"), [
		o("کندل اول و دوم بسته شده‌اند؛ هنوز شکاف نتیجه نیست.", "The first and second bars are closed; the gap is not yet established."),
		o("کندل سوم بسته شود تا مقایسه High و Low ممکن باشد.", "Wait for the third close to compare High and Low."),
		o("شکاف هندسی دیده می‌شود؛ پرشدن یا سود تضمین نیست.", "The geometric gap is observed; neither fill nor profit is guaranteed.")
	], l),
	"5:2": s("concept", void 0, o("Order Block: از فرضیه تا ابطال", "Order Block: hypothesis to invalidation"), [
		o("ناحیه را با تعریف از پیش تعیین‌شده توصیف کن.", "Describe a zone under a predefined definition."),
		o("شاهد مستقل سفارش‌ها لازم است؛ در این منبع وجود ندارد.", "Independent order evidence is required and absent here."),
		o("شرط ابطال و مجهول را ثبت کن؛ نتیجه قطعی نده.", "Record invalidation and unknowns; do not conclude certainty.")
	], d),
	"6:0": s("vwap", "market", o("میانگین وزنی با داده مظنه", "Weighted average from quote data"), [
		o("HLC3 هر کندل بسته را محاسبه کن.", "Compute HLC3 for each revealed closed candle."),
		o("با تعداد واقعی مظنه وزن بده؛ خط تجمعی با هر کندل به‌روزرسانی می‌شود.", "Weight by actual quote count; update the cumulative line per bar."),
		o("این تقریب VWAP است، نه حجم واقعی معاملات.", "This is a VWAP-like proxy, not executed-volume VWAP.")
	], c),
	"6:1": s("vwap", "market", o("AVWAP؛ انتخاب لنگر قبل از ادامه", "AVWAP: anchor before continuation"), [
		o("لنگر آموزشی از ابتدا برای کندل هفتم مشخص شده است.", "The study anchor is explicitly preselected at candle seven."),
		o("فقط از لحظه بسته‌شدن لنگر، خط لنگرشده محاسبه می‌شود.", "Compute the anchored line only once the anchor closes."),
		o("لنگر را به‌دلیل دیدن آینده تغییر نده.", "Do not move the anchor after seeing the future.")
	], c),
	"6:2": s("vwap", "market", o("فاصله از میانگین و محدودیت داده", "Distance and data limitations"), [
		o("شماره مظنه و HLC3 را مشاهده کن.", "Observe quote count and HLC3."),
		o("خط تجمعی را فقط با داده آشکار دنبال کن.", "Follow the cumulative line only from revealed data."),
		o("فاصله قیمت از میانگین سیگنال برگشت نیست.", "Distance from an average is not a reversal signal.")
	], c),
	"7:0": s("profile", "market", o("فعالیت مظنه در بازه قیمت", "Quote activity across price bins"), [
		o("بین قیمت و تعداد مظنه فرق بگذار.", "Separate price and quote count."),
		o("هر کندل تعداد مظنه‌های واقعی هر bin را اضافه می‌کند.", "Each bar adds actual observed quote counts to bins."),
		o("پروفایل حجم اجرای واقعی نیست.", "This profile is not executed-trade volume.")
	], c),
	"7:1": s("profile", "market", o("POC و گره‌های پروفایل", "POC and profile nodes"), [
		o("با آشکار شدن کندل‌ها هیستوگرام از تعداد مظنه ساخته می‌شود.", "Build the histogram from quotes as bars are revealed."),
		o("POC بیشترین bin در داده آشکار است؛ در تساوی قیمت کمتر.", "POC is the maximum revealed bin; ties choose the lower price."),
		o("گره پراهمیت یا کم‌فعالیت را بدون وعده واکنش بررسی کن.", "Compare high and low activity without promising reactions.")
	], c),
	"7:2": s("profile", "market", o("Value Area و حساسیت bin", "Value area and bin sensitivity"), [
		o("عرض bin را ۰٫۵ یا ۱ دلار انتخاب کن.", "Choose a $0.50 or $1 bin."),
		o("محدوده ۷۰٪ را از POC با binهای مجاور بزرگ‌تر گسترش بده.", "Expand the 70% area outward from POC toward larger neighboring bins."),
		o("با تغییر تعریف، نتیجه پروفایل تغییر می‌کند؛ ثبت فرضیه مهم است.", "Changing the definition changes the profile; record the hypothesis.")
	], c),
	"8:0": s("quotes", "market", o("مظنه و معاملات اجراشده", "Quotes versus executed trades"), [
		o("تعداد مظنه و فاصله Bid/Ask را مشاهده کن.", "Observe quote count and Bid/Ask spread."),
		o("آشکار شدن داده مظنه به معنی معامله انجام‌شده نیست.", "A revealed quote does not mean an executed trade."),
		o("داده سفارش واقعی در این منبع موجود نیست.", "Actual order/trade data are absent in this source.")
	], u),
	"8:1": s("concept", void 0, o("Delta/CVD؛ داده لازم و توقف", "Delta/CVD: required evidence and stop"), [
		o("حجم اجرای واقعی خرید و فروش مهاجم لازم است.", "Actual aggressor-side executed buy/sell volume is required."),
		o("فقط پس از وجود این داده، اختلاف و تجمع آن قابل محاسبه است.", "Only then is a difference and cumulative sum computable."),
		o("منبع فعلی صرفاً مظنه دارد؛ نتیجه UNKNOWN است.", "Current source contains quotes only; the result is UNKNOWN.")
	], d),
	"8:2": s("concept", void 0, o("جذب و واگرایی؛ شاهد یا ادعا", "Absorption and divergence: evidence versus claim"), [
		o("مشاهده قیمت را ثبت کن.", "Record price observation."),
		o("برای جذب، شاهد جریان اجرای معتبر و زمینه لازم است.", "Absorption needs qualified execution evidence and context."),
		o("بدون شاهد، نتیجه و برچسب را نامعلوم نگه دار.", "Without evidence, retain UNKNOWN instead of a label.")
	], d),
	"9:0": s("session", "session", o("ORB؛ تشکیل محدوده تاریخی", "ORB: historical opening-window formation"), [
		o("بازه آموزشی ۱۵ دقیقه از ۸ لندن است؛ بازار OTC افتتاح متمرکز ندارد.", "Study window starts 08:00 London for 15 minutes; OTC has no centralized open."),
		o("هنوز قبل از بسته‌شدن ۱۵ کندل، محدوده ثابت نیست.", "Before 15 bars close, the range is not fixed."),
		o("بعد از بسته‌شدن کندل پانزدهم، محدوده قابل اشاره است.", "After bar 15 closes, the range is known.")
	], l),
	"9:1": s("session", "session", o("عبور و بررسی بعد از محدوده", "Crossing and review after range"), [
		o("ابتدا هر ۱۵ کندل محدوده بسته شود.", "First close all 15 opening-window bars."),
		o("هر کندل بعدی را نسبت به سقف و کف مشاهده کن.", "Inspect later bars against the fixed high and low."),
		o("تأیید، بازآزمایی یا شکست ناموفق به تعریف مستقل نیاز دارد.", "Confirmation, retest or failure needs an independent definition.")
	], l),
	"9:2": s("session", "session", o("پنجره زمانی و تفاوت بازارها", "Session windows and market differences"), [
		o("زمان محلی لندن را با UTC ثبت کن.", "Record London local time and UTC."),
		o("تعریف بازه را پیش از آشکار شدن ادامه ثابت نگه دار.", "Keep the time-window definition fixed before revealing later bars."),
		o("تعریف پنجره بازار متفاوت را تعمیم نده.", "Do not generalize this window to other markets.")
	], l),
	"10:0": s("concept", void 0, o("پژوهش؛ تعریف قابل آزمون", "Research: testable definition"), [
		o("مشاهده را از فرضیه جدا کن.", "Separate observation from hypothesis."),
		o("تعریف، شرط ابطال، منبع و زمان شناخت را ثبت کن.", "Register definition, invalidation, source and knowledge time."),
		o("داده توسعه و آزمون نهایی را جدا نگه دار.", "Keep development and final test data separate.")
	], d),
	"10:1": s("structure", "structure", o("شاهد را به ترتیب زمانی آشکار کن", "Reveal evidence chronologically"), [
		o("قبل از پیوت تأییدشده، سطح را معلوم فرض نکن.", "Do not assume a level before its pivot is confirmed."),
		o("از داده بسته‌شده فقط تا زمان شناخت استفاده کن.", "Use closed data only up to the knowledge time."),
		o("شکست مشاهده شده، نه نتیجه آزمون یا استراتژی.", "Observed crossing, not a test result or strategy.")
	], l),
	"10:2": s("concept", void 0, o("مجهول، آزمون و بازتولید", "Unknowns, testing and reproducibility"), [
		o("شاهد موجود را فهرست کن.", "List available evidence."),
		o("داده و قواعد مفقود را UNKNOWN بنویس.", "Mark missing data or rules UNKNOWN."),
		o("قبل از نتیجه، نسخه داده و قواعد را برای بازتولید ثابت کن.", "Pin data and rules before reporting reproducible results.")
	], d),
	"11:0": s("concept", void 0, o("R و امید ریاضی؛ مسیر محاسبه", "R and expectancy: calculation flow"), [
		o("واحد ریسک فرضی R را پیش از محاسبه تعریف کن.", "Define the hypothetical risk unit R before calculation."),
		o("بزرگی برد و باخت و هزینه را جدا کن.", "Separate win magnitude, loss magnitude and cost."),
		o("امید ریاضی نمونه را با فرمول ثبت کن؛ به تنهایی اثبات سود نیست.", "Record sample expectancy with a formula; it does not prove profit.")
	], d),
	"11:1": s("concept", void 0, o("هزینه، افت و پراکندگی", "Cost, drawdown and dispersion"), [
		o("هزینه و لغزش را در فرضیه ثابت بنویس.", "Fix cost and slippage assumptions."),
		o("توزیع و افت سرمایه را از درصد برد جدا بررسی کن.", "Examine distribution and drawdown separately from win rate."),
		o("بدون دفتر معاملات واقعی، آمار واقعی گزارش نده.", "Do not report real statistics without an actual ledger.")
	], d),
	"11:2": s("concept", void 0, o("Walk-Forward؛ داده دیده‌نشده", "Walk-forward: unseen data"), [
		o("داده توسعه، اعتبارسنجی و آزمون را به ترتیب زمانی جدا کن.", "Separate development, validation and test chronologically."),
		o("تیون فقط روی توسعه؛ قواعد برای آزمون قفل شوند.", "Tune only on development; freeze rules before test."),
		o("نتیجه واقعی فقط بعد از اجرای آزمون، با محدودیت‌ها گزارش شود.", "Report actual results only after running the test, with limitations.")
	], d),
	"12:0": s("concept", void 0, o("ژورنال؛ مشاهده تا بازبینی", "Journal: observation to review"), [
		o("در لحظه، مشاهده و فرضیه را جدا بنویس.", "Record observations and hypotheses separately."),
		o("شرط ابطال و منبع را مشخص کن.", "Record invalidation and source."),
		o("خطای تکرارشونده را در مرور بعدی بررسی کن.", "Review recurring errors in the next session.")
	], d),
	"12:1": s("concept", void 0, o("اونس و مظنه؛ دو ابزار جدا", "XAUUSD and Mazaneh: separate instruments"), [
		o("نماد، واحد و زمان هر بازار را جدا ثبت کن.", "Record symbol, unit and time of each market separately."),
		o("همگامی واقعی نیازمند دو منبع زمان‌دار معتبر است.", "Real synchronization needs two qualified timestamped sources."),
		o("این داده فقط XAUUSD است؛ مقایسه مظنه UNKNOWN.", "This data is XAUUSD only; Mazaneh comparison is UNKNOWN.")
	], d),
	"12:2": s("concept", void 0, o("مرور فعال و ثبت نسخه", "Active recall and version tracking"), [
		o("به جای حفظ متن، مفهوم را از حافظه توضیح بده.", "Explain the concept from memory rather than memorizing text."),
		o("شاهد و خطا را با نسخه و تاریخ جدا ثبت کن.", "Record evidence and errors with version and date."),
		o("مرورهای بعدی را بر اساس پاسخ واقعی ادامه بده.", "Continue spaced review based on actual answers.")
	], d)
}, p = (e, t) => e[t === "fa" ? 0 : 1], m = r(), h = [
	2,
	-1,
	1,
	-1
], g = .25;
function _(e) {
	let t = [0], n = 0, r = 0;
	for (let i of e) {
		let e = t[t.length - 1] + i;
		t.push(e), n = Math.max(n, e), r = Math.max(r, n - e);
	}
	return {
		total: t.at(-1) ?? 0,
		path: t,
		drawdown: r,
		range: Math.max(...e) - Math.min(...e)
	};
}
var v = [
	["ناخالص", "Gross"],
	["پس از هزینه", "Net of cost"],
	["افت و پراکندگی", "Drawdown & dispersion"]
], y = [
	["در چهار نتیجه فرضی، دو برد و دو باخت داریم. مجموع ناخالص ۱ واحد است؛ فقط شمار بردها کافی نیست.", "Two positive and two negative hypothetical outcomes: gross sum is one unit. Counting wins alone is not enough."],
	["از هر چهار نتیجه ۰٫۲۵ واحد هزینه فرضی کم کن. مجموع ۱ واحد هزینه، مجموع خالص را به صفر می‌رساند.", "Subtract a hypothetical 0.25-unit cost from each of four outcomes. Total cost is one unit; net sum becomes zero."],
	["مسیر تجمعی خالص با ترتیب رخدادها ساخته می‌شود؛ بیشترین فاصله از سقف پیشین ۱٫۷۵ واحد و گستره نتایج ۳ واحد است. گستره فقط یک توصیف پراکندگی است.", "The cumulative net path respects event order: largest prior-peak-to-trough drawdown is 1.75 units and the outcome range is 3 units. Range is only one descriptive measure of dispersion."]
];
function b({ lang: e }) {
	let [t, n] = i.useState(0), r = (t, n) => p([t, n], e), a = t === 0 ? h : h.map((e) => e - g), o = _(a), s = (e) => 115 - e * 40, c = (e) => 55 + e * 92, l = (e) => 28 + e * 100;
	return /* @__PURE__ */ m.jsxs("section", {
		className: "bos-replay cost-drawdown",
		"data-cost-stage": "11:1",
		"data-step": t,
		lang: e,
		dir: e === "fa" ? "rtl" : "ltr",
		"aria-label": r("هزینه و افت فرضی", "Hypothetical cost and drawdown"),
		children: [
			/* @__PURE__ */ m.jsxs("div", {
				className: "bos-heading",
				children: [/* @__PURE__ */ m.jsx("h3", { children: r("اثر هزینه و ترتیب نتایج", "How cost and sequence change outcomes") }), /* @__PURE__ */ m.jsx("span", { children: r("مثال فرضی بدون داده بازار", "Synthetic, no market data") })]
			}),
			/* @__PURE__ */ m.jsx("ol", {
				className: "recall-sequence",
				"aria-label": r("مراحل مقایسه", "Comparison stages"),
				children: v.map((n, r) => /* @__PURE__ */ m.jsxs("li", {
					"aria-current": r === t ? "step" : void 0,
					children: [
						r + 1,
						" ",
						p(n, e)
					]
				}, r))
			}),
			/* @__PURE__ */ m.jsxs("figure", { children: [
				/* @__PURE__ */ m.jsxs("svg", {
					className: "bos-candle-scene evidence-graphic",
					viewBox: "0 0 460 205",
					role: "img",
					"aria-label": t === 2 ? r("مسیر تجمعی و افت فرضی", "Hypothetical cumulative path and drawdown") : r("چهار نتیجه فرضی مثبت و منفی", "Four hypothetical positive and negative outcomes"),
					children: [
						/* @__PURE__ */ m.jsx("rect", {
							width: "460",
							height: "205",
							rx: "12",
							fill: "#102536"
						}),
						/* @__PURE__ */ m.jsx("line", {
							x1: "26",
							x2: "434",
							y1: "115",
							y2: "115",
							stroke: "#d0dfeb",
							strokeDasharray: "5 5"
						}),
						t < 2 && /* @__PURE__ */ m.jsx("text", {
							"data-axis-origin": !0,
							x: "25",
							y: "107",
							fill: "#d0dfeb",
							fontSize: "13",
							children: "0"
						}),
						t < 2 ? a.map((e, t) => /* @__PURE__ */ m.jsxs("g", {
							"data-outcome": t + 1,
							"data-value": e,
							children: [
								/* @__PURE__ */ m.jsx("rect", {
									className: "cost-shape",
									x: c(t),
									width: "65",
									rx: "5",
									fill: e >= 0 ? "#7ce4c8" : "#ffb0ac",
									style: {
										y: Math.min(115, s(e)) + "px",
										height: Math.abs(e) * 40 + "px"
									}
								}),
								/* @__PURE__ */ m.jsxs("text", {
									x: c(t) + 32.5,
									y: e >= 0 ? s(e) - 9 : s(e) + 16,
									fill: "#edf5fa",
									textAnchor: "middle",
									fontSize: "15",
									children: [e > 0 ? "+" : "", e]
								}),
								/* @__PURE__ */ m.jsx("text", {
									x: c(t) + 32.5,
									y: "191",
									fill: "#d0dfeb",
									textAnchor: "middle",
									fontSize: "14",
									children: t + 1
								})
							]
						}, t)) : /* @__PURE__ */ m.jsxs("g", {
							className: "bos-enter",
							"data-drawdown": o.drawdown,
							children: [
								/* @__PURE__ */ m.jsx("path", {
									d: o.path.map((e, t) => (t === 0 ? "M" : "L") + l(t) + " " + s(e)).join(" "),
									fill: "none",
									stroke: "#7ce4c8",
									strokeWidth: "3"
								}),
								o.path.map((e, t) => /* @__PURE__ */ m.jsxs("g", {
									"data-cumulative": e,
									children: [/* @__PURE__ */ m.jsx("circle", {
										cx: l(t),
										cy: s(e),
										r: "5",
										fill: "#ffd27e"
									}), /* @__PURE__ */ m.jsx("text", {
										x: l(t),
										y: s(e) - 10,
										fill: "#edf5fa",
										fontSize: "13",
										textAnchor: "middle",
										children: e
									})]
								}, t)),
								/* @__PURE__ */ m.jsx("line", {
									x1: l(1),
									x2: l(4),
									y1: s(1.75),
									y2: s(1.75),
									stroke: "#ffd27e",
									strokeDasharray: "4 4"
								}),
								/* @__PURE__ */ m.jsx("line", {
									x1: "437",
									x2: "437",
									y1: s(1.75),
									y2: s(0),
									stroke: "#ffd27e",
									strokeWidth: "3"
								}),
								/* @__PURE__ */ m.jsxs("text", {
									x: "420",
									y: "163",
									textAnchor: "end",
									fill: "#ffd27e",
									fontSize: "14",
									children: [r("افت", "Drawdown"), " 1.75"]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ m.jsxs("div", {
					className: "cost-metrics",
					children: [/* @__PURE__ */ m.jsxs("span", { children: [/* @__PURE__ */ m.jsx("small", { children: r("مجموع", "Total") }), /* @__PURE__ */ m.jsx("b", {
						dir: "ltr",
						"data-example-total": o.total,
						children: o.total
					})] }), t === 2 && /* @__PURE__ */ m.jsxs(m.Fragment, { children: [/* @__PURE__ */ m.jsxs("span", { children: [/* @__PURE__ */ m.jsx("small", { children: r("بیشترین افت", "Max drawdown") }), /* @__PURE__ */ m.jsx("b", {
						dir: "ltr",
						children: o.drawdown
					})] }), /* @__PURE__ */ m.jsxs("span", { children: [/* @__PURE__ */ m.jsx("small", { children: r("گستره نتایج", "Outcome range") }), /* @__PURE__ */ m.jsx("b", {
						dir: "ltr",
						children: o.range
					})] })] })]
				}),
				/* @__PURE__ */ m.jsx("figcaption", {
					role: "status",
					children: p(y[t], e)
				})
			] }),
			/* @__PURE__ */ m.jsxs("div", {
				className: "bos-controls",
				children: [
					/* @__PURE__ */ m.jsx("button", {
						disabled: t === 0,
						onClick: () => n(Math.max(0, t - 1)),
						children: r("قبلی", "Previous")
					}),
					/* @__PURE__ */ m.jsxs("output", {
						dir: "ltr",
						"aria-label": r("مرحله", "Step"),
						children: [t + 1, " / 3"]
					}),
					/* @__PURE__ */ m.jsx("button", {
						disabled: t === 2,
						onClick: () => n(Math.min(2, t + 1)),
						children: r("بعدی", "Next")
					}),
					/* @__PURE__ */ m.jsx("button", {
						onClick: () => n(0),
						children: r("شروع دوباره", "Restart")
					})
				]
			}),
			/* @__PURE__ */ m.jsx("p", {
				className: "bos-note",
				children: r("واحدها و هزینه‌ها ساختگی‌اند؛ این نمایش نتیجه واقعی، مدل بازده یا پیشنهاد معامله نیست.", "Units and costs are hypothetical. This is not an actual result, return model or trading recommendation.")
			})
		]
	});
}
// .english-src/WalkForwardStage.tsx
var x = [
	["توسعه", "Development"],
	["قفل قواعد", "Freeze rules"],
	["آزمون دیده‌نشده", "Unseen test"]
], S = [
	["نمونه‌های ۱ تا ۴ تنها برای توسعه فرضیه‌اند؛ آزمون آینده بسته است.", "Samples 1–4 are development only; future test is sealed."],
	["نمونه‌های ۵ و ۶ برای اعتبارسنجی جداگانه‌اند. قواعد را پیش از آزمون نهایی قفل کن؛ از آینده برای تیون استفاده نکن.", "Samples 5–6 are separate validation. Freeze rules before final testing; never tune using future data."],
	["اکنون نمونه‌های ۷ و ۸ آشکار می‌شوند. فقط بعد از اجرای آزمون، نتیجه معتبر گزارش می‌شود؛ این مثال هیچ نتیجه معاملاتی ندارد.", "Samples 7–8 are now revealed. Only after running the test may an actual result be reported; this example contains no trading results."]
];
function C({ lang: e }) {
	let [t, n] = i.useState(0), r = (t, n) => p([t, n], e);
	function a(e) {
		n(Math.max(0, Math.min(2, e)));
	}
	let o = [
		["توسعه", "Development"],
		["اعتبارسنجی", "Validation"],
		["آزمون نهایی", "Final test"]
	];
	return /* @__PURE__ */ m.jsxs("section", {
		className: "bos-replay recall-replay",
		"data-walk-forward-stage": "11:2",
		lang: e,
		dir: e === "fa" ? "rtl" : "ltr",
		"aria-label": r("تقسیم زمانی داده", "Chronological data partition"),
		children: [
			/* @__PURE__ */ m.jsxs("div", {
				className: "bos-heading",
				children: [/* @__PURE__ */ m.jsx("h3", { children: r("توسعه، قفل، آزمون", "Develop, freeze, test") }), /* @__PURE__ */ m.jsx("span", { children: r("مثال تألیفی بدون داده بازار", "Original example, no market data") })]
			}),
			/* @__PURE__ */ m.jsx("ol", {
				className: "recall-sequence",
				"aria-label": r("مراحل پژوهش", "Research stages"),
				children: x.map((n, r) => /* @__PURE__ */ m.jsxs("li", {
					"aria-current": t === r ? "step" : void 0,
					children: [
						r + 1,
						" ",
						p(n, e)
					]
				}, r))
			}),
			/* @__PURE__ */ m.jsxs("figure", { children: [/* @__PURE__ */ m.jsxs("svg", {
				className: "bos-candle-scene evidence-graphic",
				"data-static": "false",
				viewBox: "0 0 490 170",
				role: "img",
				"aria-label": r("هشت نمونه زمانی: توسعه، اعتبارسنجی، آزمون نهایی", "Eight chronological samples: development, validation, final test"),
				children: [
					/* @__PURE__ */ m.jsx("rect", {
						width: "490",
						height: "170",
						rx: "12",
						fill: "#102536"
					}),
					[
						0,
						1,
						2
					].map((t) => {
						let n = [
							20,
							246,
							360
						][t], r = [
							216,
							104,
							104
						][t];
						return /* @__PURE__ */ m.jsxs("g", { children: [/* @__PURE__ */ m.jsx("rect", {
							x: n,
							y: "25",
							width: r,
							height: "110",
							rx: "8",
							fill: "#1e394a",
							stroke: "#718fa5"
						}), /* @__PURE__ */ m.jsx("text", {
							x: n + r / 2,
							y: "43",
							fill: "#edf5fa",
							fontSize: "12",
							textAnchor: "middle",
							children: p(o[t], e)
						})] }, t);
					}),
					Array.from({ length: 8 }, (e, n) => {
						let r = n < 4 ? 0 : n < 6 ? 1 : 2, i = r <= t, a = 26 + 56 * n;
						return /* @__PURE__ */ m.jsxs("g", {
							"data-sample": n + 1,
							"data-phase": r,
							"data-known": i,
							children: [/* @__PURE__ */ m.jsx("rect", {
								x: a,
								y: "64",
								width: "47",
								height: "46",
								rx: "6",
								fill: i ? [
									"#7ce4c8",
									"#ffd27e",
									"#b6d7fd"
								][r] : "#395365",
								className: i && r === t ? "bos-enter" : ""
							}), /* @__PURE__ */ m.jsx("text", {
								x: a + 23.5,
								y: "92",
								textAnchor: "middle",
								fill: i ? "#102536" : "#edf5fa",
								children: i ? n + 1 : "—"
							})]
						}, n + ":" + i);
					}),
					/* @__PURE__ */ m.jsx("line", {
						x1: "20",
						x2: "470",
						y1: "145",
						y2: "145",
						stroke: "#a9c5d8",
						strokeWidth: "2"
					}),
					/* @__PURE__ */ m.jsx("path", {
						d: "M470 145L462 140M470 145L462 150",
						stroke: "#a9c5d8",
						strokeWidth: "2"
					}),
					/* @__PURE__ */ m.jsx("text", {
						x: "20",
						y: "162",
						fill: "#edf5fa",
						children: r("زمان", "Time")
					}),
					t >= 1 && /* @__PURE__ */ m.jsxs("g", {
						"data-rules-frozen": "yes",
						children: [/* @__PURE__ */ m.jsx("line", {
							x1: "352",
							x2: "352",
							y1: "20",
							y2: "137",
							stroke: "#ffd27e",
							strokeWidth: "2",
							strokeDasharray: "4 3"
						}), /* @__PURE__ */ m.jsx("text", {
							x: "352",
							y: "16",
							fill: "#ffd27e",
							textAnchor: "middle",
							children: r("قفل", "FREEZE")
						})]
					})
				]
			}), /* @__PURE__ */ m.jsx("figcaption", {
				role: "status",
				children: p(S[t], e)
			})] }),
			/* @__PURE__ */ m.jsxs("div", {
				className: "bos-controls",
				children: [
					/* @__PURE__ */ m.jsx("button", {
						disabled: t === 0,
						onClick: () => a(t - 1),
						children: r("قبلی", "Previous")
					}),
					/* @__PURE__ */ m.jsxs("output", {
						dir: "ltr",
						"aria-label": r("مرحله", "Step"),
						children: [t + 1, " / 3"]
					}),
					/* @__PURE__ */ m.jsx("button", {
						disabled: t === 2,
						onClick: () => a(t + 1),
						children: r("بعدی", "Next")
					}),
					/* @__PURE__ */ m.jsx("button", {
						onClick: () => a(0),
						children: r("شروع دوباره", "Restart")
					})
				]
			}),
			/* @__PURE__ */ m.jsx("p", {
				className: "bos-note",
				children: r("نمونه‌های شماره‌دار، واحد زمانی ساختگی‌اند؛ هیچ بازده، سیگنال یا نتیجه واقعی نمایش داده نمی‌شود.", "Numbered samples are synthetic time units; no return, signal, or actual result is shown.")
			})
		]
	});
}
// .english-src/RecallReplayStage.tsx
var w = [
	["بازیابی", "Recall"],
	["تطبیق", "Compare"],
	["ثبت و مرور", "Record & review"]
], ee = [
	["بدون نگاه به جواب، سه موردی را که باید در دفتر یادگیری ثبت شوند به خاطر بیاور.", "Without viewing the answer, recall three items that belong in a learning journal."],
	["پاسخ خود را با سه جزء ثبت‌شده مقایسه کن: شاهد، خطا و نسخهٔ تاریخ‌دار.", "Compare your recall with three recorded elements: evidence, error, and a dated version."],
	["خطای باقی‌مانده را به مرور بعدی منتقل کن. پاسخ واقعی تو تعیین می‌کند چه چیزی دوباره تمرین شود.", "Carry the remaining error into the next review. Your actual answer determines what to practice again."]
], T = [
	["شاهد مشاهده‌شده", "Observed evidence"],
	["خطای پاسخ", "Answer error"],
	["نسخه و تاریخ", "Version and date"]
];
function E({ lang: e }) {
	let [t, n] = i.useState(0), [r, a] = i.useState(null), o = (t, n) => p([t, n], e);
	function s(e) {
		n(e), e === 0 && a(null);
	}
	return /* @__PURE__ */ m.jsxs("section", {
		className: "bos-replay recall-replay",
		"data-recall-stage": "12:2",
		dir: e === "fa" ? "rtl" : "ltr",
		lang: e,
		"aria-label": o("مرور فعال و ثبت نسخه", "Active recall and version tracking"),
		children: [
			/* @__PURE__ */ m.jsxs("div", {
				className: "bos-heading",
				children: [/* @__PURE__ */ m.jsx("h3", { children: o("بازیابی، مقایسه، مرور", "Recall, compare, review") }), /* @__PURE__ */ m.jsx("span", { children: o("تمرین آموزشی تألیفی", "Original learning exercise") })]
			}),
			/* @__PURE__ */ m.jsx("ol", {
				className: "recall-sequence",
				"aria-label": o("مسیر مرور", "Review sequence"),
				children: w.map((n, r) => /* @__PURE__ */ m.jsxs("li", {
					"aria-current": t === r ? "step" : void 0,
					children: [
						/* @__PURE__ */ m.jsx("span", { children: r + 1 }),
						" ",
						p(n, e)
					]
				}, r))
			}),
			/* @__PURE__ */ m.jsxs("div", {
				className: "recall-scene",
				children: [
					/* @__PURE__ */ m.jsx("p", {
						role: "status",
						children: p(ee[t], e)
					}),
					t === 0 ? /* @__PURE__ */ m.jsx("p", {
						className: "recall-question",
						children: o("قبل از ورق زدن، پاسخ را با صدای بلند بگو یا بنویس.", "Say or write your answer before reviewing.")
					}) : /* @__PURE__ */ m.jsx("ul", {
						className: "recall-facts",
						children: T.map((t, n) => /* @__PURE__ */ m.jsx("li", {
							style: { animationDelay: `${n * 60}ms` },
							children: p(t, e)
						}, n))
					}),
					t === 1 && /* @__PURE__ */ m.jsxs("fieldset", {
						className: "recall-response",
						children: [
							/* @__PURE__ */ m.jsx("legend", { children: o("چند مورد را به یاد آوردی؟", "How many did you recall?") }),
							/* @__PURE__ */ m.jsxs("label", { children: [/* @__PURE__ */ m.jsx("input", {
								type: "radio",
								name: "recall-outcome",
								checked: r === "correct",
								onChange: () => a("correct")
							}), o("هر سه", "All three")] }),
							/* @__PURE__ */ m.jsxs("label", { children: [/* @__PURE__ */ m.jsx("input", {
								type: "radio",
								name: "recall-outcome",
								checked: r === "partial",
								onChange: () => a("partial")
							}), o("کمتر از سه", "Fewer than three")] })
						]
					}),
					t === 2 && /* @__PURE__ */ m.jsx("p", {
						className: "recall-question",
						children: r === "correct" ? o("همه موارد را به خاطر آوردی؛ در مرور بعدی بدون نگاه مجدد بررسی کن.", "You recalled all three; check again without looking in your next review.") : r === "partial" ? o("موارد فراموش‌شده را ثبت کن و در مرور بعدی اول از آنها شروع کن.", "Record missed elements and start with them in your next review.") : o("پاسخی ثبت نکردی؛ می‌توانی به مرحله تطبیق برگردی.", "No response recorded; return to comparison if you want to record one.")
					})
				]
			}, t),
			/* @__PURE__ */ m.jsxs("div", {
				className: "bos-controls",
				children: [
					/* @__PURE__ */ m.jsx("button", {
						disabled: t === 0,
						onClick: () => s(t - 1),
						children: o("قبلی", "Previous")
					}),
					/* @__PURE__ */ m.jsxs("output", {
						dir: "ltr",
						"aria-label": o("مرحله", "Step"),
						children: [t + 1, " / 3"]
					}),
					/* @__PURE__ */ m.jsx("button", {
						disabled: t === 2,
						onClick: () => s(t + 1),
						children: t === 0 ? o("دیدن پاسخ", "Review answer") : o("مرحله بعد", "Next step")
					}),
					/* @__PURE__ */ m.jsx("button", {
						onClick: () => s(0),
						children: o("شروع دوباره", "Restart")
					})
				]
			}),
			/* @__PURE__ */ m.jsx("p", {
				className: "bos-note",
				children: o("این تمرین نمره، سیگنال یا نتیجهٔ معاملاتی تولید نمی‌کند.", "This exercise provides no grade, signal, or trading result.")
			})
		]
	});
}
// .english-src/motionData.ts
var D = {
	meta: {
		instrument: "XAUUSD OTC quote midpoint",
		timeframe: "M1",
		timestampSemantics: "UTC bar close",
		volumeKind: "quote tick count (not executed volume)",
		spreadKind: "last ask minus bid within closed minute",
		sourceUrl: "https://huggingface.co/datasets/CarlosSilva1/xauusd-ticks/tree/d14fc64dc3b0452732e60662d94b500a6bb3d534",
		sourceSha256: "6bfe6e2d128220386f6c4b118a843af410dcdfa1e6b30aa8c58146c87a52b1b4",
		derivedCsvSha256: "bef695963f3008902de1f54703c1bc331cf2c990f66cb3b7d44bc547f6f4a0d7",
		license: "CC BY 4.0 — Silva, C. (2026), XAU/USD Tick Data; derived educational observations",
		sourceRows: 832670,
		sourceClosedBars: 2577,
		seriesRows: 180,
		noLiveData: !0,
		noSignal: !0
	},
	series: {
		market: {
			bars: [
				[
					"2026-04-01T00:02:00Z",
					4698.09,
					4699.86,
					4694.8685,
					4696.42,
					430,
					.99
				],
				[
					"2026-04-01T00:03:00Z",
					4696.46,
					4698.76,
					4693.88,
					4697.8,
					307,
					.99
				],
				[
					"2026-04-01T00:04:00Z",
					4697.855,
					4700.51,
					4697.855,
					4699.42,
					333,
					.99
				],
				[
					"2026-04-01T00:05:00Z",
					4699.5415,
					4699.9865,
					4697.04,
					4699.0385,
					262,
					.987
				],
				[
					"2026-04-01T00:06:00Z",
					4699.04,
					4703.22,
					4697.6585,
					4702.44,
					318,
					.99
				],
				[
					"2026-04-01T00:07:00Z",
					4702.41,
					4704.81,
					4700.87,
					4700.95,
					412,
					.99
				],
				[
					"2026-04-01T00:08:00Z",
					4701.19,
					4702.135,
					4697.6,
					4699.24,
					294,
					.99
				],
				[
					"2026-04-01T00:09:00Z",
					4699.26,
					4703.14,
					4699.02,
					4702.1,
					299,
					.99
				],
				[
					"2026-04-01T00:10:00Z",
					4702.09,
					4703.26,
					4700.95,
					4701.0785,
					229,
					.967
				],
				[
					"2026-04-01T00:11:00Z",
					4701.0685,
					4701.0685,
					4698.1,
					4698.28,
					289,
					.99
				],
				[
					"2026-04-01T00:12:00Z",
					4698.11,
					4698.87,
					4695.5765,
					4695.6215,
					287,
					.947
				],
				[
					"2026-04-01T00:13:00Z",
					4695.31,
					4696.97,
					4694.3315,
					4695.46,
					232,
					.99
				],
				[
					"2026-04-01T00:14:00Z",
					4695.4485,
					4700.43,
					4694.39,
					4700.25,
					240,
					.99
				],
				[
					"2026-04-01T00:15:00Z",
					4700.27,
					4705,
					4699.7065,
					4703.28,
					231,
					.99
				],
				[
					"2026-04-01T00:16:00Z",
					4703.2415,
					4710.06,
					4702.6,
					4705.0415,
					372,
					.907
				],
				[
					"2026-04-01T00:17:00Z",
					4705.0565,
					4706.2315,
					4702.6865,
					4704.64,
					360,
					.99
				],
				[
					"2026-04-01T00:18:00Z",
					4704.7615,
					4711.1785,
					4704.7615,
					4710.7635,
					344,
					.857
				],
				[
					"2026-04-01T00:19:00Z",
					4710.7985,
					4712.76,
					4708.9365,
					4709.0515,
					334,
					.987
				],
				[
					"2026-04-01T00:20:00Z",
					4709.0615,
					4710.6015,
					4706.4115,
					4707.2465,
					303,
					.937
				],
				[
					"2026-04-01T00:21:00Z",
					4707.1365,
					4710.15,
					4706.8115,
					4708.0915,
					287,
					.987
				],
				[
					"2026-04-01T00:22:00Z",
					4708.1015,
					4708.9115,
					4706.44,
					4708.76,
					194,
					.99
				],
				[
					"2026-04-01T00:23:00Z",
					4708.44,
					4710.2785,
					4705.94,
					4710.1485,
					308,
					.827
				],
				[
					"2026-04-01T00:24:00Z",
					4710.1385,
					4710.2385,
					4707.1435,
					4709.15,
					432,
					.99
				],
				[
					"2026-04-01T00:25:00Z",
					4709.18,
					4714.7,
					4708.8885,
					4714.58,
					345,
					.99
				],
				[
					"2026-04-01T00:26:00Z",
					4714.56,
					4718.5385,
					4713.78,
					4716.5885,
					461,
					.887
				],
				[
					"2026-04-01T00:27:00Z",
					4716.5935,
					4719.0735,
					4716.4235,
					4717.6985,
					382,
					.887
				],
				[
					"2026-04-01T00:28:00Z",
					4717.7035,
					4717.7685,
					4714.95,
					4717.41,
					250,
					.99
				],
				[
					"2026-04-01T00:29:00Z",
					4716.93,
					4722.08,
					4716.74,
					4719.7,
					334,
					.99
				],
				[
					"2026-04-01T00:30:00Z",
					4719.72,
					4722.0235,
					4719.72,
					4722.0035,
					281,
					.817
				],
				[
					"2026-04-01T00:31:00Z",
					4721.9985,
					4722.7885,
					4719.1285,
					4720.3985,
					399,
					.967
				],
				[
					"2026-04-01T00:32:00Z",
					4720.4035,
					4720.49,
					4715.88,
					4716.055,
					256,
					1
				],
				[
					"2026-04-01T00:33:00Z",
					4716.035,
					4717.485,
					4713.7165,
					4715.13,
					229,
					.99
				],
				[
					"2026-04-01T00:34:00Z",
					4715.0415,
					4715.0515,
					4711.4665,
					4713.68,
					347,
					.99
				],
				[
					"2026-04-01T00:35:00Z",
					4713.65,
					4713.65,
					4704.355,
					4705.605,
					352,
					1
				],
				[
					"2026-04-01T00:36:00Z",
					4705.61,
					4707.06,
					4703.82,
					4706.8035,
					278,
					.937
				],
				[
					"2026-04-01T00:37:00Z",
					4706.51,
					4707.16,
					4705.2085,
					4705.3135,
					165,
					.877
				]
			],
			start: "2026-04-01T00:02:00Z",
			end: "2026-04-01T00:37:00Z",
			quoteProfileBinsHalfDollar: [
				[
					[9389, 1],
					[9390, 4],
					[9391, 7],
					[9392, 53],
					[9393, 78],
					[9394, 86],
					[9395, 77],
					[9396, 34],
					[9397, 37],
					[9398, 13],
					[9399, 40]
				],
				[
					[9387, 7],
					[9388, 12],
					[9389, 68],
					[9390, 37],
					[9391, 16],
					[9392, 24],
					[9393, 18],
					[9394, 46],
					[9395, 50],
					[9396, 21],
					[9397, 8]
				],
				[
					[9395, 5],
					[9396, 27],
					[9397, 69],
					[9398, 87],
					[9399, 106],
					[9400, 38],
					[9401, 1]
				],
				[
					[9394, 62],
					[9395, 80],
					[9396, 9],
					[9397, 36],
					[9398, 39],
					[9399, 36]
				],
				[
					[9395, 7],
					[9396, 18],
					[9397, 51],
					[9398, 42],
					[9399, 68],
					[9400, 22],
					[9401, 15],
					[9402, 28],
					[9403, 8],
					[9404, 31],
					[9405, 21],
					[9406, 7]
				],
				[
					[9401, 2],
					[9402, 4],
					[9403, 15],
					[9404, 48],
					[9405, 67],
					[9406, 95],
					[9407, 112],
					[9408, 60],
					[9409, 9]
				],
				[
					[9395, 16],
					[9396, 74],
					[9397, 51],
					[9398, 26],
					[9399, 31],
					[9400, 15],
					[9401, 26],
					[9402, 43],
					[9403, 8],
					[9404, 4]
				],
				[
					[9398, 10],
					[9399, 15],
					[9400, 15],
					[9401, 4],
					[9402, 65],
					[9403, 35],
					[9404, 65],
					[9405, 80],
					[9406, 10]
				],
				[
					[9401, 4],
					[9402, 100],
					[9403, 64],
					[9404, 33],
					[9405, 15],
					[9406, 13]
				],
				[
					[9396, 76],
					[9397, 114],
					[9398, 59],
					[9399, 33],
					[9400, 6],
					[9402, 1]
				],
				[
					[9391, 56],
					[9392, 88],
					[9393, 1],
					[9394, 1],
					[9395, 59],
					[9396, 32],
					[9397, 50]
				],
				[
					[9388, 5],
					[9389, 9],
					[9390, 55],
					[9391, 107],
					[9392, 50],
					[9393, 6]
				],
				[
					[9388, 3],
					[9389, 13],
					[9390, 44],
					[9391, 15],
					[9392, 26],
					[9393, 33],
					[9394, 4],
					[9395, 10],
					[9396, 12],
					[9397, 20],
					[9398, 8],
					[9399, 37],
					[9400, 15]
				],
				[
					[9399, 2],
					[9400, 22],
					[9401, 35],
					[9402, 14],
					[9403, 27],
					[9404, 14],
					[9405, 23],
					[9406, 18],
					[9407, 32],
					[9408, 41],
					[9409, 2],
					[9410, 1]
				],
				[
					[9405, 25],
					[9406, 47],
					[9407, 6],
					[9408, 11],
					[9409, 18],
					[9410, 12],
					[9411, 18],
					[9412, 24],
					[9413, 9],
					[9414, 26],
					[9415, 42],
					[9416, 53],
					[9417, 48],
					[9418, 14],
					[9419, 18],
					[9420, 1]
				],
				[
					[9405, 8],
					[9406, 44],
					[9407, 139],
					[9408, 84],
					[9409, 15],
					[9410, 52],
					[9411, 2],
					[9412, 16]
				],
				[
					[9409, 1],
					[9410, 5],
					[9411, 23],
					[9413, 2],
					[9414, 9],
					[9415, 10],
					[9416, 16],
					[9417, 10],
					[9418, 32],
					[9419, 110],
					[9420, 78],
					[9421, 39],
					[9422, 9]
				],
				[
					[9417, 6],
					[9418, 15],
					[9419, 17],
					[9420, 35],
					[9421, 40],
					[9422, 100],
					[9423, 73],
					[9424, 42],
					[9425, 6]
				],
				[
					[9412, 33],
					[9413, 87],
					[9414, 49],
					[9415, 6],
					[9416, 4],
					[9417, 7],
					[9418, 45],
					[9419, 32],
					[9420, 28],
					[9421, 12]
				],
				[
					[9413, 9],
					[9414, 49],
					[9415, 21],
					[9416, 10],
					[9417, 86],
					[9418, 62],
					[9419, 42],
					[9420, 8]
				],
				[
					[9412, 4],
					[9413, 74],
					[9414, 50],
					[9415, 23],
					[9416, 28],
					[9417, 15]
				],
				[
					[9411, 4],
					[9412, 19],
					[9413, 14],
					[9414, 17],
					[9415, 41],
					[9416, 65],
					[9417, 31],
					[9418, 1],
					[9419, 71],
					[9420, 45]
				],
				[
					[9414, 9],
					[9415, 79],
					[9416, 120],
					[9417, 135],
					[9418, 53],
					[9419, 19],
					[9420, 17]
				],
				[
					[9417, 11],
					[9418, 25],
					[9419, 28],
					[9420, 4],
					[9421, 11],
					[9422, 8],
					[9423, 9],
					[9424, 32],
					[9425, 112],
					[9426, 51],
					[9427, 14],
					[9428, 26],
					[9429, 14]
				],
				[
					[9427, 2],
					[9428, 6],
					[9429, 18],
					[9430, 8],
					[9431, 12],
					[9432, 29],
					[9433, 67],
					[9434, 209],
					[9435, 104],
					[9436, 5],
					[9437, 1]
				],
				[
					[9432, 7],
					[9433, 87],
					[9434, 83],
					[9435, 63],
					[9436, 49],
					[9437, 86],
					[9438, 7]
				],
				[
					[9429, 4],
					[9430, 59],
					[9431, 63],
					[9432, 51],
					[9433, 33],
					[9434, 21],
					[9435, 19]
				],
				[
					[9433, 15],
					[9434, 4],
					[9435, 21],
					[9436, 32],
					[9437, 43],
					[9438, 97],
					[9439, 74],
					[9440, 9],
					[9441, 9],
					[9442, 16],
					[9443, 9],
					[9444, 5]
				],
				[
					[9439, 7],
					[9440, 14],
					[9441, 43],
					[9442, 139],
					[9443, 76],
					[9444, 2]
				],
				[
					[9438, 25],
					[9439, 22],
					[9440, 8],
					[9441, 107],
					[9442, 56],
					[9443, 59],
					[9444, 110],
					[9445, 12]
				],
				[
					[9431, 3],
					[9432, 42],
					[9433, 51],
					[9434, 37],
					[9435, 10],
					[9436, 16],
					[9437, 23],
					[9438, 47],
					[9439, 13],
					[9440, 14]
				],
				[
					[9427, 17],
					[9428, 7],
					[9429, 14],
					[9430, 55],
					[9431, 27],
					[9432, 44],
					[9433, 37],
					[9434, 28]
				],
				[
					[9422, 1],
					[9423, 17],
					[9424, 14],
					[9425, 113],
					[9426, 115],
					[9427, 61],
					[9428, 18],
					[9429, 4],
					[9430, 4]
				],
				[
					[9408, 2],
					[9409, 3],
					[9410, 10],
					[9411, 4],
					[9415, 3],
					[9416, 5],
					[9417, 10],
					[9418, 4],
					[9419, 51],
					[9420, 44],
					[9421, 29],
					[9422, 8],
					[9423, 69],
					[9424, 35],
					[9425, 49],
					[9426, 25],
					[9427, 1]
				],
				[
					[9407, 13],
					[9408, 34],
					[9409, 36],
					[9410, 41],
					[9411, 90],
					[9412, 10],
					[9413, 51],
					[9414, 3]
				],
				[
					[9410, 36],
					[9411, 52],
					[9412, 40],
					[9413, 32],
					[9414, 5]
				]
			]
		},
		structure: {
			bars: [
				[
					"2026-04-01T00:10:00Z",
					4702.09,
					4703.26,
					4700.95,
					4701.0785,
					229,
					.967
				],
				[
					"2026-04-01T00:11:00Z",
					4701.0685,
					4701.0685,
					4698.1,
					4698.28,
					289,
					.99
				],
				[
					"2026-04-01T00:12:00Z",
					4698.11,
					4698.87,
					4695.5765,
					4695.6215,
					287,
					.947
				],
				[
					"2026-04-01T00:13:00Z",
					4695.31,
					4696.97,
					4694.3315,
					4695.46,
					232,
					.99
				],
				[
					"2026-04-01T00:14:00Z",
					4695.4485,
					4700.43,
					4694.39,
					4700.25,
					240,
					.99
				],
				[
					"2026-04-01T00:15:00Z",
					4700.27,
					4705,
					4699.7065,
					4703.28,
					231,
					.99
				],
				[
					"2026-04-01T00:16:00Z",
					4703.2415,
					4710.06,
					4702.6,
					4705.0415,
					372,
					.907
				],
				[
					"2026-04-01T00:17:00Z",
					4705.0565,
					4706.2315,
					4702.6865,
					4704.64,
					360,
					.99
				],
				[
					"2026-04-01T00:18:00Z",
					4704.7615,
					4711.1785,
					4704.7615,
					4710.7635,
					344,
					.857
				],
				[
					"2026-04-01T00:19:00Z",
					4710.7985,
					4712.76,
					4708.9365,
					4709.0515,
					334,
					.987
				],
				[
					"2026-04-01T00:20:00Z",
					4709.0615,
					4710.6015,
					4706.4115,
					4707.2465,
					303,
					.937
				],
				[
					"2026-04-01T00:21:00Z",
					4707.1365,
					4710.15,
					4706.8115,
					4708.0915,
					287,
					.987
				],
				[
					"2026-04-01T00:22:00Z",
					4708.1015,
					4708.9115,
					4706.44,
					4708.76,
					194,
					.99
				],
				[
					"2026-04-01T00:23:00Z",
					4708.44,
					4710.2785,
					4705.94,
					4710.1485,
					308,
					.827
				],
				[
					"2026-04-01T00:24:00Z",
					4710.1385,
					4710.2385,
					4707.1435,
					4709.15,
					432,
					.99
				],
				[
					"2026-04-01T00:25:00Z",
					4709.18,
					4714.7,
					4708.8885,
					4714.58,
					345,
					.99
				],
				[
					"2026-04-01T00:26:00Z",
					4714.56,
					4718.5385,
					4713.78,
					4716.5885,
					461,
					.887
				],
				[
					"2026-04-01T00:27:00Z",
					4716.5935,
					4719.0735,
					4716.4235,
					4717.6985,
					382,
					.887
				],
				[
					"2026-04-01T00:28:00Z",
					4717.7035,
					4717.7685,
					4714.95,
					4717.41,
					250,
					.99
				],
				[
					"2026-04-01T00:29:00Z",
					4716.93,
					4722.08,
					4716.74,
					4719.7,
					334,
					.99
				],
				[
					"2026-04-01T00:30:00Z",
					4719.72,
					4722.0235,
					4719.72,
					4722.0035,
					281,
					.817
				],
				[
					"2026-04-01T00:31:00Z",
					4721.9985,
					4722.7885,
					4719.1285,
					4720.3985,
					399,
					.967
				],
				[
					"2026-04-01T00:32:00Z",
					4720.4035,
					4720.49,
					4715.88,
					4716.055,
					256,
					1
				],
				[
					"2026-04-01T00:33:00Z",
					4716.035,
					4717.485,
					4713.7165,
					4715.13,
					229,
					.99
				],
				[
					"2026-04-01T00:34:00Z",
					4715.0415,
					4715.0515,
					4711.4665,
					4713.68,
					347,
					.99
				],
				[
					"2026-04-01T00:35:00Z",
					4713.65,
					4713.65,
					4704.355,
					4705.605,
					352,
					1
				],
				[
					"2026-04-01T00:36:00Z",
					4705.61,
					4707.06,
					4703.82,
					4706.8035,
					278,
					.937
				],
				[
					"2026-04-01T00:37:00Z",
					4706.51,
					4707.16,
					4705.2085,
					4705.3135,
					165,
					.877
				],
				[
					"2026-04-01T00:38:00Z",
					4705.2985,
					4706.0785,
					4700.1835,
					4702.6665,
					281,
					.977
				],
				[
					"2026-04-01T00:39:00Z",
					4702.66,
					4705.59,
					4702.47,
					4704.2,
					315,
					.99
				],
				[
					"2026-04-01T00:40:00Z",
					4704.18,
					4705.79,
					4703.3065,
					4704.39,
					150,
					.99
				],
				[
					"2026-04-01T00:41:00Z",
					4704.4315,
					4706.0165,
					4704.41,
					4705.26,
					168,
					.99
				],
				[
					"2026-04-01T00:42:00Z",
					4705.24,
					4706.97,
					4704.37,
					4706.68,
					208,
					.99
				],
				[
					"2026-04-01T00:43:00Z",
					4706.77,
					4706.88,
					4703.84,
					4704.25,
					167,
					.99
				],
				[
					"2026-04-01T00:44:00Z",
					4704.23,
					4705.7,
					4703.78,
					4704.92,
					117,
					.99
				],
				[
					"2026-04-01T00:45:00Z",
					4704.9815,
					4706.65,
					4704.95,
					4706.6,
					154,
					.99
				]
			],
			start: "2026-04-01T00:10:00Z",
			end: "2026-04-01T00:45:00Z",
			event: {
				pivotIndex: 9,
				knownIndex: 11,
				breakIndex: 15,
				level: 4712.76,
				direction: "high",
				kind: "confirmed_high_closed_break_observation"
			}
		},
		sweep: {
			bars: [
				[
					"2026-04-01T00:42:00Z",
					4705.24,
					4706.97,
					4704.37,
					4706.68,
					208,
					.99
				],
				[
					"2026-04-01T00:43:00Z",
					4706.77,
					4706.88,
					4703.84,
					4704.25,
					167,
					.99
				],
				[
					"2026-04-01T00:44:00Z",
					4704.23,
					4705.7,
					4703.78,
					4704.92,
					117,
					.99
				],
				[
					"2026-04-01T00:45:00Z",
					4704.9815,
					4706.65,
					4704.95,
					4706.6,
					154,
					.99
				],
				[
					"2026-04-01T00:46:00Z",
					4706.68,
					4707.06,
					4705.92,
					4706.52,
					186,
					.99
				],
				[
					"2026-04-01T00:47:00Z",
					4706.58,
					4710.8,
					4705.44,
					4705.44,
					232,
					.99
				],
				[
					"2026-04-01T00:48:00Z",
					4705.39,
					4709.85,
					4704.88,
					4707.5,
					235,
					.99
				],
				[
					"2026-04-01T00:49:00Z",
					4707.53,
					4708.47,
					4705.96,
					4706.45,
					159,
					.99
				],
				[
					"2026-04-01T00:50:00Z",
					4706.47,
					4709.5,
					4706.47,
					4707.05,
					193,
					.99
				],
				[
					"2026-04-01T00:51:00Z",
					4707.08,
					4709.8,
					4707.05,
					4709.47,
					129,
					.99
				],
				[
					"2026-04-01T00:52:00Z",
					4709.44,
					4712.0585,
					4709.39,
					4711.81,
					192,
					.99
				],
				[
					"2026-04-01T00:53:00Z",
					4711.765,
					4719.48,
					4711.045,
					4718.61,
					376,
					.99
				],
				[
					"2026-04-01T00:54:00Z",
					4718.5585,
					4718.9085,
					4713.7585,
					4715.1,
					476,
					.99
				],
				[
					"2026-04-01T00:55:00Z",
					4715.01,
					4715.01,
					4711.48,
					4711.59,
					222,
					.99
				],
				[
					"2026-04-01T00:56:00Z",
					4711.3185,
					4714.575,
					4711.3185,
					4713.5,
					150,
					.99
				],
				[
					"2026-04-01T00:57:00Z",
					4713.57,
					4714.145,
					4704.6215,
					4705.7,
					320,
					.99
				],
				[
					"2026-04-01T00:58:00Z",
					4705.225,
					4710.48,
					4704.45,
					4708.5,
					257,
					.99
				],
				[
					"2026-04-01T00:59:00Z",
					4708.53,
					4709.67,
					4706.62,
					4708.49,
					218,
					.99
				],
				[
					"2026-04-01T01:00:00Z",
					4708.3835,
					4712.31,
					4708.01,
					4710.97,
					218,
					.99
				],
				[
					"2026-04-01T01:01:00Z",
					4710.995,
					4724.4835,
					4708.29,
					4715.91,
					671,
					1.01
				],
				[
					"2026-04-01T01:02:00Z",
					4715.93,
					4716.885,
					4701.7,
					4701.7,
					664,
					.99
				],
				[
					"2026-04-01T01:03:00Z",
					4701.265,
					4712.2235,
					4701.265,
					4708.685,
					611,
					1
				],
				[
					"2026-04-01T01:04:00Z",
					4708.775,
					4711.72,
					4707.795,
					4708.29,
					489,
					.99
				],
				[
					"2026-04-01T01:05:00Z",
					4708.24,
					4708.6135,
					4703.63,
					4704.07,
					425,
					.99
				],
				[
					"2026-04-01T01:06:00Z",
					4704.5785,
					4705.9685,
					4698.5,
					4698.63,
					461,
					.99
				],
				[
					"2026-04-01T01:07:00Z",
					4698.66,
					4700.17,
					4689.465,
					4691.125,
					610,
					1
				],
				[
					"2026-04-01T01:08:00Z",
					4691.38,
					4700.58,
					4691.38,
					4700.075,
					472,
					1
				],
				[
					"2026-04-01T01:09:00Z",
					4700.07,
					4704.16,
					4698.03,
					4703.265,
					411,
					1
				],
				[
					"2026-04-01T01:10:00Z",
					4703.285,
					4707.39,
					4701.175,
					4706,
					457,
					.99
				],
				[
					"2026-04-01T01:11:00Z",
					4706.17,
					4710.2635,
					4703.46,
					4708.855,
					411,
					1
				],
				[
					"2026-04-01T01:12:00Z",
					4708.94,
					4710.1335,
					4703.3335,
					4704.49,
					403,
					.99
				],
				[
					"2026-04-01T01:13:00Z",
					4704.53,
					4704.53,
					4701.775,
					4702.265,
					323,
					1
				],
				[
					"2026-04-01T01:14:00Z",
					4702.355,
					4710.125,
					4702.355,
					4706.65,
					439,
					.99
				],
				[
					"2026-04-01T01:15:00Z",
					4706.59,
					4709.735,
					4706.58,
					4707.995,
					356,
					.92
				],
				[
					"2026-04-01T01:16:00Z",
					4707.99,
					4708.4,
					4701.19,
					4701.26,
					332,
					.91
				],
				[
					"2026-04-01T01:17:00Z",
					4701.39,
					4706.035,
					4701.19,
					4701.8,
					432,
					.91
				]
			],
			start: "2026-04-01T00:42:00Z",
			end: "2026-04-01T01:17:00Z",
			event: {
				pivotIndex: 6,
				knownIndex: 8,
				breakIndex: 15,
				level: 4704.88,
				direction: "low",
				kind: "confirmed_low_wick_cross_close_return"
			}
		},
		fvg: {
			bars: [
				[
					"2026-04-01T00:04:00Z",
					4697.855,
					4700.51,
					4697.855,
					4699.42,
					333,
					.99
				],
				[
					"2026-04-01T00:05:00Z",
					4699.5415,
					4699.9865,
					4697.04,
					4699.0385,
					262,
					.987
				],
				[
					"2026-04-01T00:06:00Z",
					4699.04,
					4703.22,
					4697.6585,
					4702.44,
					318,
					.99
				],
				[
					"2026-04-01T00:07:00Z",
					4702.41,
					4704.81,
					4700.87,
					4700.95,
					412,
					.99
				],
				[
					"2026-04-01T00:08:00Z",
					4701.19,
					4702.135,
					4697.6,
					4699.24,
					294,
					.99
				],
				[
					"2026-04-01T00:09:00Z",
					4699.26,
					4703.14,
					4699.02,
					4702.1,
					299,
					.99
				],
				[
					"2026-04-01T00:10:00Z",
					4702.09,
					4703.26,
					4700.95,
					4701.0785,
					229,
					.967
				],
				[
					"2026-04-01T00:11:00Z",
					4701.0685,
					4701.0685,
					4698.1,
					4698.28,
					289,
					.99
				],
				[
					"2026-04-01T00:12:00Z",
					4698.11,
					4698.87,
					4695.5765,
					4695.6215,
					287,
					.947
				],
				[
					"2026-04-01T00:13:00Z",
					4695.31,
					4696.97,
					4694.3315,
					4695.46,
					232,
					.99
				],
				[
					"2026-04-01T00:14:00Z",
					4695.4485,
					4700.43,
					4694.39,
					4700.25,
					240,
					.99
				],
				[
					"2026-04-01T00:15:00Z",
					4700.27,
					4705,
					4699.7065,
					4703.28,
					231,
					.99
				],
				[
					"2026-04-01T00:16:00Z",
					4703.2415,
					4710.06,
					4702.6,
					4705.0415,
					372,
					.907
				],
				[
					"2026-04-01T00:17:00Z",
					4705.0565,
					4706.2315,
					4702.6865,
					4704.64,
					360,
					.99
				],
				[
					"2026-04-01T00:18:00Z",
					4704.7615,
					4711.1785,
					4704.7615,
					4710.7635,
					344,
					.857
				],
				[
					"2026-04-01T00:19:00Z",
					4710.7985,
					4712.76,
					4708.9365,
					4709.0515,
					334,
					.987
				],
				[
					"2026-04-01T00:20:00Z",
					4709.0615,
					4710.6015,
					4706.4115,
					4707.2465,
					303,
					.937
				],
				[
					"2026-04-01T00:21:00Z",
					4707.1365,
					4710.15,
					4706.8115,
					4708.0915,
					287,
					.987
				],
				[
					"2026-04-01T00:22:00Z",
					4708.1015,
					4708.9115,
					4706.44,
					4708.76,
					194,
					.99
				],
				[
					"2026-04-01T00:23:00Z",
					4708.44,
					4710.2785,
					4705.94,
					4710.1485,
					308,
					.827
				],
				[
					"2026-04-01T00:24:00Z",
					4710.1385,
					4710.2385,
					4707.1435,
					4709.15,
					432,
					.99
				],
				[
					"2026-04-01T00:25:00Z",
					4709.18,
					4714.7,
					4708.8885,
					4714.58,
					345,
					.99
				],
				[
					"2026-04-01T00:26:00Z",
					4714.56,
					4718.5385,
					4713.78,
					4716.5885,
					461,
					.887
				],
				[
					"2026-04-01T00:27:00Z",
					4716.5935,
					4719.0735,
					4716.4235,
					4717.6985,
					382,
					.887
				],
				[
					"2026-04-01T00:28:00Z",
					4717.7035,
					4717.7685,
					4714.95,
					4717.41,
					250,
					.99
				],
				[
					"2026-04-01T00:29:00Z",
					4716.93,
					4722.08,
					4716.74,
					4719.7,
					334,
					.99
				],
				[
					"2026-04-01T00:30:00Z",
					4719.72,
					4722.0235,
					4719.72,
					4722.0035,
					281,
					.817
				],
				[
					"2026-04-01T00:31:00Z",
					4721.9985,
					4722.7885,
					4719.1285,
					4720.3985,
					399,
					.967
				],
				[
					"2026-04-01T00:32:00Z",
					4720.4035,
					4720.49,
					4715.88,
					4716.055,
					256,
					1
				],
				[
					"2026-04-01T00:33:00Z",
					4716.035,
					4717.485,
					4713.7165,
					4715.13,
					229,
					.99
				],
				[
					"2026-04-01T00:34:00Z",
					4715.0415,
					4715.0515,
					4711.4665,
					4713.68,
					347,
					.99
				],
				[
					"2026-04-01T00:35:00Z",
					4713.65,
					4713.65,
					4704.355,
					4705.605,
					352,
					1
				],
				[
					"2026-04-01T00:36:00Z",
					4705.61,
					4707.06,
					4703.82,
					4706.8035,
					278,
					.937
				],
				[
					"2026-04-01T00:37:00Z",
					4706.51,
					4707.16,
					4705.2085,
					4705.3135,
					165,
					.877
				],
				[
					"2026-04-01T00:38:00Z",
					4705.2985,
					4706.0785,
					4700.1835,
					4702.6665,
					281,
					.977
				],
				[
					"2026-04-01T00:39:00Z",
					4702.66,
					4705.59,
					4702.47,
					4704.2,
					315,
					.99
				]
			],
			start: "2026-04-01T00:04:00Z",
			end: "2026-04-01T00:39:00Z",
			event: {
				firstIndex: 13,
				knownIndex: 15,
				low: 4706.2315,
				high: 4708.9365,
				kind: "three_bar_wick_gap_observation"
			}
		},
		session: {
			bars: [
				[
					"2026-04-01T07:01:00Z",
					4731.0585,
					4732.645,
					4725.66,
					4727.5865,
					447,
					.877
				],
				[
					"2026-04-01T07:02:00Z",
					4727.86,
					4729.56,
					4725.5035,
					4728.3135,
					440,
					.657
				],
				[
					"2026-04-01T07:03:00Z",
					4728.3035,
					4729.515,
					4725.4985,
					4727.5785,
					509,
					.907
				],
				[
					"2026-04-01T07:04:00Z",
					4727.6135,
					4728.07,
					4722.7435,
					4722.86,
					379,
					.91
				],
				[
					"2026-04-01T07:05:00Z",
					4723.0385,
					4724.885,
					4720.1715,
					4722.81,
					359,
					.91
				],
				[
					"2026-04-01T07:06:00Z",
					4722.55,
					4723.55,
					4720.1,
					4720.88,
					318,
					.91
				],
				[
					"2026-04-01T07:07:00Z",
					4720.705,
					4720.705,
					4716.99,
					4717.01,
					229,
					.91
				],
				[
					"2026-04-01T07:08:00Z",
					4717.095,
					4719.96,
					4715.3335,
					4717.44,
					334,
					.91
				],
				[
					"2026-04-01T07:09:00Z",
					4717.48,
					4719.3365,
					4714.655,
					4717.55,
					432,
					.91
				],
				[
					"2026-04-01T07:10:00Z",
					4717.524,
					4721.9285,
					4716.295,
					4721.3235,
					363,
					.837
				],
				[
					"2026-04-01T07:11:00Z",
					4721.4515,
					4721.8935,
					4718.5035,
					4720.8785,
					494,
					.727
				],
				[
					"2026-04-01T07:12:00Z",
					4720.8285,
					4721.0335,
					4717.9485,
					4718.7635,
					388,
					.877
				],
				[
					"2026-04-01T07:13:00Z",
					4718.765,
					4719.275,
					4716.2765,
					4716.44,
					226,
					.91
				],
				[
					"2026-04-01T07:14:00Z",
					4716.55,
					4717.005,
					4715.04,
					4715.92,
					190,
					.91
				],
				[
					"2026-04-01T07:15:00Z",
					4715.765,
					4715.81,
					4714.2085,
					4715.415,
					200,
					.92
				],
				[
					"2026-04-01T07:16:00Z",
					4715.49,
					4716.9135,
					4713.53,
					4715.51,
					229,
					.91
				],
				[
					"2026-04-01T07:17:00Z",
					4715.65,
					4716.42,
					4713.13,
					4714.635,
					228,
					.92
				],
				[
					"2026-04-01T07:18:00Z",
					4714.615,
					4715.21,
					4713.86,
					4714.535,
					217,
					.8
				],
				[
					"2026-04-01T07:19:00Z",
					4714.57,
					4716.17,
					4714.11,
					4716.135,
					234,
					.8
				],
				[
					"2026-04-01T07:20:00Z",
					4716.16,
					4717.05,
					4715.15,
					4716.36,
					280,
					.79
				],
				[
					"2026-04-01T07:21:00Z",
					4716.385,
					4720.1885,
					4715.52,
					4719.45,
					282,
					.79
				],
				[
					"2026-04-01T07:22:00Z",
					4719.5185,
					4725.97,
					4718.95,
					4724.05,
					261,
					.79
				],
				[
					"2026-04-01T07:23:00Z",
					4724.02,
					4725.665,
					4723.73,
					4724.655,
					232,
					.8
				],
				[
					"2026-04-01T07:24:00Z",
					4724.635,
					4724.635,
					4721.665,
					4721.78,
					209,
					.79
				],
				[
					"2026-04-01T07:25:00Z",
					4721.805,
					4722.23,
					4718.89,
					4719.78,
					157,
					.79
				],
				[
					"2026-04-01T07:26:00Z",
					4719.7335,
					4720.05,
					4718.3,
					4719.84,
					181,
					.79
				],
				[
					"2026-04-01T07:27:00Z",
					4719.86,
					4724.06,
					4719.86,
					4722.86,
					217,
					.79
				],
				[
					"2026-04-01T07:28:00Z",
					4722.84,
					4723.095,
					4719.61,
					4720.42,
					162,
					.79
				],
				[
					"2026-04-01T07:29:00Z",
					4720.39,
					4723.41,
					4718.85,
					4722.47,
					165,
					.79
				],
				[
					"2026-04-01T07:30:00Z",
					4722.45,
					4723.86,
					4721.19,
					4723.25,
					154,
					.79
				],
				[
					"2026-04-01T07:31:00Z",
					4723.28,
					4725.29,
					4722.34,
					4724.92,
					248,
					.79
				],
				[
					"2026-04-01T07:32:00Z",
					4724.94,
					4728.1785,
					4724.415,
					4727.99,
					302,
					.79
				],
				[
					"2026-04-01T07:33:00Z",
					4727.8735,
					4730.42,
					4727.4985,
					4729.49,
					318,
					.79
				],
				[
					"2026-04-01T07:34:00Z",
					4729.47,
					4736.23,
					4728.87,
					4734.92,
					245,
					.79
				],
				[
					"2026-04-01T07:35:00Z",
					4734.88,
					4735.42,
					4730.57,
					4731.62,
					259,
					.79
				],
				[
					"2026-04-01T07:36:00Z",
					4731.65,
					4735.94,
					4730.89,
					4732.79,
					325,
					.79
				]
			],
			start: "2026-04-01T07:01:00Z",
			end: "2026-04-01T07:36:00Z"
		}
	}
}, O = D.meta, te = "6bfe6e2d128220386f6c4b118a843af410dcdfa1e6b30aa8c58146c87a52b1b4";
function k(e) {
	if (O.sourceSha256 !== te || !O.noLiveData || !O.noSignal || O.timestampSemantics !== "UTC bar close") return null;
	let t = D.series[e];
	return ne(t) ? t : null;
}
function ne(e) {
	if (!e || !Array.isArray(e.bars) || e.bars.length !== 36 || e.start !== e.bars[0][0] || e.end !== e.bars.at(-1)?.[0]) return !1;
	for (let t = 0; t < e.bars.length; t++) {
		let n = e.bars[t];
		if (!Array.isArray(n) || n.length !== 7 || typeof n[0] != "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:00Z$/.test(n[0]) || !Number.isFinite(Date.parse(n[0])) || t > 0 && Date.parse(n[0]) - Date.parse(e.bars[t - 1][0]) !== 6e4) return !1;
		let [r, i, a, o, s, c] = n.slice(1);
		if (![
			r,
			i,
			a,
			o,
			s,
			c
		].every(Number.isFinite) || a <= 0 || i < Math.max(r, o, a) || a > Math.min(r, o, i) || !Number.isInteger(s) || s <= 0 || c < 0) return !1;
	}
	if (e.quoteProfileBinsHalfDollar) {
		if (e.quoteProfileBinsHalfDollar.length !== e.bars.length) return !1;
		for (let t = 0; t < e.bars.length; t++) {
			let n = e.quoteProfileBinsHalfDollar[t], r = /* @__PURE__ */ new Set(), i = 0;
			for (let [e, t] of n) {
				if (!Number.isInteger(e) || e <= 0 || r.has(e) || !Number.isInteger(t) || t <= 0) return !1;
				r.add(e), i += t;
			}
			if (i !== e.bars[t][5]) return !1;
		}
	}
	let t = e.event;
	if (!t) return !0;
	let n = e.bars;
	if ("pivotIndex" in t) {
		let e = t.pivotIndex, r = t.breakIndex, i = t.knownIndex;
		return ![
			e,
			r,
			i
		].every(Number.isInteger) || e < 2 || i !== e + 2 || i >= r || r >= n.length || t.direction !== "high" && t.direction !== "low" ? !1 : t.direction === "high" ? t.level === n[e][2] && n.slice(e - 2, e).concat(n.slice(e + 1, r)).every((e) => e[2] < t.level) && n[r][4] > t.level : t.level === n[e][3] && n.slice(e - 2, e).concat(n.slice(e + 1, r)).every((e) => e[3] > t.level) && n[r][3] < t.level && n[r][4] > t.level;
	}
	return Number.isInteger(t.knownIndex) && Number.isInteger(t.firstIndex) && t.firstIndex === t.knownIndex - 2 && t.firstIndex >= 0 && t.knownIndex < n.length && t.low === n[t.firstIndex][2] && t.high === n[t.knownIndex][3] && t.low < t.high;
}
var A = (e, t) => e.bars.slice(0, Math.max(1, Math.min(e.bars.length, Math.floor(t))));
function j(e, t) {
	let n = e.event;
	return n ? {
		known: t > n.knownIndex,
		observed: t > ("breakIndex" in n ? n.breakIndex : n.knownIndex)
	} : {
		known: !1,
		observed: !1
	};
}
function M(e, t = 0) {
	let n = 0, r = 0;
	return e.flatMap((e, i) => i < t ? [] : (n += e[5], r += (e[2] + e[3] + e[4]) / 3 * e[5], [{
		i,
		value: r / n
	}]));
}
function N(e, t, n) {
	let r = e.quoteProfileBinsHalfDollar;
	if (!r) return null;
	let i = /* @__PURE__ */ new Map(), a = 0;
	for (let e of r.slice(0, t)) for (let [t, r] of e) {
		let e = n === .5 ? t : Math.floor(t / 2);
		i.set(e, (i.get(e) || 0) + r), a += r;
	}
	let o = Math.min(...i.keys()), s = Math.max(...i.keys());
	if (!a || !Number.isFinite(o) || s - o > 1e3) return null;
	let c = Array.from({ length: s - o + 1 }, (e, t) => ({
		key: o + t,
		price: (o + t) * n,
		count: i.get(o + t) || 0
	})), l = c.reduce((e, t, n) => t.count > c[e].count ? n : e, 0), u = l, d = l, f = c[l].count;
	for (; f < a * .7 && (u > 0 || d < c.length - 1);) (u > 0 ? c[u - 1].count : -1) >= (d < c.length - 1 ? c[d + 1].count : -1) ? f += c[--u].count : f += c[++d].count;
	return {
		rows: c,
		poc: c[l],
		low: c[u].price,
		high: c[d].price + n,
		total: a,
		coverage: f / a
	};
}
function re(e) {
	if (e.length < 15) return null;
	let t = e.slice(0, 15);
	return {
		high: Math.max(...t.map((e) => e[2])),
		low: Math.min(...t.map((e) => e[3]))
	};
}
// .english-src/CausalReplayStage.tsx
var P = /* @__PURE__ */ new Set([
	"4:1",
	"5:1",
	"6:1"
]), F = {
	"4:1": {
		series: "sweep",
		frames: [
			4,
			7,
			8,
			9,
			12,
			15,
			16,
			20
		],
		title: ["سایه زیر کف، بسته‌شدن بالای آن", "Wick below, close back above"]
	},
	"5:1": {
		series: "fvg",
		frames: [
			6,
			13,
			14,
			15,
			16,
			17,
			19,
			20
		],
		title: ["شکاف سه‌کندلی؛ زمان شناخت", "Three-bar gap: knowledge time"]
	},
	"6:1": {
		series: "market",
		frames: [
			4,
			6,
			7,
			8,
			12,
			18,
			24,
			36
		],
		title: ["مقایسه میانگین مظنه از دو مبدأ", "Two origins for quote-weighted average"]
	}
}, I = (e, t, n) => p([t, n], e), L = (e) => e.toLocaleString("en-US", { maximumFractionDigits: 4 });
function R(e) {
	return !!e && "pivotIndex" in e && e.direction === "low";
}
function z(e) {
	return !!e && "firstIndex" in e;
}
function B(e, t, n) {
	let r = t.bars.slice(0, n), i = t.event, a = e === "4:1" && R(i) ? i : void 0, o = e === "5:1" && z(i) ? i : void 0, s = !!(a && n > a.knownIndex || o && n > o.knownIndex), c = !!(a && n > a.breakIndex), l = o && s ? r.slice(o.knownIndex + 1) : [];
	return {
		rows: r,
		known: s,
		observed: c,
		sweep: a,
		gap: o,
		inside: o && s ? l.filter((e) => e[3] < o.high && e[2] > o.low).length : 0,
		below: o && s ? l.filter((e) => e[3] <= o.low).length : 0,
		regular: e === "6:1" ? M(r) : [],
		anchored: e === "6:1" ? M(r, 6) : [],
		count: e === "6:1" ? r.slice(6).reduce((e, t) => e + t[5], 0) : 0
	};
}
function ie({ id: e, s: t, n, lang: r, playing: i, stat: a }) {
	let o = B(e, t, n), s = o.rows, c = e === "6:1" ? 36 : 20, l = s.flatMap((e) => [e[3], e[2]]), u = Math.max(.1, Math.max(...l) - Math.min(...l)), d = Math.min(...l) - u * .1, f = Math.max(...l) + u * .1, h = 395 / c, g = (e) => 18 + (e + .5) * h, _ = (e) => 210 - (e - d) / (f - d) * 180, v = r === "fa" ? 465 : 18, y = r === "fa" ? "rtl" : "ltr", b = s.at(-1), x = (e) => e.map((e) => g(e.i) + "," + _(e.value)).join(" ");
	return /* @__PURE__ */ m.jsxs("svg", {
		className: "bos-candle-scene evidence-graphic causal-chart",
		viewBox: "0 0 490 260",
		role: "img",
		"aria-label": p(F[e].title, r),
		"data-closed": n,
		"data-known": o.known,
		"data-observed": o.observed,
		"data-playing": i,
		"data-static": a,
		children: [
			/* @__PURE__ */ m.jsx("rect", {
				width: "490",
				height: "260",
				rx: "12",
				fill: "#102536"
			}),
			/* @__PURE__ */ m.jsx("text", {
				x: v,
				y: "18",
				direction: y,
				fill: "#d0dfeb",
				children: I(r, `${n} کندل بستهٔ تاریخی · UTC`, `${n} historical closed bars · UTC`)
			}),
			[
				0,
				1,
				2,
				3
			].map((e) => {
				let t = d + (f - d) * e / 3;
				return /* @__PURE__ */ m.jsxs("g", { children: [/* @__PURE__ */ m.jsx("line", {
					x1: 18,
					x2: 413,
					y1: _(t),
					y2: _(t),
					stroke: "#2b4658"
				}), /* @__PURE__ */ m.jsx("text", {
					x: 419,
					y: _(t) + 4,
					fill: "#d0dfeb",
					children: t.toFixed(2)
				})] }, e);
			}),
			s.map((e, t) => {
				let [r, i, a, o, s] = e, c = s >= i ? "#7ce4c8" : "#ffb0ac";
				return /* @__PURE__ */ m.jsxs("g", {
					"data-closed-bar": t,
					"data-time": r,
					"data-high": a,
					"data-low": o,
					"data-close": s,
					className: t === n - 1 ? "bos-enter" : "",
					children: [/* @__PURE__ */ m.jsx("line", {
						x1: g(t),
						x2: g(t),
						y1: _(a),
						y2: _(o),
						stroke: c,
						strokeWidth: "1.8"
					}), /* @__PURE__ */ m.jsx("rect", {
						x: g(t) - Math.min(h * .32, 5),
						y: Math.min(_(i), _(s)),
						width: Math.min(h * .64, 10),
						height: Math.max(1.7, Math.abs(_(i) - _(s))),
						rx: "1",
						fill: c
					})]
				}, r);
			}),
			o.sweep && o.known && /* @__PURE__ */ m.jsxs("g", {
				"data-causal-mark": "sweep-level",
				"data-level": o.sweep.level,
				children: [/* @__PURE__ */ m.jsx("line", {
					x1: g(o.sweep.pivotIndex),
					x2: 413,
					y1: _(o.sweep.level),
					y2: _(o.sweep.level),
					stroke: "#ffd27e",
					strokeWidth: "2",
					strokeDasharray: "4 4"
				}), /* @__PURE__ */ m.jsx("circle", {
					cx: g(o.sweep.pivotIndex),
					cy: _(o.sweep.level),
					r: "5",
					stroke: "#ffd27e",
					fill: "#102536",
					strokeWidth: "2"
				})]
			}),
			o.sweep && o.observed && /* @__PURE__ */ m.jsxs("g", {
				"data-causal-mark": "sweep-return",
				"data-wick": s[o.sweep.breakIndex][3],
				"data-close": s[o.sweep.breakIndex][4],
				children: [/* @__PURE__ */ m.jsx("circle", {
					cx: g(o.sweep.breakIndex),
					cy: _(s[o.sweep.breakIndex][3]),
					r: "5",
					fill: "#102536",
					stroke: "#ffb0ac",
					strokeWidth: "2"
				}), /* @__PURE__ */ m.jsx("circle", {
					cx: g(o.sweep.breakIndex),
					cy: _(s[o.sweep.breakIndex][4]),
					r: "5",
					fill: "#102536",
					stroke: "#7ce4c8",
					strokeWidth: "2"
				})]
			}),
			o.gap && o.known && /* @__PURE__ */ m.jsxs("g", {
				"data-causal-mark": "geometric-gap",
				"data-low": o.gap.low,
				"data-high": o.gap.high,
				children: [
					/* @__PURE__ */ m.jsx("rect", {
						x: g(o.gap.firstIndex) - h * .35,
						y: _(o.gap.high),
						width: Math.max(h * 3, g(n - 1) - g(o.gap.firstIndex) + h * .7),
						height: Math.max(1, _(o.gap.low) - _(o.gap.high)),
						fill: "#80c2fc",
						fillOpacity: ".18",
						stroke: "#b6d7fd",
						strokeDasharray: "4 3"
					}),
					/* @__PURE__ */ m.jsx("circle", {
						cx: g(o.gap.firstIndex),
						cy: _(o.gap.low),
						r: "4",
						fill: "#102536",
						stroke: "#b6d7fd",
						strokeWidth: "2"
					}),
					/* @__PURE__ */ m.jsx("circle", {
						cx: g(o.gap.knownIndex),
						cy: _(o.gap.high),
						r: "4",
						fill: "#102536",
						stroke: "#b6d7fd",
						strokeWidth: "2"
					})
				]
			}),
			e === "6:1" && /* @__PURE__ */ m.jsxs(m.Fragment, { children: [/* @__PURE__ */ m.jsx("polyline", {
				"data-causal-mark": "all-quote-average",
				points: x(o.regular),
				fill: "none",
				stroke: "#ffd27e",
				strokeWidth: "2"
			}), o.anchored.length > 0 && /* @__PURE__ */ m.jsxs("g", {
				"data-causal-mark": "anchored-quote-average",
				"data-count": o.count,
				"data-last": o.anchored.at(-1).value,
				children: [/* @__PURE__ */ m.jsx("circle", {
					cx: g(6),
					cy: _(o.anchored[0].value),
					r: "5",
					stroke: "#b6d7fd",
					fill: "#102536",
					strokeWidth: "2"
				}), /* @__PURE__ */ m.jsx("polyline", {
					points: x(o.anchored),
					fill: "none",
					stroke: "#b6d7fd",
					strokeWidth: "2",
					strokeDasharray: "4 3"
				})]
			})] }),
			/* @__PURE__ */ m.jsxs("text", {
				x: 18,
				y: "230",
				fill: "#d0dfeb",
				fontSize: "12",
				children: [
					s[0][0].slice(11, 16),
					" → ",
					b[0].slice(11, 16),
					" UTC"
				]
			}),
			/* @__PURE__ */ m.jsx("text", {
				x: v,
				y: "249",
				direction: y,
				fill: "#ffd27e",
				children: e === "6:1" ? I(r, "زرد: همهٔ مظنه‌ها · آبی: از کندل ۷", "Amber: all quotes · blue: from bar 7") : o.known ? I(r, "مرز فقط بعد از تأیید رسم شد", "Boundary revealed only after confirmation") : I(r, "مرز هنوز مشخص نیست", "Boundary is not yet known")
			})
		]
	});
}
function ae(e, t, n, r) {
	if (e === "4:1") {
		if (!t.known) return I(r, "کف احتمالی هنوز شاهد کامل دو کندل سمت راست را ندارد.", "The candidate low lacks both right-hand closed bars.");
		if (!t.observed) return I(r, `کف ${L(t.sweep.level)} فقط پس از دو کندل سمت راست مشخص است.`, `Low ${L(t.sweep.level)} is known only after two right-hand bars.`);
		let e = t.rows[t.sweep.breakIndex];
		return I(r, `سایه ${L(e[3])} زیر کف و Close ${L(e[4])} بالای آن است؛ سفارش توقف اثبات نشده.`, `Wick ${L(e[3])} below the low, close ${L(e[4])} above it; stop orders not established.`);
	}
	if (e === "5:1") {
		if (!t.known) return I(r, "High اول و Low سوم فقط پس از بسته‌شدن سوم قابل مقایسه‌اند.", "First high and third low can be compared only after the third closes.");
		let e = t.gap;
		return I(r, `شکاف هندسی ${L(e.low)} تا ${L(e.high)}؛ ${t.inside} کندل بعدی با همپوشانی، ${t.below} کندل با Low ≤ مرز پایین.`, `Geometric gap ${L(e.low)}–${L(e.high)}; ${t.inside} later bars overlap, ${t.below} have Low ≤ lower bound.`);
	}
	return n < 7 ? I(r, "لنگر از قبل کندل هفتم است؛ تا بسته‌شدن آن خط آبی نداریم.", "Bar 7 was preselected; no blue line until that bar closes.") : I(r, `از کندل ۷ تا اکنون ${L(t.count)} مظنه؛ میانگین لنگردار ${L(t.anchored.at(-1).value)} در برابر ${L(t.regular.at(-1).value)}.`, `${L(t.count)} quotes since bar 7; anchored mean ${L(t.anchored.at(-1).value)} vs ${L(t.regular.at(-1).value)}.`);
}
function oe({ id: e, lang: t }) {
	let n = e, r = F[n], a = k(r.series), [o, s] = i.useState(0), [c, l] = i.useState(!1), [u, d] = i.useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches), f = i.useRef(null);
	if (i.useEffect(() => {
		let e = matchMedia("(prefers-reduced-motion: reduce)"), t = () => {
			d(e.matches), e.matches && l(!1);
		};
		e.addEventListener("change", t);
		let n = new IntersectionObserver((e) => {
			e.some((e) => !e.isIntersecting) && l(!1);
		});
		f.current && n.observe(f.current);
		let r = () => {
			document.hidden && l(!1);
		};
		return document.addEventListener("visibilitychange", r), () => {
			e.removeEventListener("change", t), n.disconnect(), document.removeEventListener("visibilitychange", r);
		};
	}, []), i.useEffect(() => {
		if (!c || u) return;
		let e = window.setTimeout(() => {
			o === 7 ? l(!1) : s(o + 1);
		}, 1900);
		return () => clearTimeout(e);
	}, [
		o,
		c,
		u
	]), !a || n === "4:1" && !R(a.event) || n === "5:1" && !z(a.event)) return /* @__PURE__ */ m.jsx("p", {
		role: "status",
		children: I(t, "دادهٔ تأییدشده در دسترس نیست.", "Qualified data unavailable.")
	});
	let h = r.frames[o], g = B(n, a, h), _ = p(r.title, t);
	return /* @__PURE__ */ m.jsxs("section", {
		ref: f,
		className: "bos-replay compact-evidence causal-replay",
		"data-causal-stage": n,
		dir: t === "fa" ? "rtl" : "ltr",
		lang: t,
		"aria-label": _,
		children: [
			/* @__PURE__ */ m.jsxs("div", {
				className: "bos-heading",
				children: [/* @__PURE__ */ m.jsx("h3", { children: _ }), /* @__PURE__ */ m.jsx("span", { children: I(t, "تاریخی · کندل بسته", "Historical · closed bars") })]
			}),
			/* @__PURE__ */ m.jsxs("figure", { children: [/* @__PURE__ */ m.jsx(ie, {
				id: n,
				s: a,
				n: h,
				lang: t,
				playing: c,
				stat: !c || u
			}), /* @__PURE__ */ m.jsx("figcaption", {
				"aria-live": c ? "off" : "polite",
				children: ae(n, g, h, t)
			})] }),
			/* @__PURE__ */ m.jsxs("div", {
				className: "bos-controls",
				children: [
					/* @__PURE__ */ m.jsx("button", {
						type: "button",
						className: "primary",
						"data-causal-control": "play",
						disabled: u,
						"aria-pressed": c,
						onClick: () => {
							!c && o === 7 && s(0), l(!c);
						},
						children: c ? I(t, "مکث", "Pause") : I(t, "پخش", "Play")
					}),
					/* @__PURE__ */ m.jsx("button", {
						type: "button",
						"data-causal-control": "prev",
						disabled: o === 0,
						onClick: () => {
							l(!1), s(o - 1);
						},
						children: I(t, "قبلی", "Previous")
					}),
					/* @__PURE__ */ m.jsxs("output", {
						dir: "ltr",
						"aria-label": I(t, "مرحله", "Step"),
						children: [o + 1, " / 8"]
					}),
					/* @__PURE__ */ m.jsx("button", {
						type: "button",
						"data-causal-control": "next",
						disabled: o === 7,
						onClick: () => {
							l(!1), s(o + 1);
						},
						children: I(t, "بعدی", "Next")
					}),
					/* @__PURE__ */ m.jsx("button", {
						type: "button",
						"data-causal-control": "reset",
						onClick: () => {
							s(0), l(!1);
						},
						children: I(t, "شروع دوباره", "Restart")
					})
				]
			}),
			/* @__PURE__ */ m.jsx("p", {
				className: "bos-note",
				children: n === "6:1" ? I(t, "HLC3 × تعداد مظنه؛ نه VWAP حجم واقعی، نه سیگنال یا پیش‌بینی.", "HLC3 × quote count; not real-volume VWAP, a signal or forecast.") : I(t, "فقط مشاهدهٔ هندسی تاریخی؛ نه نقدینگی اثبات‌شده، سیگنال یا پیش‌بینی.", "Historical geometry only; no established liquidity, signals or predictions.")
			}),
			/* @__PURE__ */ m.jsxs("details", {
				className: "bos-source",
				children: [
					/* @__PURE__ */ m.jsx("summary", { children: I(t, "منبع و محدودیت‌ها", "Source and limitations") }),
					/* @__PURE__ */ m.jsxs("p", {
						dir: "ltr",
						children: [
							O.instrument,
							" · ",
							O.timeframe,
							" · ",
							O.timestampSemantics,
							"; series ",
							/* @__PURE__ */ m.jsx("code", { children: r.series }),
							" (",
							h,
							" of 36 closed bars)"
						]
					}),
					/* @__PURE__ */ m.jsxs("p", { children: [
						O.license,
						" · ",
						O.volumeKind
					] }),
					/* @__PURE__ */ m.jsxs("p", {
						dir: "ltr",
						children: ["SHA-256 ", /* @__PURE__ */ m.jsx("code", { children: O.sourceSha256 })]
					}),
					/* @__PURE__ */ m.jsxs("p", {
						dir: "ltr",
						children: ["Derived CSV SHA-256 ", /* @__PURE__ */ m.jsx("code", { children: O.derivedCsvSha256 })]
					}),
					g.sweep && g.known && /* @__PURE__ */ m.jsxs("p", {
						dir: "ltr",
						children: [
							"Pivot ",
							a.bars[g.sweep.pivotIndex][0],
							" · confirmed ",
							a.bars[g.sweep.knownIndex][0]
						]
					}),
					g.gap && g.known && /* @__PURE__ */ m.jsxs("p", {
						dir: "ltr",
						children: [
							"First ",
							a.bars[g.gap.firstIndex][0],
							" · known after ",
							a.bars[g.gap.knownIndex][0]
						]
					}),
					n === "6:1" && h >= 7 && /* @__PURE__ */ m.jsxs("p", {
						dir: "ltr",
						children: [
							"Anchor 7: ",
							a.bars[6][0],
							" · Σ(HLC3 × quote count) / Σ(quote count)"
						]
					}),
					/* @__PURE__ */ m.jsxs("a", {
						href: O.sourceUrl,
						target: "_blank",
						rel: "noopener noreferrer",
						children: [I(t, "منبع اصلی", "Original source"), " ↗"]
					})
				]
			})
		]
	});
}
var se = /* @__PURE__ */ new Set([
	"1:1",
	"7:0",
	"7:1",
	"7:2",
	"11:0"
]), ce = [
	4,
	8,
	12,
	16,
	20,
	24,
	30,
	36
], le = [
	1,
	-1,
	.5,
	-1,
	1.5,
	-.5,
	.75,
	-.25
], V = (e) => {
	let t = le.slice(0, e);
	return {
		a: t,
		total: t.reduce((e, t) => e + t, 0),
		mean: t.reduce((e, t) => e + t, 0) / t.length
	};
}, H = {
	"1:1": ["زمان ثابت، فعالیت متفاوت", "Equal time, different activity"],
	"7:0": ["ساخت پروفایل فعالیت مظنه", "Build a quote-activity profile"],
	"7:1": ["بیشترین bin و گره‌های محلی", "Peak bin and local nodes"],
	"7:2": ["محدوده ۷۰٪ و حساسیت bin", "70% area and bin sensitivity"],
	"11:0": ["امید ریاضی در واحد R", "Expectancy in R units"]
}, U = {
	"1:1": [["هر ستون یک دقیقه بسته است؛ زمان همه برابر است.", "Each column is one closed minute; time is equal."], ["تعداد به‌روزرسانی مظنه‌ها می‌تواند متفاوت باشد.", "Quote-update counts may differ."]],
	"7:0": [["مظنه‌های چهار کندل بسته را در بازه‌های قیمت جمع کن.", "Accumulate quotes from four closed bars by price bin."], ["با اضافه شدن هر کندل، فقط اطلاعات تا همین لحظه جمع می‌شوند.", "As bars are revealed, only their observed quotes are accumulated."]],
	"7:1": [["نوار زرد بیشترین تعداد مظنهٔ فعلی است.", "Amber marks the current peak count."], ["گره‌های محلی با افزودن داده ممکن است تغییر کنند؛ شاهد قطعی نقدشوندگی نیستند.", "Local nodes can change as quotes arrive; they do not prove liquidity."]],
	"7:2": [["از بیشترین bin آغاز کن؛ محدوده با binهای مجاور گسترش می‌یابد.", "Start from the peak bin; the range expands through adjacent bins."], ["عرض bin را عوض کن و تفاوت نتیجه را ببین؛ هیچ حجم معامله واقعی در این داده نیست.", "Change bin width and inspect differences; there is no traded volume."]],
	"11:0": [["یک دنباله ساختگی؛ هر خانه نتیجه نرمال‌شده آموزشی است.", "A synthetic sequence; every cell is an educational normalized result."], ["میانگین جمع نتایج تقسیم بر تعداد نمونه است؛ پیش‌بینی یا بازده واقعی نیست.", "Mean equals sum divided by sample count; not a forecast or actual return."]]
}, W = (e, t, n) => p([t, n], e), G = (e) => e.toLocaleString("en-US", { maximumFractionDigits: 2 });
function ue({ id: e, n: t, width: n, lang: r, playing: i, stat: a }) {
	let o = k("market");
	if (!o) return null;
	let s = N(o, t, n);
	if (!s) return null;
	let c = o.bars.slice(0, t).map((e) => e[5]), l = Math.max(...c), u = Math.max(...s.rows.map((e) => e.count)), d = 180 / s.rows.length, f = (e) => 28 + (s.rows.length - 1 - e) * d, h = s.rows.filter((e, t) => t > 0 && t < s.rows.length - 1 && e.key !== s.poc.key && e.count > s.rows[t - 1].count && e.count > s.rows[t + 1].count).sort((e, t) => t.count - e.count)[0], g = s.rows.filter((e, t) => t > 0 && t < s.rows.length - 1 && e.count > 0 && e.count < s.rows[t - 1].count && e.count < s.rows[t + 1].count).sort((e, t) => e.count - t.count)[0];
	return /* @__PURE__ */ m.jsxs("svg", {
		className: "bos-candle-scene evidence-graphic",
		viewBox: "0 0 490 260",
		"data-playing": i,
		"data-static": a,
		"aria-label": p(H[e], r),
		role: "img",
		children: [/* @__PURE__ */ m.jsx("rect", {
			width: "490",
			height: "260",
			rx: "12",
			fill: "#102536"
		}), e === "1:1" ? /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
			c.map((e, n) => /* @__PURE__ */ m.jsxs("g", { children: [/* @__PURE__ */ m.jsx("rect", {
				x: 28 + n * 434 / t,
				y: 210 - e / l * 150,
				width: Math.max(3, 434 / t - 3),
				height: e / l * 150,
				rx: "2",
				fill: "#7ce4c8",
				className: "bos-enter",
				"data-quote-row": n,
				"data-quote-count": e
			}), /* @__PURE__ */ m.jsx("rect", {
				x: 28 + n * 434 / t,
				y: "217",
				width: Math.max(3, 434 / t - 3),
				height: "8",
				rx: "1",
				fill: "#8ca9c3"
			})] }, n)),
			/* @__PURE__ */ m.jsx("text", {
				x: r === "fa" ? 462 : 28,
				y: "28",
				direction: r === "fa" ? "rtl" : "ltr",
				fill: "#d0dfeb",
				children: W(r, "تعداد مظنه در یک دقیقه", "QUOTES / 1 MINUTE")
			}),
			/* @__PURE__ */ m.jsx("text", {
				x: r === "fa" ? 462 : 28,
				y: "247",
				direction: r === "fa" ? "rtl" : "ltr",
				fill: "#d0dfeb",
				children: W(r, `${t} دقیقه · ${G(c.reduce((e, t) => e + t, 0))} مظنه`, `${t} × 1 min · ${G(c.reduce((e, t) => e + t, 0))} quotes`)
			})
		] }) : /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
			/* @__PURE__ */ m.jsx("text", {
				x: r === "fa" ? 465 : 25,
				y: "21",
				direction: r === "fa" ? "rtl" : "ltr",
				fill: "#d0dfeb",
				children: W(r, `فعالیت مظنهٔ کندل بسته · بازه ${n.toFixed(2)} دلار`, `CLOSED BAR QUOTE COUNTS · $${n.toFixed(2)} BIN`)
			}),
			s.rows.map((t, n) => /* @__PURE__ */ m.jsxs("g", { children: [/* @__PURE__ */ m.jsx("rect", {
				x: "99",
				y: f(n),
				width: Math.max(0, 320 * t.count / u),
				height: Math.max(1, d - .8),
				fill: e !== "7:0" && t.key === s.poc.key ? "#ffd27e" : e === "7:1" && t.key === h?.key ? "#77cdba" : e === "7:1" && t.key === g?.key ? "#dca7f2" : e === "7:2" && t.price >= s.low && t.price < s.high ? "#7ce4c8" : "#8ca9c3",
				className: "bos-enter",
				"data-quote-bin": t.key,
				"data-quote-count": t.count
			}), (n === 0 || n === s.rows.length - 1 || t.key === s.poc.key && e !== "7:0") && /* @__PURE__ */ m.jsx("text", {
				x: "92",
				y: f(n) + Math.max(8, d / 2),
				textAnchor: "end",
				fontSize: "12",
				fill: "#edf5fa",
				children: G(t.price)
			})] }, t.key)),
			/* @__PURE__ */ m.jsx("text", {
				x: r === "fa" ? 465 : 25,
				y: "231",
				direction: r === "fa" ? "rtl" : "ltr",
				fill: "#d0dfeb",
				children: W(r, `${t} دقیقه · ${s.total} مظنه`, `${t} min · ${s.total} quotes`)
			}),
			e === "7:1" && /* @__PURE__ */ m.jsx("text", {
				x: r === "fa" ? 465 : 25,
				y: "249",
				direction: r === "fa" ? "rtl" : "ltr",
				fill: "#ffd27e",
				children: W(r, `بیشترین بازه ${G(s.poc.price)} · ${s.poc.count} مظنه`, `POC ${G(s.poc.price)} · ${s.poc.count} quotes`)
			}),
			e === "7:2" && /* @__PURE__ */ m.jsx("text", {
				x: r === "fa" ? 465 : 25,
				y: "249",
				direction: r === "fa" ? "rtl" : "ltr",
				fill: "#7ce4c8",
				children: W(r, `محدوده ${G(s.low)}–${G(s.high)} · ${G(s.coverage * 100)}٪`, `VA ${G(s.low)}–${G(s.high)} · ${G(s.coverage * 100)}%`)
			})
		] })]
	});
}
function K({ n: e, lang: t, playing: n, stat: r }) {
	let { a: i, total: a, mean: o } = V(e);
	return /* @__PURE__ */ m.jsxs("svg", {
		className: "bos-candle-scene evidence-graphic",
		viewBox: "0 0 490 260",
		"data-playing": n,
		"data-static": r,
		role: "img",
		"aria-label": p(H["11:0"], t),
		children: [
			/* @__PURE__ */ m.jsx("rect", {
				width: "490",
				height: "260",
				rx: "12",
				fill: "#102536"
			}),
			/* @__PURE__ */ m.jsx("text", {
				x: t === "fa" ? 465 : 25,
				y: "29",
				direction: t === "fa" ? "rtl" : "ltr",
				fill: "#d0dfeb",
				children: W(t, "مثال ساختگی آموزشی · واحد R", "SYNTHETIC EXAMPLE · R UNITS")
			}),
			/* @__PURE__ */ m.jsx("line", {
				x1: "25",
				x2: "465",
				y1: "127",
				y2: "127",
				stroke: "#d0dfeb",
				strokeDasharray: "4 6"
			}),
			i.map((e, t) => /* @__PURE__ */ m.jsxs("g", { children: [/* @__PURE__ */ m.jsx("rect", {
				x: 28 + 56 * t,
				y: e >= 0 ? 127 - e * 47 : 127,
				width: "43",
				height: Math.abs(e) * 47,
				rx: "4",
				fill: e >= 0 ? "#7ce4c8" : "#e7a5a5",
				"data-synthetic-r": e,
				className: "bos-enter"
			}), /* @__PURE__ */ m.jsxs("text", {
				x: 49 + 56 * t,
				y: e >= 0 ? 120 - e * 47 : 142 + Math.abs(e) * 47,
				textAnchor: "middle",
				fill: "#edf5fa",
				fontSize: "14",
				children: [e > 0 ? "+" : "", e]
			})] }, t)),
			/* @__PURE__ */ m.jsxs("text", {
				x: "25",
				y: "241",
				fill: "#ffd27e",
				fontSize: "18",
				children: [
					"Σ ",
					G(a),
					"R / ",
					e,
					" = ",
					G(o),
					"R"
				]
			})
		]
	});
}
function de({ id: e, lang: t }) {
	let n = e, [r, a] = i.useState(0), [o, s] = i.useState(!1), [c, l] = i.useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches), [u, d] = i.useState(.5), f = i.useRef(null), h = n === "11:0", g = k("market");
	if (i.useEffect(() => {
		let e = matchMedia("(prefers-reduced-motion: reduce)"), t = () => {
			l(e.matches), e.matches && s(!1);
		};
		e.addEventListener("change", t);
		let n = new IntersectionObserver((e) => {
			e.some((e) => !e.isIntersecting) && s(!1);
		});
		f.current && n.observe(f.current);
		let r = () => {
			document.hidden && s(!1);
		};
		return document.addEventListener("visibilitychange", r), () => {
			e.removeEventListener("change", t), n.disconnect(), document.removeEventListener("visibilitychange", r);
		};
	}, []), i.useEffect(() => {
		if (!o || c) return;
		let e = window.setTimeout(() => {
			r === 7 ? s(!1) : a(r + 1);
		}, 1900);
		return () => clearTimeout(e);
	}, [
		r,
		o,
		c
	]), !h && (!g || !g.quoteProfileBinsHalfDollar)) return /* @__PURE__ */ m.jsx("p", {
		role: "status",
		children: W(t, "داده تأییدشده نیست", "Qualified data unavailable")
	});
	let _ = h ? r + 1 : ce[r], v = h ? V(_) : void 0, y = g ? N(g, _, u) : null, b = h && v ? W(t, `${_} نمونه ساختگی · مجموع ${G(v.total)}R · میانگین ${G(v.mean)}R`, `${_} synthetic samples · sum ${G(v.total)}R · mean ${G(v.mean)}R`) : y ? n === "7:1" ? W(t, `${_} دقیقه · بیشترین bin در ${G(y.poc.price)} با ${y.poc.count} مظنه`, `${_} minutes · peak bin ${G(y.poc.price)} with ${y.poc.count} quotes`) : n === "7:2" ? W(t, `${_} دقیقه · محدوده ${G(y.low)} تا ${G(y.high)} · پوشش ${G(y.coverage * 100)}٪`, `${_} minutes · area ${G(y.low)}–${G(y.high)} · coverage ${G(y.coverage * 100)}%`) : W(t, `${_} دقیقه بسته · ${y.total} مظنه ثبت‌شده`, `${_} closed minutes · ${y.total} observed quotes`) : "";
	return /* @__PURE__ */ m.jsxs("section", {
		className: "bos-replay compact-evidence",
		"data-evidence-stage": n,
		ref: f,
		dir: t === "fa" ? "rtl" : "ltr",
		lang: t,
		"aria-label": p(H[n], t),
		children: [
			/* @__PURE__ */ m.jsxs("div", {
				className: "bos-heading",
				children: [/* @__PURE__ */ m.jsx("h3", { children: p(H[n], t) }), /* @__PURE__ */ m.jsx("span", { children: h ? W(t, "مثال ساختگی آموزشی", "Synthetic educational example") : W(t, "تاریخی · تعداد مظنه", "Historical · quote counts") })]
			}),
			/* @__PURE__ */ m.jsxs("figure", { children: [h ? /* @__PURE__ */ m.jsx(K, {
				n: _,
				lang: t,
				playing: o,
				stat: !o || c
			}) : /* @__PURE__ */ m.jsx(ue, {
				id: n,
				n: _,
				width: u,
				lang: t,
				playing: o,
				stat: !o || c
			}), /* @__PURE__ */ m.jsxs("figcaption", {
				"aria-live": o ? "off" : "polite",
				children: [/* @__PURE__ */ m.jsx("span", { children: p(U[n][r === 0 ? 0 : 1], t) }), /* @__PURE__ */ m.jsx("strong", {
					className: "evidence-observation",
					children: b
				})]
			})] }),
			n === "7:2" && /* @__PURE__ */ m.jsx("div", {
				className: "evidence-bin-control",
				children: /* @__PURE__ */ m.jsxs("label", { children: [
					W(t, "عرض bin قیمت", "Price bin width"),
					" ",
					/* @__PURE__ */ m.jsxs("select", {
						value: u,
						onChange: (e) => d(Number(e.currentTarget.value) === 1 ? 1 : .5),
						children: [/* @__PURE__ */ m.jsx("option", {
							value: ".5",
							children: "$0.50"
						}), /* @__PURE__ */ m.jsx("option", {
							value: "1",
							children: "$1.00"
						})]
					})
				] })
			}),
			/* @__PURE__ */ m.jsxs("div", {
				className: "bos-controls",
				children: [
					/* @__PURE__ */ m.jsx("button", {
						"data-evidence-control": "play",
						className: "primary",
						disabled: c,
						"aria-pressed": o,
						onClick: () => {
							!o && r === 7 && a(0), s(!o);
						},
						children: o ? W(t, "مکث", "Pause") : W(t, "پخش", "Play")
					}),
					/* @__PURE__ */ m.jsx("button", {
						"data-evidence-control": "prev",
						disabled: r === 0,
						onClick: () => {
							s(!1), a(r - 1);
						},
						children: W(t, "قبلی", "Previous")
					}),
					/* @__PURE__ */ m.jsxs("output", {
						dir: "ltr",
						"aria-label": W(t, "مرحله", "Step"),
						children: [r + 1, " / 8"]
					}),
					/* @__PURE__ */ m.jsx("button", {
						"data-evidence-control": "next",
						disabled: r === 7,
						onClick: () => {
							s(!1), a(r + 1);
						},
						children: W(t, "بعدی", "Next")
					}),
					/* @__PURE__ */ m.jsx("button", {
						"data-evidence-control": "reset",
						onClick: () => {
							a(0), s(!1);
						},
						children: W(t, "شروع دوباره", "Restart")
					})
				]
			}),
			/* @__PURE__ */ m.jsx("p", {
				className: "bos-note",
				children: h ? W(t, "فقط مثال ریاضی؛ نه نتیجه واقعی یا پیشنهاد معامله.", "Mathematics only; not a real result or trading recommendation.") : W(t, "فقط فعالیت مظنه، نه حجم معاملات؛ بدون سیگنال یا پیش‌بینی.", "Quote activity only, not traded volume; no signals or predictions.")
			}),
			/* @__PURE__ */ m.jsxs("details", {
				className: "bos-source",
				children: [/* @__PURE__ */ m.jsx("summary", { children: W(t, "منبع و محدودیت‌ها", "Source and limitations") }), h ? /* @__PURE__ */ m.jsx("p", { children: W(t, "دنباله اعداد آموزشی ساخته‌شده، فاقد داده بازار یا هزینه و لغزش.", "Original synthetic normalized numbers; no market data, costs or slippage.") }) : /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
					/* @__PURE__ */ m.jsxs("p", {
						dir: "ltr",
						children: [
							O.instrument,
							" · ",
							O.timeframe,
							" · ",
							O.timestampSemantics,
							"; series market (",
							_,
							" of 36 closed bars)"
						]
					}),
					/* @__PURE__ */ m.jsxs("p", { children: [
						O.license,
						" · ",
						O.volumeKind
					] }),
					/* @__PURE__ */ m.jsxs("p", {
						dir: "ltr",
						children: ["SHA-256 ", /* @__PURE__ */ m.jsx("code", { children: O.sourceSha256 })]
					}),
					/* @__PURE__ */ m.jsxs("p", {
						dir: "ltr",
						children: ["Derived CSV SHA-256 ", /* @__PURE__ */ m.jsx("code", { children: O.derivedCsvSha256 })]
					}),
					/* @__PURE__ */ m.jsxs("a", {
						href: O.sourceUrl,
						target: "_blank",
						rel: "noopener noreferrer",
						children: [W(t, "منبع اصلی", "Original source"), " ↗"]
					})
				] })]
			})
		]
	});
}
// .english-src/BosReplayStage.tsx
var q = [
	4,
	8,
	10,
	11,
	12,
	14,
	15,
	16
], et = [
	["چهار کندل بسته، زمینهٔ تاریخی را نشان می‌دهند.", "Four closed candles establish historical context."],
	["کندل‌های بعدی را آشکار کن؛ سقف هنوز تأیید نشده.", "Reveal later candles; the high is not yet confirmed."],
	["یک سقف بالقوه شکل گرفته؛ هنوز سطح شناخته‌شده نیست.", "A candidate high forms; it is not yet a known level."],
	["یک کندل سمت راست بسته شد؛ تأیید هنوز کامل نیست.", "One right-hand candle closes; confirmation is incomplete."],
	["دو کندل سمت راست بسته شدند؛ سقف اکنون شناخته شده است.", "Two right-hand candles close; the high is now known."],
	[" کندل‌های بسته هنوز زیر سقف شناخته‌شده‌اند.", "Closed candles remain below the known high."],
	["آخرین کندل پیش از عبور؛ هنوز Close بالای سطح نداریم.", "Last candle before the crossing: no close above the level yet."],
	["Close کندل بسته از سقف شناخته‌شده عبور کرد؛ فقط مشاهدهٔ تاریخی.", "The closed candle crossed the known high; historical observation only."]
], J = {
	title: ["بازپخش شکست ساختار", "Structure break replay"],
	badge: ["تاریخی · کندل بسته", "Historical · closed candles"],
	play: ["پخش", "Play"],
	pause: ["مکث", "Pause"],
	prev: ["قبلی", "Previous"],
	next: ["بعدی", "Next"],
	reset: ["شروع دوباره", "Restart"],
	step: ["مرحله", "Step"],
	source: ["منشأ داده و جزئیات شاهد", "Source and evidence details"],
	detail: ["بازپخش تفصیلی سابق و مقادیر OHLC", "Original detailed replay and OHLC values"],
	unknown: ["دادهٔ تأییدشده در دسترس نیست.", "Qualified data is unavailable."],
	safe: ["فقط آموزش؛ بدون معامله، سیگنال یا پیش‌بینی.", "Educational only; no trade, signal or prediction."],
	reduced: ["حرکت کاهش یافته؛ مرور دستی فعال است.", "Reduced motion; manual review enabled."],
	candidate: ["سقف بالقوه", "Candidate high"],
	known: ["سقف شناخته‌شده", "Known high"],
	crossing: ["عبور Close", "Close crossing"]
}, Y = (e) => e.toLocaleString("en-US", {
	maximumFractionDigits: 4,
	minimumFractionDigits: 2
});
function tt(e) {
	return !!e && !!e.event && "pivotIndex" in e.event && e.event.direction === "high" && e.event.pivotIndex === 9 && e.event.knownIndex === 11 && e.event.breakIndex === 15 && e.event.level === 4712.76 && e.bars[e.event.breakIndex][4] > e.event.level;
}
function nt({ s: e, index: t, playing: n, staticFrame: r, reduced: i, lang: a }) {
	let o = q[t], s = e.bars.slice(0, o), c = e.event, l = o > c.knownIndex, u = o > c.breakIndex, d = o > c.pivotIndex && !l, f = s.flatMap((e) => [e[2], e[3]]), h = Math.min(...f), g = Math.max(...f), _ = Math.max(.15, (g - h) * .12);
	h -= _, g += _;
	let v = (e) => 16 + (e + .5) * 25, y = (e) => 228 - (e - h) / (g - h) * 210, b = t ? q[t - 1] : 0;
	return /* @__PURE__ */ m.jsxs("svg", {
		className: "bos-candle-scene",
		viewBox: "0 0 490 260",
		role: "img",
		"aria-label": `${p(J.title, a)} · ${o} M1 UTC`,
		"data-revealed": o,
		"data-known": l,
		"data-observed": u,
		"data-static": r || i,
		"data-playing": n,
		children: [
			/* @__PURE__ */ m.jsx("rect", {
				x: "0",
				y: "0",
				width: "490",
				height: "260",
				rx: "13",
				fill: "#142a37"
			}),
			Array.from({ length: 4 }, (e, t) => {
				let n = h + (g - h) * t / 3;
				return /* @__PURE__ */ m.jsxs("g", { children: [/* @__PURE__ */ m.jsx("line", {
					x1: 16,
					x2: 416,
					y1: y(n),
					y2: y(n),
					stroke: "#345363",
					strokeWidth: "1"
				}), /* @__PURE__ */ m.jsx("text", {
					x: 421,
					y: y(n) + 4,
					fill: "#cfe0e5",
					fontSize: "12",
					children: n.toFixed(2)
				})] }, t);
			}),
			s.map((e, t) => {
				let [n, r, i, a, o] = e, s = o >= r ? "#83dfc2" : "#ffa7a0";
				return /* @__PURE__ */ m.jsxs("g", {
					className: t >= b ? "bos-enter" : "",
					style: { "--bos-delay": `${(t - b) * 70}ms` },
					"data-bos-candle": t,
					"data-time": n,
					"data-open": r,
					"data-high": i,
					"data-low": a,
					"data-close": o,
					children: [/* @__PURE__ */ m.jsx("line", {
						x1: v(t),
						x2: v(t),
						y1: y(i),
						y2: y(a),
						stroke: s,
						strokeWidth: "2.3"
					}), /* @__PURE__ */ m.jsx("rect", {
						x: v(t) - 6,
						y: Math.min(y(r), y(o)),
						width: "12",
						height: Math.max(1.8, Math.abs(y(r) - y(o))),
						rx: "1.5",
						fill: s
					})]
				}, n);
			}),
			d && /* @__PURE__ */ m.jsx("circle", {
				"data-bos-mark": "candidate",
				cx: v(c.pivotIndex),
				cy: y(c.level),
				r: "7",
				fill: "none",
				stroke: "#d7c19a",
				strokeWidth: "2",
				strokeDasharray: "3 3"
			}),
			l && /* @__PURE__ */ m.jsxs("g", {
				"data-bos-mark": "known",
				children: [
					/* @__PURE__ */ m.jsx("line", {
						className: "bos-level",
						x1: v(c.pivotIndex),
						x2: v(o - 1) + 8,
						y1: y(c.level),
						y2: y(c.level),
						stroke: "#f1c97e",
						strokeWidth: "2.5",
						pathLength: "1"
					}),
					/* @__PURE__ */ m.jsx("circle", {
						cx: v(c.pivotIndex),
						cy: y(c.level),
						r: "6",
						fill: "#142a37",
						stroke: "#f1c97e",
						strokeWidth: "2.3"
					}),
					/* @__PURE__ */ m.jsx("text", {
						x: 18,
						y: Math.max(13, y(c.level) - 7),
						fontSize: "12",
						fill: "#f1c97e",
						children: Y(c.level)
					})
				]
			}),
			u && /* @__PURE__ */ m.jsxs("g", {
				"data-bos-mark": "crossing",
				children: [/* @__PURE__ */ m.jsx("circle", {
					className: "bos-cross",
					cx: v(c.breakIndex),
					cy: y(s[c.breakIndex][4]),
					r: "8",
					fill: "none",
					stroke: "#f1c97e",
					strokeWidth: "2.5"
				}), /* @__PURE__ */ m.jsx("text", {
					x: v(c.breakIndex) - 12,
					y: Math.max(13, y(s[c.breakIndex][4]) - 4),
					fontSize: "12",
					fill: "#f1c97e",
					textAnchor: "end",
					children: Y(s[c.breakIndex][4])
				})]
			}),
			/* @__PURE__ */ m.jsxs("text", {
				x: 16,
				y: "249",
				fontSize: "12",
				fill: "#cfe0e5",
				children: [s[0][0].slice(11, 16), " UTC"]
			}),
			/* @__PURE__ */ m.jsxs("text", {
				x: 416,
				y: "249",
				fontSize: "12",
				fill: "#cfe0e5",
				textAnchor: "end",
				children: [s.at(-1)?.[0].slice(11, 16), " UTC · M1"]
			})
		]
	});
}
function rt({ lang: e }) {
	let t = k("structure"), [n, r] = i.useState(0), [a, o] = i.useState(!1), [s, c] = i.useState(!0), [l, u] = i.useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches), d = i.useRef(null), f = i.useRef(null), h = i.useRef(2100), g = i.useRef(0), _ = (t) => p(J[t], e), v = () => {
		f.current !== null && (clearTimeout(f.current), f.current = null, h.current = Math.max(0, h.current - (performance.now() - g.current)));
	}, y = () => {
		v(), o(!1);
	};
	if (i.useEffect(() => {
		let e = matchMedia("(prefers-reduced-motion: reduce)"), t = () => {
			u(e.matches), e.matches && (y(), c(!0));
		};
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []), i.useEffect(() => {
		let e = () => {
			document.hidden && y();
		};
		document.addEventListener("visibilitychange", e);
		let t = new IntersectionObserver((e) => {
			e.some((e) => !e.isIntersecting) && y();
		}, { threshold: .08 });
		return d.current && t.observe(d.current), () => {
			t.disconnect(), document.removeEventListener("visibilitychange", e);
		};
	}, []), i.useEffect(() => {
		if (a && !l) return c(!1), g.current = performance.now(), f.current = window.setTimeout(() => {
			f.current = null, h.current = 2100, n === q.length - 1 ? o(!1) : r((e) => e + 1);
		}, h.current), v;
	}, [
		a,
		l,
		n
	]), !tt(t)) return /* @__PURE__ */ m.jsx("p", {
		role: "status",
		children: _("unknown")
	});
	let b = q[n], x = b > t.event.knownIndex, S = b > t.event.breakIndex, C = b > t.event.pivotIndex && !x, w = (e) => {
		let t = Math.max(0, Math.min(q.length - 1, e));
		t !== n && (v(), h.current = 2100, c(!a), r(t));
	};
	return /* @__PURE__ */ m.jsxs("section", {
		ref: d,
		className: "bos-replay",
		"data-bos-stage": "3:2",
		dir: e === "fa" ? "rtl" : "ltr",
		lang: e,
		"aria-label": _("title"),
		children: [
			/* @__PURE__ */ m.jsxs("div", {
				className: "bos-heading",
				children: [/* @__PURE__ */ m.jsx("h3", { children: _("title") }), /* @__PURE__ */ m.jsx("span", { children: _("badge") })]
			}),
			/* @__PURE__ */ m.jsxs("figure", { children: [/* @__PURE__ */ m.jsx(nt, {
				s: t,
				index: n,
				playing: a,
				staticFrame: s,
				reduced: l,
				lang: e
			}, n), /* @__PURE__ */ m.jsxs("figcaption", {
				"aria-live": a ? "off" : "polite",
				children: [
					p(et[n], e),
					C && /* @__PURE__ */ m.jsx("span", {
						className: "bos-inline-status",
						children: _("candidate")
					}),
					x && /* @__PURE__ */ m.jsxs("span", {
						className: "bos-inline-status",
						children: [
							_("known"),
							" ",
							/* @__PURE__ */ m.jsx("b", {
								dir: "ltr",
								children: Y(t.event.level)
							})
						]
					}),
					S && /* @__PURE__ */ m.jsxs("span", {
						className: "bos-inline-status",
						children: [
							_("crossing"),
							" ",
							/* @__PURE__ */ m.jsx("b", {
								dir: "ltr",
								children: Y(t.bars[t.event.breakIndex][4])
							})
						]
					})
				]
			})] }),
			/* @__PURE__ */ m.jsxs("div", {
				className: "bos-controls",
				children: [
					/* @__PURE__ */ m.jsx("button", {
						"data-bos-control": "play",
						type: "button",
						className: "primary",
						disabled: l,
						"aria-pressed": a,
						onClick: () => {
							a ? y() : l || (n === q.length - 1 && (h.current = 2100, r(0)), c(!1), o(!0));
						},
						children: _(a ? "pause" : "play")
					}),
					/* @__PURE__ */ m.jsx("button", {
						"data-bos-control": "prev",
						type: "button",
						disabled: n === 0,
						onClick: () => w(n - 1),
						children: _("prev")
					}),
					/* @__PURE__ */ m.jsxs("output", {
						"aria-label": _("step"),
						dir: "ltr",
						children: [
							n + 1,
							" / ",
							q.length
						]
					}),
					/* @__PURE__ */ m.jsx("button", {
						"data-bos-control": "next",
						type: "button",
						disabled: n === q.length - 1,
						onClick: () => w(n + 1),
						children: _("next")
					}),
					/* @__PURE__ */ m.jsx("button", {
						"data-bos-control": "reset",
						type: "button",
						onClick: () => {
							v(), h.current = 2100, r(0), c(!0), o(!1);
						},
						children: _("reset")
					})
				]
			}),
			l && /* @__PURE__ */ m.jsx("small", {
				className: "bos-note",
				children: _("reduced")
			}),
			/* @__PURE__ */ m.jsx("p", {
				className: "bos-note",
				children: _("safe")
			}),
			/* @__PURE__ */ m.jsxs("details", {
				className: "bos-source",
				children: [
					/* @__PURE__ */ m.jsx("summary", { children: _("source") }),
					/* @__PURE__ */ m.jsxs("p", {
						dir: "ltr",
						children: [
							O.instrument,
							" · ",
							O.timeframe,
							" · ",
							O.timestampSemantics,
							"; series ",
							/* @__PURE__ */ m.jsx("code", { children: "structure" }),
							" (16 of 36 closed bars)"
						]
					}),
					/* @__PURE__ */ m.jsx("p", { children: O.license }),
					/* @__PURE__ */ m.jsxs("p", { children: [
						O.volumeKind,
						"; ",
						O.spreadKind
					] }),
					/* @__PURE__ */ m.jsxs("p", {
						dir: "ltr",
						children: ["SHA-256 ", /* @__PURE__ */ m.jsx("code", { children: O.sourceSha256 })]
					}),
					/* @__PURE__ */ m.jsxs("p", {
						dir: "ltr",
						children: ["Derived CSV SHA-256 ", /* @__PURE__ */ m.jsx("code", { children: O.derivedCsvSha256 })]
					}),
					x && /* @__PURE__ */ m.jsxs("p", {
						dir: "ltr",
						children: [
							"Pivot ",
							t.bars[t.event.pivotIndex][0],
							" · confirmed ",
							t.bars[t.event.knownIndex][0],
							" · High ",
							Y(t.event.level)
						]
					}),
					S && /* @__PURE__ */ m.jsxs("p", {
						dir: "ltr",
						children: [
							"Observed ",
							t.bars[t.event.breakIndex][0],
							" · Close ",
							Y(t.bars[t.event.breakIndex][4])
						]
					}),
					/* @__PURE__ */ m.jsxs("a", {
						href: O.sourceUrl,
						target: "_blank",
						rel: "noopener noreferrer",
						children: [_("source"), " ↗"]
					})
				]
			})
		]
	});
}
var X = (e) => p(J.detail, e), it = {
	title: ["استودیوی مفاهیم متحرک", "Motion study studio"],
	historical: ["بازپخش تاریخی · کندل بسته", "Historical replay · closed candles"],
	concept: ["تصویر مفهومی مرحله‌ای · بدون داده بازار", "Conceptual stages · no market data"],
	play: ["پخش", "Play"],
	pause: ["مکث", "Pause"],
	back: ["قبلی", "Previous"],
	next: ["بعدی", "Next"],
	reset: ["بازنشانی", "Reset"],
	progress: ["مرحله", "Step"],
	of: ["از", "of"],
	shown: ["کندل آشکار", "Revealed candles"],
	source: ["منشأ داده و مجوز", "Data source and license"],
	unknown: ["داده معتبر در دسترس نیست؛ نمودار جایگزین ساخته نمی‌شود. از مسیر تمرین Replay برای ورود CSV استفاده کن.", "Qualified data unavailable; no substitute chart is generated. Use the existing Practice Replay CSV import."],
	reduced: ["کاهش حرکت فعال است؛ فقط مرحله‌ای پیش برو.", "Reduced motion is active; use manual steps only."],
	safe: ["فقط آموزش؛ بدون معامله واقعی، سیگنال یا پیش‌بینی.", "Educational only; no orders, signals or predictions."],
	pending: ["پیش از تأیید: این سطح هنوز شناخته نشده است.", "Before confirmation: this level is not yet known."],
	known: ["سطح پس از دو کندل راست شناخته شد؛ ادامه را آشکار کن.", "The level is known after two right-hand bars; reveal the next bars."],
	broken: ["Close بالاتر از سقف شناخته‌شده ثبت شد. نام BOS به تعریف و زمینه بستگی دارد.", "A close above the known high is observed. BOS classification depends on definition and context."],
	swept: ["سایه زیر کف شناخته‌شده و Close بالای آن مشاهده شد؛ سفارش توقف اثبات نشده.", "Wick below known low and close back above observed; stop orders not established."],
	beforeGap: ["تا کندل سوم بسته نشود، شکاف هندسی مشخص نیست.", "The geometric gap is unknown until the third candle closes."],
	afterGap: ["فاصله High اول تا Low سوم در کندل بسته مشاهده شد؛ پرشدن تضمین نیست.", "Gap from first High to third Low observed after close; fill is not guaranteed."],
	sessionWait: ["قبل از بسته‌شدن ۱۵ کندل، محدوده ثابت نیست.", "Opening range is not fixed until 15 bars close."],
	sessionKnown: ["محدوده ۱۵ دقیقه‌ای بسته شد؛ فقط مشاهده عبورهای بعدی.", "The 15-minute window is closed; observe later crossings only."],
	series: ["نمودار کندل‌های بسته آشکار به ترتیب UTC", "Chart of revealed closed candles in UTC order"],
	level: ["سطح شناخته‌شده", "Known level"],
	closeBreak: ["عبور Close", "Close crossing"],
	wickReturn: ["عبور سایه / بازگشت", "Wick cross / return"],
	gap: ["شکاف هندسی", "Geometric gap"],
	orHigh: ["سقف محدوده", "Range high"],
	orLow: ["کف محدوده", "Range low"],
	weighted: ["میانگین وزنی مظنه", "Quote-weighted average"],
	anchor: ["میانگین لنگرشده · کندل ۷", "Anchored average · bar 7"],
	actual: ["مقادیر آخرین کندل بسته", "Latest closed candle values"],
	quoteCount: ["تعداد مظنه", "Quote count"],
	spread: ["فاصله Bid/Ask", "Bid/Ask spread"],
	profile: ["پروفایل فعالیت مظنه · نه حجم معاملات", "Quote activity profile · not traded volume"],
	binWidth: ["عرض bin قیمت", "Price bin width"],
	poc: ["POC مظنه", "Quote POC"],
	va: ["محدوده ۷۰٪", "70% value area"],
	total: ["کل مظنه‌های آشکار", "Total revealed quotes"],
	hz: ["تعداد بیشتر/کمتر مظنه", "Higher/lower quote activity"],
	conceptualStep: ["مرحله آموزشی", "Learning stage"],
	finished: ["پایان مطالعه مرحله‌ای", "End of stepwise study"]
}, Z = (e, t) => p(it[e], t), Q = (e) => e.toLocaleString("en-US", { maximumFractionDigits: 4 });
function at({ s: e, step: t, kind: n, lang: r }) {
	let i = A(e, t), a = e.event, o = j(e, t), s = n === "session" ? re(i) : null, c = n === "vwap" ? M(i) : [], l = n === "vwap" ? M(i, 6) : [], u = [
		...i.map((e) => e[3]),
		...i.map((e) => e[2]),
		...c.map((e) => e.value),
		...l.map((e) => e.value)
	];
	o.known && a && "level" in a && u.push(a.level), o.known && a && "low" in a && u.push(a.low, a.high), s && u.push(s.high, s.low);
	let d = Math.min(...u), f = Math.max(...u), p = Math.max(.15, f - d);
	d -= p * .13, f += p * .13;
	let h = 536 / 36, g = (e) => 34 + (e + .5) * h, _ = (e) => 260 - (e - d) / (f - d) * 232, v = (e, t, n) => /* @__PURE__ */ m.jsxs("g", {
		"data-motion-mark": t,
		children: [/* @__PURE__ */ m.jsx("line", {
			x1: 34,
			x2: 570,
			y1: _(e),
			y2: _(e),
			stroke: n,
			strokeWidth: "1.7",
			strokeDasharray: "5 4"
		}), /* @__PURE__ */ m.jsxs("text", {
			x: 567,
			y: Math.max(12, _(e) - 5),
			textAnchor: "end",
			fill: n,
			children: [
				Z(t, r),
				" · ",
				Q(e)
			]
		})]
	}, t), y = a && "breakIndex" in a && o.observed && ["structure", "sweep"].includes(n) ? a.breakIndex : null;
	return /* @__PURE__ */ m.jsxs("svg", {
		className: "motion-chart",
		viewBox: "0 0 650 285",
		role: "img",
		"aria-label": Z("series", r),
		"data-visible-bars": i.length,
		children: [
			/* @__PURE__ */ m.jsx("rect", {
				x: "0",
				y: "0",
				width: "650",
				height: "285",
				rx: "13",
				fill: "#102536"
			}),
			Array.from({ length: 5 }, (e, t) => {
				let n = d + (f - d) * t / 4;
				return /* @__PURE__ */ m.jsxs("g", { children: [/* @__PURE__ */ m.jsx("line", {
					x1: 34,
					x2: 570,
					y1: _(n),
					y2: _(n),
					stroke: "#2b4658"
				}), /* @__PURE__ */ m.jsx("text", {
					x: 576,
					y: _(n) + 4,
					fill: "#d0dfeb",
					children: Q(n)
				})] }, t);
			}),
			i.map((e, t) => {
				let [n, r, a, o, s] = e, c = s >= r;
				return /* @__PURE__ */ m.jsxs("g", {
					className: t === i.length - 1 ? "motion-enter" : "",
					"data-candle-index": t,
					"data-candle-time": n,
					children: [
						/* @__PURE__ */ m.jsx("line", {
							x1: g(t),
							x2: g(t),
							y1: _(a),
							y2: _(o),
							stroke: c ? "#7ce4c8" : "#ffb0ac",
							strokeWidth: "1.6"
						}),
						/* @__PURE__ */ m.jsx("rect", {
							x: g(t) - 4.5,
							y: Math.min(_(r), _(s)),
							width: "9",
							height: Math.max(1.7, Math.abs(_(r) - _(s))),
							rx: "1",
							fill: c ? "#7ce4c8" : "#ffb0ac"
						}),
						t === y && /* @__PURE__ */ m.jsx("circle", {
							cx: g(t),
							cy: _(s),
							r: "9",
							fill: "none",
							stroke: "#ffd27e",
							strokeWidth: "2",
							"data-motion-mark": "observed"
						})
					]
				}, n);
			}),
			o.known && a && "level" in a && ["structure", "sweep"].includes(n) && /* @__PURE__ */ m.jsxs(m.Fragment, { children: [v(a.level, "level", "#ffd27e"), /* @__PURE__ */ m.jsx("circle", {
				"data-motion-mark": "pivot",
				cx: g(a.pivotIndex),
				cy: _(a.level),
				r: "7",
				stroke: "#ffd27e",
				fill: "none",
				strokeWidth: "2"
			})] }),
			o.known && a && "low" in a && n === "fvg" && /* @__PURE__ */ m.jsxs("g", {
				"data-motion-mark": "gap",
				children: [/* @__PURE__ */ m.jsx("rect", {
					x: g(a.firstIndex) - 4.5,
					y: _(a.high),
					width: Math.max(h * 3, g(i.length - 1) - g(a.firstIndex) + 5),
					height: Math.max(2, _(a.low) - _(a.high)),
					fill: "#80c2fc",
					fillOpacity: ".25",
					stroke: "#8acbff",
					strokeDasharray: "4 3"
				}), /* @__PURE__ */ m.jsx("text", {
					x: g(a.firstIndex) + 3,
					y: Math.max(12, _(a.high) - 5),
					fill: "#c6e8ff",
					children: Z("gap", r)
				})]
			}),
			s && /* @__PURE__ */ m.jsxs(m.Fragment, { children: [v(s.high, "orHigh", "#ffd27e"), v(s.low, "orLow", "#b6d7fd")] }),
			c.length > 1 && /* @__PURE__ */ m.jsx("polyline", {
				"data-motion-mark": "weighted",
				points: c.map((e) => g(e.i) + "," + _(e.value)).join(" "),
				fill: "none",
				stroke: "#ffd27e",
				strokeWidth: "2.2"
			}),
			l.length > 0 && /* @__PURE__ */ m.jsx("circle", {
				"data-motion-mark": "anchor",
				cx: g(6),
				cy: _(l[0].value),
				r: "5",
				stroke: "#b8d7f8",
				fill: "#102536",
				strokeWidth: "2"
			}),
			l.length > 1 && /* @__PURE__ */ m.jsx("polyline", {
				"data-motion-mark": "anchored",
				points: l.map((e) => g(e.i) + "," + _(e.value)).join(" "),
				fill: "none",
				stroke: "#b8d7f8",
				strokeWidth: "2.2",
				strokeDasharray: "4 3"
			}),
			/* @__PURE__ */ m.jsx("text", {
				x: 34,
				y: "278",
				fill: "#d0dfeb",
				children: "M1 · UTC CLOSE"
			}),
			/* @__PURE__ */ m.jsxs("text", {
				x: 570,
				y: "278",
				textAnchor: "end",
				fill: "#d0dfeb",
				children: [
					i.length,
					" / ",
					e.bars.length
				]
			})
		]
	});
}
function ot({ s: e, step: t, kind: n, lang: r }) {
	let i = e.event, a = j(e, t);
	return !i || !a.known ? null : "level" in i && ["structure", "sweep"].includes(n) ? /* @__PURE__ */ m.jsxs("div", {
		className: "motion-event-card",
		"data-event-known": "true",
		children: [/* @__PURE__ */ m.jsxs("div", { children: [
			/* @__PURE__ */ m.jsx("small", { children: p(["سطح تاریخی پس از تأیید", "Historical level confirmed"], r) }),
			/* @__PURE__ */ m.jsx("b", {
				dir: "ltr",
				children: Q(i.level)
			}),
			/* @__PURE__ */ m.jsx("time", {
				dir: "ltr",
				children: e.bars[i.knownIndex][0]
			})
		] }), a.observed && /* @__PURE__ */ m.jsxs("div", {
			"data-event-observed": "true",
			children: [
				/* @__PURE__ */ m.jsx("small", { children: p(["Close رخداد مشاهده‌شده", "Observed event close"], r) }),
				/* @__PURE__ */ m.jsx("b", {
					dir: "ltr",
					children: Q(e.bars[i.breakIndex][4])
				}),
				/* @__PURE__ */ m.jsx("time", {
					dir: "ltr",
					children: e.bars[i.breakIndex][0]
				})
			]
		})]
	}) : "low" in i && n === "fvg" ? /* @__PURE__ */ m.jsx("div", {
		className: "motion-event-card",
		children: /* @__PURE__ */ m.jsxs("div", { children: [
			/* @__PURE__ */ m.jsx("small", { children: p(["محدوده شکاف هندسی", "Geometric gap bounds"], r) }),
			/* @__PURE__ */ m.jsxs("b", {
				dir: "ltr",
				children: [
					Q(i.low),
					" – ",
					Q(i.high)
				]
			}),
			/* @__PURE__ */ m.jsx("time", {
				dir: "ltr",
				children: e.bars[i.knownIndex][0]
			})
		] })
	}) : null;
}
function st({ s: e, step: t, lang: n }) {
	let [r, a] = i.useState(.5), o = N(e, t, r);
	if (!o) return /* @__PURE__ */ m.jsx("p", { children: Z("unknown", n) });
	let s = o.rows.filter((e, t) => t > 0 && t < o.rows.length - 1 && e.key !== o.poc.key && e.count > o.rows[t - 1].count && e.count > o.rows[t + 1].count).sort((e, t) => t.count - e.count)[0], c = o.rows.filter((e, t) => t > 0 && t < o.rows.length - 1 && e.count > 0 && e.count < o.rows[t - 1].count && e.count < o.rows[t + 1].count).sort((e, t) => e.count - t.count)[0], l = Math.max(...o.rows.map((e) => e.count)), u = 205 / o.rows.length, d = (e) => 22 + (o.rows.length - 1 - e) * u, f = (e) => Math.max(0, 235 * e / l);
	return /* @__PURE__ */ m.jsxs("section", {
		className: "motion-extra",
		"aria-label": Z("profile", n),
		children: [
			/* @__PURE__ */ m.jsx("h4", { children: Z("profile", n) }),
			/* @__PURE__ */ m.jsxs("label", { children: [
				Z("binWidth", n),
				" ",
				/* @__PURE__ */ m.jsxs("select", {
					value: r,
					onChange: (e) => a(Number(e.currentTarget.value) === 1 ? 1 : .5),
					children: [/* @__PURE__ */ m.jsx("option", {
						value: ".5",
						children: "$0.50"
					}), /* @__PURE__ */ m.jsx("option", {
						value: "1",
						children: "$1.00"
					})]
				})
			] }),
			/* @__PURE__ */ m.jsxs("svg", {
				className: "motion-profile",
				viewBox: "0 0 350 250",
				role: "img",
				"aria-label": Z("profile", n),
				children: [
					/* @__PURE__ */ m.jsx("rect", {
						width: "350",
						height: "250",
						rx: "10",
						fill: "#102536"
					}),
					o.rows.map((e, t) => /* @__PURE__ */ m.jsx("rect", {
						x: 75,
						y: d(t),
						width: f(e.count),
						height: Math.max(1, u - .8),
						fill: e.key === o.poc.key ? "#ffd27e" : e.price >= o.low && e.price < o.high ? "#7ce4c8" : "#8ca9c3",
						"data-profile-bin": e.key,
						"data-profile-count": e.count
					}, e.key)),
					/* @__PURE__ */ m.jsx("text", {
						x: "8",
						y: "12",
						fill: "#d0dfeb",
						children: Q(o.rows.at(-1).price)
					}),
					/* @__PURE__ */ m.jsx("text", {
						x: "8",
						y: "242",
						fill: "#d0dfeb",
						children: Q(o.rows[0].price)
					})
				]
			}),
			/* @__PURE__ */ m.jsxs("div", {
				className: "motion-metrics",
				children: [
					/* @__PURE__ */ m.jsxs("span", { children: [/* @__PURE__ */ m.jsx("small", { children: Z("poc", n) }), /* @__PURE__ */ m.jsx("b", {
						dir: "ltr",
						children: Q(o.poc.price)
					})] }),
					/* @__PURE__ */ m.jsxs("span", { children: [/* @__PURE__ */ m.jsx("small", { children: Z("va", n) }), /* @__PURE__ */ m.jsxs("b", {
						dir: "ltr",
						children: [
							Q(o.low),
							" – ",
							Q(o.high)
						]
					})] }),
					/* @__PURE__ */ m.jsxs("span", { children: [/* @__PURE__ */ m.jsx("small", { children: Z("total", n) }), /* @__PURE__ */ m.jsx("b", {
						dir: "ltr",
						children: Q(o.total)
					})] }),
					/* @__PURE__ */ m.jsxs("span", { children: [/* @__PURE__ */ m.jsx("small", { children: p(["HVN-like · قله محلی مظنه", "HVN-like · quote local peak"], n) }), /* @__PURE__ */ m.jsx("b", {
						dir: "ltr",
						children: s ? Q(s.price) : "UNKNOWN"
					})] }),
					/* @__PURE__ */ m.jsxs("span", { children: [/* @__PURE__ */ m.jsx("small", { children: p(["LVN-like · دره محلی مظنه", "LVN-like · quote local valley"], n) }), /* @__PURE__ */ m.jsx("b", {
						dir: "ltr",
						children: c ? Q(c.price) : "UNKNOWN"
					})] })
				]
			}),
			/* @__PURE__ */ m.jsx("p", {
				className: "motion-note",
				children: p(["گره‌ها فقط بیشینه/کمینه محلی مثبت نسبت به دو bin مجاورند؛ POI ناحیه مطالعه انتخابی پژوهشگر است، نه سیگنال.", "Nodes are positive local peaks/valleys relative to two adjacent bins only; POI is a researcher-selected study region, not a signal."], n)
			})
		]
	});
}
function ct({ b: e, lang: t, quotes: n }) {
	return /* @__PURE__ */ m.jsxs("div", {
		className: "motion-latest",
		children: [/* @__PURE__ */ m.jsxs("span", { children: [
			Z("actual", t),
			" ",
			/* @__PURE__ */ m.jsx("time", {
				dateTime: e[0],
				dir: "ltr",
				children: e[0]
			})
		] }), /* @__PURE__ */ m.jsxs("div", {
			className: "motion-metrics",
			children: [[
				"O",
				"H",
				"L",
				"C"
			].map((t, n) => /* @__PURE__ */ m.jsxs("span", { children: [/* @__PURE__ */ m.jsx("small", { children: t }), /* @__PURE__ */ m.jsx("b", {
				dir: "ltr",
				children: Q(e[n + 1])
			})] }, t)), n && /* @__PURE__ */ m.jsxs(m.Fragment, { children: [/* @__PURE__ */ m.jsxs("span", { children: [/* @__PURE__ */ m.jsx("small", { children: Z("quoteCount", t) }), /* @__PURE__ */ m.jsx("b", {
				dir: "ltr",
				children: Q(e[5])
			})] }), /* @__PURE__ */ m.jsxs("span", { children: [/* @__PURE__ */ m.jsx("small", { children: Z("spread", t) }), /* @__PURE__ */ m.jsx("b", {
				dir: "ltr",
				children: Q(e[6])
			})] })] })]
		})]
	});
}
function lt(e, t, n, r) {
	if (!t) return p(e.frames[Math.min(n - 1, e.frames.length - 1)], r);
	let i = j(t, n);
	return e.kind === "structure" ? Z(i.known ? i.observed ? "broken" : "known" : "pending", r) : e.kind === "sweep" ? Z(i.known ? i.observed ? "swept" : "known" : "pending", r) : e.kind === "fvg" ? Z(i.known ? "afterGap" : "beforeGap", r) : e.kind === "session" ? Z(n < 15 ? "sessionWait" : "sessionKnown", r) : p(e.frames[Math.min(2, Math.floor((n - 1) / 12))], r);
}
function $({ chapter: e, sub: t, lang: n }) {
	let r = f[e + ":" + t], a = i.useMemo(() => r?.series ? k(r.series) : null, [r]), o = !!r?.series && !a, s = a ? a.bars.length : r?.frames.length || 1, [c, l] = i.useState(1), [u, d] = i.useState(!1), [h, g] = i.useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
	if (i.useEffect(() => {
		let e = window.matchMedia("(prefers-reduced-motion: reduce)"), t = () => {
			g(e.matches), e.matches && d(!1);
		};
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []), i.useEffect(() => {
		let e = () => {
			document.hidden && d(!1);
		};
		return document.addEventListener("visibilitychange", e), () => document.removeEventListener("visibilitychange", e);
	}, []), i.useEffect(() => {
		if (!u || h || c >= s) return;
		let e = window.setTimeout(() => l((e) => Math.min(s, e + 1)), a ? 650 : 1500);
		return () => window.clearTimeout(e);
	}, [
		u,
		h,
		c,
		s,
		a
	]), i.useEffect(() => {
		c >= s && d(!1);
	}, [c, s]), !r || o) return /* @__PURE__ */ m.jsx("p", {
		className: "motion-error",
		role: "status",
		children: Z("unknown", n)
	});
	let _ = (e) => {
		d(!1), l(Math.max(1, Math.min(s, e)));
	}, v = () => {
		h || (c >= s && l(1), d(!0));
	}, y = a ? A(a, c).at(-1) : null;
	return /* @__PURE__ */ m.jsxs("section", {
		className: "motion-lab",
		"data-motion-chapter": e,
		"data-motion-sub": t,
		"data-motion-kind": r.kind,
		dir: n === "fa" ? "rtl" : "ltr",
		"aria-label": Z("title", n),
		children: [
			/* @__PURE__ */ m.jsxs("div", {
				className: "motion-heading",
				children: [/* @__PURE__ */ m.jsxs("div", { children: [/* @__PURE__ */ m.jsx("p", {
					className: "eyebrow",
					children: Z("title", n)
				}), /* @__PURE__ */ m.jsx("h3", { children: p(r.title, n) })] }), /* @__PURE__ */ m.jsx("span", {
					className: "motion-badge",
					children: Z(a ? "historical" : "concept", n)
				})]
			}),
			/* @__PURE__ */ m.jsxs("div", {
				className: "motion-progress",
				children: [/* @__PURE__ */ m.jsx("progress", {
					value: c,
					max: s,
					"aria-label": Z("progress", n)
				}), /* @__PURE__ */ m.jsxs("b", {
					dir: "ltr",
					children: [
						c,
						" / ",
						s
					]
				})]
			}),
			a ? /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
				/* @__PURE__ */ m.jsx(at, {
					s: a,
					step: c,
					kind: r.kind,
					lang: n
				}),
				/* @__PURE__ */ m.jsx(ot, {
					s: a,
					step: c,
					kind: r.kind,
					lang: n
				}),
				y && /* @__PURE__ */ m.jsx(ct, {
					b: y,
					quotes: r.kind === "quotes" || r.kind === "vwap",
					lang: n
				}),
				r.kind === "profile" && /* @__PURE__ */ m.jsx(st, {
					s: a,
					step: c,
					lang: n
				}),
				r.kind === "vwap" && /* @__PURE__ */ m.jsxs("div", {
					className: "motion-legend",
					children: [/* @__PURE__ */ m.jsxs("span", { children: [
						"● ",
						Z("weighted", n),
						": HLC3 × quote count"
					] }), /* @__PURE__ */ m.jsxs("span", { children: ["◌ ", Z("anchor", n)] })]
				})
			] }) : /* @__PURE__ */ m.jsx("ol", {
				className: "motion-stages",
				children: r.frames.map((e, t) => /* @__PURE__ */ m.jsxs("li", {
					className: t + 1 === c ? "active motion-enter" : t + 1 < c ? "done" : "pending",
					"aria-current": t + 1 === c ? "step" : void 0,
					children: [/* @__PURE__ */ m.jsx("span", { children: t + 1 }), /* @__PURE__ */ m.jsxs("div", { children: [/* @__PURE__ */ m.jsxs("small", { children: [
						Z("conceptualStep", n),
						" ",
						t + 1
					] }), t < c ? /* @__PURE__ */ m.jsx("p", { children: p(e, n) }) : /* @__PURE__ */ m.jsx("p", {
						"aria-hidden": "true",
						children: "···"
					})] })]
				}, t))
			}),
			/* @__PURE__ */ m.jsxs("div", {
				className: "motion-controls",
				"aria-label": Z("progress", n),
				children: [
					/* @__PURE__ */ m.jsx("button", {
						type: "button",
						className: "primary",
						"data-motion-control": "play",
						disabled: u || h,
						onClick: v,
						children: Z("play", n)
					}),
					/* @__PURE__ */ m.jsx("button", {
						type: "button",
						"data-motion-control": "pause",
						disabled: !u,
						onClick: () => d(!1),
						children: Z("pause", n)
					}),
					/* @__PURE__ */ m.jsx("button", {
						type: "button",
						"data-motion-control": "back",
						disabled: c === 1,
						onClick: () => _(c - 1),
						children: Z("back", n)
					}),
					/* @__PURE__ */ m.jsx("button", {
						type: "button",
						"data-motion-control": "next",
						disabled: c === s,
						onClick: () => _(c + 1),
						children: Z("next", n)
					}),
					/* @__PURE__ */ m.jsx("button", {
						type: "button",
						"data-motion-control": "reset",
						onClick: () => _(1),
						children: Z("reset", n)
					})
				]
			}),
			/* @__PURE__ */ m.jsxs("label", {
				className: "motion-slider",
				children: [
					Z("progress", n),
					" ",
					/* @__PURE__ */ m.jsx("input", {
						type: "range",
						min: "1",
						max: s,
						value: c,
						onChange: (e) => _(Number(e.currentTarget.value)),
						"aria-label": Z("progress", n),
						dir: "ltr"
					})
				]
			}),
			h && /* @__PURE__ */ m.jsx("p", {
				className: "motion-note",
				children: Z("reduced", n)
			}),
			/* @__PURE__ */ m.jsx("div", {
				className: "motion-explain",
				role: "status",
				"aria-live": u ? "off" : "polite",
				children: lt(r, a, c, n)
			}),
			/* @__PURE__ */ m.jsxs("p", {
				className: "motion-note",
				children: [
					r.limit && p(r.limit, n),
					" ",
					Z("safe", n)
				]
			}),
			a && /* @__PURE__ */ m.jsxs("details", {
				className: "motion-provenance",
				children: [
					/* @__PURE__ */ m.jsx("summary", { children: Z("source", n) }),
					/* @__PURE__ */ m.jsxs("p", {
						dir: "ltr",
						children: [
							O.instrument,
							" · ",
							O.timeframe,
							" · ",
							O.timestampSemantics,
							" · ",
							a.start,
							" – ",
							a.end
						]
					}),
					/* @__PURE__ */ m.jsx("p", { children: O.license }),
					/* @__PURE__ */ m.jsxs("p", { children: [
						O.volumeKind,
						"; ",
						O.spreadKind
					] }),
					/* @__PURE__ */ m.jsxs("p", { children: ["SHA-256 ", /* @__PURE__ */ m.jsx("code", { children: O.sourceSha256 })] }),
					/* @__PURE__ */ m.jsx("a", {
						href: O.sourceUrl,
						target: "_blank",
						rel: "noopener noreferrer",
						children: Z("source", n)
					})
				]
			})
		]
	});
}
function ut(e) {
	return e.chapter === 11 && e.sub === 1 ? /* @__PURE__ */ m.jsxs(m.Fragment, { children: [/* @__PURE__ */ m.jsx(b, { lang: e.lang }), /* @__PURE__ */ m.jsxs("details", {
		className: "bos-original",
		children: [/* @__PURE__ */ m.jsx("summary", { children: X(e.lang) }), /* @__PURE__ */ m.jsx($, { ...e })]
	})] }) : e.chapter === 11 && e.sub === 2 ? /* @__PURE__ */ m.jsxs(m.Fragment, { children: [/* @__PURE__ */ m.jsx(C, { lang: e.lang }), /* @__PURE__ */ m.jsxs("details", {
		className: "bos-original",
		children: [/* @__PURE__ */ m.jsx("summary", { children: X(e.lang) }), /* @__PURE__ */ m.jsx($, { ...e })]
	})] }) : e.chapter === 12 && e.sub === 2 ? /* @__PURE__ */ m.jsxs(m.Fragment, { children: [/* @__PURE__ */ m.jsx(E, { lang: e.lang }), /* @__PURE__ */ m.jsxs("details", {
		className: "bos-original",
		children: [/* @__PURE__ */ m.jsx("summary", { children: X(e.lang) }), /* @__PURE__ */ m.jsx($, { ...e })]
	})] }) : e.chapter === 3 && e.sub === 2 ? /* @__PURE__ */ m.jsxs(m.Fragment, { children: [/* @__PURE__ */ m.jsx(rt, { lang: e.lang }), /* @__PURE__ */ m.jsxs("details", {
		className: "bos-original",
		children: [/* @__PURE__ */ m.jsx("summary", { children: X(e.lang) }), /* @__PURE__ */ m.jsx($, { ...e })]
	})] }) : P.has(`${e.chapter}:${e.sub}`) ? /* @__PURE__ */ m.jsxs(m.Fragment, { children: [/* @__PURE__ */ m.jsx(oe, {
		id: `${e.chapter}:${e.sub}`,
		lang: e.lang
	}), /* @__PURE__ */ m.jsxs("details", {
		className: "bos-original",
		children: [/* @__PURE__ */ m.jsx("summary", { children: X(e.lang) }), /* @__PURE__ */ m.jsx($, { ...e })]
	})] }) : se.has(`${e.chapter}:${e.sub}`) ? /* @__PURE__ */ m.jsxs(m.Fragment, { children: [/* @__PURE__ */ m.jsx(de, {
		id: `${e.chapter}:${e.sub}`,
		lang: e.lang
	}), /* @__PURE__ */ m.jsxs("details", {
		className: "bos-original",
		children: [/* @__PURE__ */ m.jsx("summary", { children: X(e.lang) }), /* @__PURE__ */ m.jsx($, { ...e })]
	})] }) : /* @__PURE__ */ m.jsx($, { ...e });
}
// .english-src/mountMotion.tsx
function dt(e, t, n, r) {
	let i = a.createRoot(e);
	return i.render(/* @__PURE__ */ m.jsx(ut, {
		chapter: t,
		sub: n,
		lang: r
	})), () => i.unmount();
}
export { dt as mount };
