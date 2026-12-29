import { a as e, i as t, n, t as r } from "./jsx-runtime-lYcfFNjY.js";
import { t as i } from "./ui-xehp24gU.js";
// src/prompts.ts
var a = /* @__PURE__ */ e(t(), 1), o = n(), s = [
	{
		title: "آموزش ساختار بازار | BOS / CHoCH / MSS",
		category: "learn",
		tags: "BOS CHoCH MSS Feynman",
		text: "نقش مدرس سخت‌گیر آموزشی را بگیر. موضوع را ابتدا با سه سؤال کوتاه ارزیابی کن. تعریف ساده و فنی BOS، CHoCH و MSS را با مثال کاملاً فرضی و تفاوت‌ها نشان بده. یک نمودار شماتیک مرحله‌ای ایجاد کن. از من بخواه با زبان خودم توضیح دهم؛ یک خطای مفهومی را اصلاح کن. بدون پاسخ من، تسلط ثبت نکن. هیچ سیگنال واقعی تولید نکن."
	},
	{
		title: "مرور فعال درس | PQ4R / SQ3R",
		category: "learn",
		tags: "Feynman Flashcards Active Recall PQ4R SQ3R",
		text: "از یادداشت‌هایی که خودم ارائه می‌کنم، ابتدا یک نمای کلی و سه سؤال بساز، بعد از من بخواه مفهوم را بازگو کنم. حداکثر پنج فلش‌کارت اصیل با پاسخ کوتاه و یک مثال کاربردی بساز؛ بدون کپی متن کتاب. تکمیل و مرور ۱، ۳، ۷ و ۱۴ روز را تنها بر مبنای پاسخ واقعی ثبت کن."
	},
	{
		title: "Replay کندل‌به‌کندل",
		category: "practice",
		tags: "Replay OHLCV chart",
		text: "ورودی من داده تاریخی یا تصویر است. منبع، تایم‌فریم و ترتیب کندل‌ها را مشخص کن؛ اگر نامعلوم است، بگو. فقط کندل‌های آشکار را توصیف کن، آینده را پنهان نگه دار. از من یک مشاهده، یک فرضیه و شرط ابطال آموزشی بخواه؛ سپس فقط یک کندل جدید را آشکار کن. هیچ توصیه معامله‌ای نده."
	},
	{
		title: "ممیزی مشاهده و فرضیه",
		category: "practice",
		tags: "Sweep FVG Order Block VWAP",
		text: "از تصویر ارائه‌شده سه ستون بساز: مشاهده قابل‌تأیید، برداشت نامطمئن و شاهد مفقود. Sweep، FVG، Order Block و VWAP را فقط در صورت مشاهده روشن نام ببر. اگر محور، حجم یا زمان در دسترس نیست، عددسازی نکن. یک سؤال طراحی کن تا خودم مشاهده و فرضیه را تفکیک کنم."
	},
	{
		title: "استخراج قواعد استراتژی منتشرشده",
		category: "research",
		tags: "Strategy rules source license",
		text: "منبع مشخص، تاریخ، نسخه و مجوز را بررسی کن. منطق استراتژی را به زبان مستقل در جدول شروط ورود فرضی، ابطال، خروج، هزینه، زمان تأیید و موارد مبهم بنویس. فرق بین ادعای سازنده و شواهد مستقل را رعایت کن. اگر قواعد کامل نیستند، RULES_INCOMPLETE و BACKTEST_NOT_RUN؛ هیچ بخش مفقودی را حدس نزن."
	},
	{
		title: "پیش‌ثبت آزمون تاریخی و کنترل هزینه",
		category: "research",
		tags: "Backtest OOS Walk Forward costs",
		text: "قبل از دیدن داده آزمون، فرضیه و قواعد ثابت، منبع و بازه، اندازه نمونه مستقل، هزینه و slippage فرضی، split زمانی و معیار پذیرش را ثبت کن. از look-ahead و تغییر پارامتر روی آزمون نهایی جلوگیری کن. نتیجه را با تعداد معاملات، expectancy، PF، drawdown و عدم قطعیت گزارش کن؛ Win rate به تنهایی کافی نیست. بدون اجرای واقعی، نتیجه نساز."
	},
	{
		title: "ممیزی تیونینگ و خطای تکرارشونده",
		category: "research",
		tags: "Harness Ralph loop anti-overfit",
		text: "نسخه پایه و تغییر پیشنهادی را جدا کن؛ پیش از آزمون مشخص کن کدام فیلتر تغییر می‌کند و چرا. فقط داده توسعه را برای تیون استفاده کن. داده آزمون نهایی جدا باشد. هر چرخه شواهد، نتیجه، شکست و تصمیم نگهداری یا رد را ثبت کند؛ مسیر رد شده را دوباره به عنوان استراتژی تازه نشمار."
	},
	{
		title: "ژورنال و مرور خطاها",
		category: "practice",
		tags: "journal review emotions",
		text: "فقط بر اساس یادداشت‌های آموزشی خودم، خطاهای تکراری را گروه‌بندی کن. برای هر خطا یک شاهد، توضیح ساده، سؤال بازیابی و تمرین کوچک پیشنهاد بده. قضاوت یا حدس درباره عملکرد واقعی نکن؛ پیشرفت را بر اساس پاسخ و تمرین ثبت‌شده بسنج."
	}
];
function c(e, t) {
	return e = e.trim().toLowerCase(), s.filter((n) => (!t || n.category === t) && (!e || (n.title + " " + n.tags + " " + n.text).toLowerCase().includes(e)));
}
// src/PromptLab.tsx
var l = r(), u = {
	learn: "آموزشی",
	practice: "تمرین عملی",
	research: "پژوهشی"
};
function d({ p: e }) {
	let t = a.useRef(null), [n, r] = a.useState("");
	return /* @__PURE__ */ l.jsxs("article", { children: [
		/* @__PURE__ */ l.jsx("small", { children: u[e.category] }),
		/* @__PURE__ */ l.jsx("h3", { children: e.title }),
		/* @__PURE__ */ l.jsx("textarea", {
			ref: t,
			readOnly: !0,
			rows: 6,
			"aria-label": e.title,
			value: e.text
		}),
		/* @__PURE__ */ l.jsx(i, {
			type: "button",
			onClick: async function() {
				try {
					await navigator.clipboard.writeText(e.text), r("کپی شد.");
				} catch {
					t.current?.focus(), t.current?.select(), r("متن انتخاب شد؛ دستی کپی کن.");
				}
			},
			children: "کپی پرامپت"
		}),
		/* @__PURE__ */ l.jsx("p", {
			role: "status",
			children: n
		})
	] });
}
function f() {
	let [e, t] = a.useState(""), [n, r] = a.useState(""), i = c(e, n);
	return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
		/* @__PURE__ */ l.jsx("p", {
			className: "eyebrow",
			children: "PROMPT LIBRARY · ASHEGH FLOW"
		}),
		/* @__PURE__ */ l.jsx("h2", {
			id: "prompt-title",
			children: "کتابخانه پرامپت آموزشی و پژوهشی"
		}),
		/* @__PURE__ */ l.jsx("p", { children: "پرامپت‌های مستقل و قابل کپی برای مطالعه، تحلیل تصویر تاریخی و بازبینی پژوهش. از مدل بخواه اول شواهد را ببیند، سپس هر مرحله را بررسی کند." }),
		/* @__PURE__ */ l.jsx("label", {
			htmlFor: "prompt-filter",
			children: "جست‌وجو در الگوها"
		}),
		/* @__PURE__ */ l.jsx("input", {
			id: "prompt-filter",
			type: "search",
			placeholder: "BOS، Replay، بک‌تست، Feynman…",
			value: e,
			onChange: (e) => t(e.target.value)
		}),
		/* @__PURE__ */ l.jsx("label", {
			htmlFor: "prompt-category",
			children: "نوع استفاده"
		}),
		/* @__PURE__ */ l.jsxs("select", {
			id: "prompt-category",
			value: n,
			onChange: (e) => r(e.target.value),
			children: [
				/* @__PURE__ */ l.jsx("option", {
					value: "",
					children: "همه"
				}),
				/* @__PURE__ */ l.jsx("option", {
					value: "learn",
					children: "آموزشی"
				}),
				/* @__PURE__ */ l.jsx("option", {
					value: "practice",
					children: "تمرین عملی"
				}),
				/* @__PURE__ */ l.jsx("option", {
					value: "research",
					children: "پژوهشی"
				})
			]
		}),
		/* @__PURE__ */ l.jsxs("p", {
			id: "prompt-count",
			role: "status",
			children: [i.length.toLocaleString("fa-IR"), " الگو"]
		}),
		/* @__PURE__ */ l.jsx("div", {
			id: "prompt-results",
			className: "prompt-grid",
			children: i.length ? i.map((e) => /* @__PURE__ */ l.jsx(d, { p: e }, e.title)) : /* @__PURE__ */ l.jsx("p", { children: "الگویی پیدا نشد." })
		}),
		/* @__PURE__ */ l.jsxs("p", {
			className: "notice",
			children: [
				"ایده ساخت کتابخانه از ",
				/* @__PURE__ */ l.jsx("a", {
					href: "https://code.claude.com/docs/en/prompt-library",
					target: "_blank",
					rel: "noopener noreferrer",
					children: "Claude Code Prompt Library"
				}),
				". محتوای این بخش اصیل و متناسب با آکادمی است. کپی به کلیپ‌بورد به معنای ارسال داده یا اجرای خودکار نیست."
			]
		})
	] });
}
// src/mountPrompt.tsx
var p = (e) => o.createRoot(e).render(/* @__PURE__ */ l.jsx(f, {}));
export { p as mount };
