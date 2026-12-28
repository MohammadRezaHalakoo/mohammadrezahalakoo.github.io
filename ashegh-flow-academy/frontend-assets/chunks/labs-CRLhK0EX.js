import { a as e, i as t, n, t as r } from "./jsx-runtime-lYcfFNjY.js";
// src/riskMath.ts
var i = /* @__PURE__ */ e(t(), 1), a = n();
function o(e, t, n, r, i, a) {
	if ([
		e,
		t,
		n,
		r,
		i,
		a
	].some((e) => typeof e != "number" || !Number.isFinite(e) || e > 1e6) || e < .01 || t < .01 || n < 0 || r < 0 || !Number.isInteger(i) || !Number.isInteger(a) || i < 1 || a < 0 || a > i) throw Error("اعداد معتبر وارد کن؛ شمار برد نمی‌تواند بیشتر از کل نمونه باشد.");
	let o = e - n, s = t + n + r, c = a / i, l = c * o - (1 - c) * s, u = o > 0 ? s / (o + s) : null, d = 1.959963984540054, f = d * d / i, p = (c + f / 2) / (1 + f), m = d * Math.sqrt((c * (1 - c) + f / 4) / i) / (1 + f);
	return {
		w: o,
		l: s,
		p: c,
		expected: l,
		be: u,
		low: Math.max(0, p - m),
		high: Math.min(1, p + m)
	};
}
// node_modules/@radix-ui/react-compose-refs/dist/index.mjs
var s = Object.defineProperty, c = (e, t) => s(e, "name", {
	value: t,
	configurable: !0
});
function l(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
c(l, "setRef");
function u(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = l(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : l(e[t], null);
			}
		};
	};
}
c(u, "composeRefs");
function d(...e) {
	return i.useCallback(u(...e), e);
}
c(d, "useComposedRefs");
// node_modules/@radix-ui/utils/dist/aria.mjs
var f = Object.defineProperty;
function p(...e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) if (typeof n == "string") for (let e of n.trim().split(/\s+/)) e && t.add(e);
	return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
((e, t) => f(e, "name", {
	value: t,
	configurable: !0
}))(p, "concatAriaDescribedby");
// node_modules/@radix-ui/utils/dist/type-checking.mjs
var m = Object.defineProperty, h = (e, t) => m(e, "name", {
	value: t,
	configurable: !0
});
h(function(e) {
	return !(!e || {}.toString.call(e) !== "[object Function]");
}, "isFunction");
function g(e) {
	return typeof e == "object" && !!e && "then" in e;
}
h(g, "isPromiseLike");
// node_modules/@radix-ui/utils/dist/react.mjs
var _ = Object.defineProperty, v = (e, t) => _(e, "name", {
	value: t,
	configurable: !0
}), y = i.use, b = Symbol.for("react.lazy");
function x(e) {
	return typeof e == "object" && !!e && "$$typeof" in e && e.$$typeof === b && "_payload" in e && g(e._payload);
}
v(x, "isLazyComponent"), v(function(e) {
	return (t) => t.pointerType === "mouse" ? e(t) : void 0;
}, "whenMouse");
function S(e) {
	let t = e;
	for (; x(t) && typeof y == "function";) t = y(t._payload);
	return t;
}
v(S, "useUnwrappedLazy");
// node_modules/@radix-ui/react-slot/dist/index.mjs
var C = Object.defineProperty, w = (e, t) => C(e, "name", {
	value: t,
	configurable: !0
}), T = i.use;
// @__NO_SIDE_EFFECTS__
function E(e) {
	let t = i.forwardRef((t, n) => {
		let { children: r, ...a } = t, o = null, s = !1, c = [];
		r = S(r), i.Children.forEach(r, (e) => {
			if (M(e)) {
				s = !0;
				let t = e, n = "child" in t.props ? t.props.child : t.props.children;
				for (; x(n) && typeof T == "function";) n = T(n._payload);
				o = k(t, n), c.push(o?.props?.children);
			} else c.push(e);
		}), o ? o = i.cloneElement(o, void 0, c) : !s && i.Children.count(r) === 1 && i.isValidElement(r) && (o = r);
		let l = o ? j(o) : void 0, u = d(n, l);
		if (!o) {
			if (r || r === 0) throw Error(s ? P(e) : N(e));
			return r;
		}
		let f = A(a, o.props ?? {});
		return o.type !== i.Fragment && (f.ref = n ? u : l), i.cloneElement(o, f);
	});
	return t.displayName = `${e}.Slot`, t;
}
w(E, "createSlot");
var D = /* @__PURE__ */ E("Slot"), O = Symbol.for("radix.slottable");
w(/* @__NO_SIDE_EFFECTS__ */ function(e) {
	let t = /* @__PURE__ */ w((e) => "child" in e ? e.children(e.child) : e.children, "Slottable");
	return t.displayName = `${e}.Slottable`, t.__radixId = O, t;
}, "createSlottable");
var k = /* @__PURE__ */ w((e, t) => "child" in e.props ? i.isValidElement(t) ? i.cloneElement(t, void 0, e.props.children(t.props.children)) : null : i.isValidElement(t) ? t : null, "getSlottableElementFromSlottable");
function A(e, t) {
	let n = { ...t };
	for (let r in t) {
		let i = e[r], a = t[r];
		/^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
			let t = a(...e);
			return i(...e), t;
		} : i && (n[r] = i) : r === "style" ? n[r] = {
			...i,
			...a
		} : r === "className" ? n[r] = [i, a].filter(Boolean).join(" ") : r === "aria-describedby" && (n[r] = p(a, i));
	}
	return {
		...e,
		...n
	};
}
w(A, "mergeProps");
function j(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, (n = t && "isReactWarning" in t && t.isReactWarning) ? e.props.ref : e.props.ref || e.ref);
}
w(j, "getElementRef");
function M(e) {
	return i.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === O;
}
w(M, "isSlottable");
var N = /* @__PURE__ */ w((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), P = /* @__PURE__ */ w((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), F = r();
function I({ className: e = "", asChild: t = !1, ...n }) {
	return /* @__PURE__ */ F.jsx(t ? D : "button", {
		className: "af-button focus-visible:outline-2 focus-visible:outline-offset-2 " + e,
		...n
	});
}
// src/RiskLab.tsx
var L = [
	"4",
	"9",
	"0.5",
	"0.2",
	"100",
	"70"
], R = [
	[
		"risk-win",
		"برد ناخالص هر معامله (واحد فرضی)",
		.01,
		"any"
	],
	[
		"risk-loss",
		"باخت ناخالص هر معامله (واحد فرضی)",
		.01,
		"any"
	],
	[
		"risk-cost",
		"هزینه رفت و برگشت هر معامله",
		0,
		"any"
	],
	[
		"risk-slip",
		"هزینه اضافی در معامله زیان‌ده",
		0,
		"any"
	],
	[
		"risk-n",
		"تعداد نمونه فرضی/تاریخی",
		1,
		"1"
	],
	[
		"risk-k",
		"تعداد برد در نمونه",
		0,
		"1"
	]
], z = (e) => e.toLocaleString("fa-IR", { maximumFractionDigits: 4 }), B = (e) => z(100 * e) + "٪", V = (e) => e.map((e) => e.trim() === "" ? NaN : Number(e)), H = "af-academy-public-risk-note-v1";
function U() {
	try {
		return localStorage.getItem(H) || "";
	} catch {
		return "";
	}
}
function W() {
	let [e, t] = i.useState(L), [n, r] = i.useState(() => o(...V(L))), [a, s] = i.useState(""), [c, l] = i.useState(U), [u, d] = i.useState("");
	return /* @__PURE__ */ F.jsxs(F.Fragment, { children: [
		/* @__PURE__ */ F.jsx("p", {
			className: "eyebrow",
			children: "RISK LAB · SIMULATED DATA"
		}),
		/* @__PURE__ */ F.jsx("h2", {
			id: "risk-title",
			children: "آزمایشگاه نقطه سربه‌سر و امید ریاضی"
		}),
		/* @__PURE__ */ F.jsx("p", { children: "آیا درصد برد بالا به‌تنهایی کافی است؟ با اعداد تمرینی یا آمار تاریخی واردشده، تفاوت برد، باخت و هزینه را یاد بگیر. این ابزار معامله یا قیمت واقعی پیشنهاد نمی‌کند." }),
		/* @__PURE__ */ F.jsxs("div", {
			className: "risk-layout",
			children: [/* @__PURE__ */ F.jsxs("form", {
				id: "risk-form",
				className: "card",
				onSubmit: function(t) {
					t.preventDefault();
					try {
						r(o(...V(e))), s("");
					} catch (e) {
						s(e instanceof Error ? e.message : "اعداد نامعتبر است."), r(null);
					}
				},
				onReset: function(e) {
					e.preventDefault(), t(L), s(""), r(o(...V(L)));
				},
				children: [
					/* @__PURE__ */ F.jsx("h3", { children: "۱. مفروضات آموزشی" }),
					/* @__PURE__ */ F.jsx("div", {
						className: "grid2",
						children: R.map(([n, i, a, o], c) => /* @__PURE__ */ F.jsxs("label", { children: [i, /* @__PURE__ */ F.jsx("input", {
							type: "number",
							id: n,
							min: a,
							max: 1e6,
							step: o,
							required: !0,
							value: e[c],
							onChange: (e) => {
								t((t) => t.map((t, n) => n === c ? e.target.value : t)), r(null), s("برای دیدن نتیجه تازه، محاسبه آموزشی را بزن.");
							}
						})] }, n))
					}),
					/* @__PURE__ */ F.jsx(I, {
						className: "primary",
						type: "submit",
						children: "محاسبه آموزشی"
					}),
					/* @__PURE__ */ F.jsx(I, {
						type: "reset",
						children: "بازگشت به مثال"
					}),
					/* @__PURE__ */ F.jsx("p", {
						className: "notice",
						children: "واحدها باید یکسان باشند. برد و باخت میانگین‌های ثابت فرض شده‌اند؛ هزینه‌ها تقریبی‌اند و توزیع واقعی ممکن است متفاوت باشد. شمار برد و باخت به‌صورت فرضی وارد شده است، نه از بازار."
					}),
					/* @__PURE__ */ F.jsx("p", {
						id: "risk-error",
						role: "alert",
						children: a
					})
				]
			}), /* @__PURE__ */ F.jsxs("div", {
				className: "card",
				id: "risk-output",
				"aria-live": "polite",
				hidden: !n,
				children: [/* @__PURE__ */ F.jsx("h3", { children: "۲. نتیجه محاسبه" }), n && /* @__PURE__ */ F.jsxs(F.Fragment, { children: [
					/* @__PURE__ */ F.jsx("div", {
						className: "risk-kpis",
						children: [
							[
								"برد خالص",
								"risk-w",
								z(n.w)
							],
							[
								"بزرگی باخت خالص",
								"risk-l",
								z(n.l)
							],
							[
								"نرخ سربه‌سر",
								"risk-be",
								n.be === null ? "دست‌نیافتنی" : B(n.be)
							],
							[
								"میانگین فرضی هر معامله",
								"risk-e",
								z(n.expected)
							]
						].map(([e, t, n]) => /* @__PURE__ */ F.jsxs("article", { children: [/* @__PURE__ */ F.jsx("small", { children: e }), /* @__PURE__ */ F.jsx("strong", {
							id: t,
							children: n
						})] }, t))
					}),
					/* @__PURE__ */ F.jsxs("p", {
						id: "risk-ci",
						className: "notice",
						children: [
							"نسبت برد نمونه ",
							B(n.p),
							"؛ بازه تقریبی ۹۵٪ ویلسون ",
							B(n.low),
							" تا ",
							B(n.high),
							" (با فرض استقلال نمونه‌ها؛ نه پیش‌بینی).",
							Number(e[4]) < 100 ? " نمونه کوچک است." : ""
						]
					}),
					/* @__PURE__ */ F.jsx("p", {
						id: "risk-summary",
						children: n.be === null ? "برد خالص مثبت نیست؛ باخت و هزینه‌ها جبران‌پذیر نیستند." : n.expected > 0 ? "در همین مثال و تحت مفروضات، میانگین مثبت است؛ نه شاهد سودآوری." : n.expected < 0 ? "در همین مثال، با وجود نسبت برد نمونه، میانگین منفی است." : "در همین مثال، میانگین تقریباً صفر است."
					}),
					/* @__PURE__ */ F.jsxs("div", {
						className: "risk-graphic",
						children: [/* @__PURE__ */ F.jsxs("svg", {
							viewBox: "0 0 320 88",
							role: "img",
							"aria-labelledby": "risk-graphic-label",
							children: [
								/* @__PURE__ */ F.jsx("title", {
									id: "risk-graphic-label",
									children: "مقایسه نسبت برد نمونه و نرخ سربه‌سر"
								}),
								/* @__PURE__ */ F.jsx("rect", {
									x: "14",
									y: "27",
									width: "292",
									height: "12",
									rx: "6",
									fill: "#cbd9d8"
								}),
								/* @__PURE__ */ F.jsx("rect", {
									id: "risk-bar",
									x: "14",
									y: "27",
									width: 292 * n.p,
									height: "12",
									rx: "6",
									fill: "#0b796b"
								}),
								n.be !== null && /* @__PURE__ */ F.jsx("line", {
									id: "risk-marker",
									x1: 14 + 292 * n.be,
									x2: 14 + 292 * n.be,
									y1: "15",
									y2: "49",
									stroke: "#ad6b20",
									strokeWidth: "3"
								}),
								/* @__PURE__ */ F.jsx("text", {
									x: "14",
									y: "70",
									fontSize: "12",
									children: "0%"
								}),
								/* @__PURE__ */ F.jsx("text", {
									x: "282",
									y: "70",
									fontSize: "12",
									children: "100%"
								})
							]
						}), /* @__PURE__ */ F.jsx("p", {
							className: "risk-legend",
							children: "سبز: نسبت برد نمونه · خط طلایی: سربه‌سر"
						})]
					}),
					/* @__PURE__ */ F.jsxs("details", { children: [/* @__PURE__ */ F.jsx("summary", { children: "جدول حساسیت به نرخ برد" }), /* @__PURE__ */ F.jsxs("table", {
						className: "risk-table",
						children: [/* @__PURE__ */ F.jsx("thead", { children: /* @__PURE__ */ F.jsxs("tr", { children: [/* @__PURE__ */ F.jsx("th", { children: "نرخ فرضی برد" }), /* @__PURE__ */ F.jsx("th", { children: "میانگین خالص فرضی" })] }) }), /* @__PURE__ */ F.jsx("tbody", {
							id: "risk-table",
							children: [
								.25,
								.5,
								.7,
								.9,
								1
							].map((e) => /* @__PURE__ */ F.jsxs("tr", { children: [/* @__PURE__ */ F.jsx("td", { children: B(e) }), /* @__PURE__ */ F.jsx("td", { children: z(e * n.w - (1 - e) * n.l) })] }, e))
						})]
					})] })
				] })]
			})]
		}),
		/* @__PURE__ */ F.jsxs("div", {
			className: "card",
			children: [
				/* @__PURE__ */ F.jsx("h3", { children: "۳. تمرین فاینمن" }),
				/* @__PURE__ */ F.jsx("p", { children: "چرا ممکن است ۷۰ معامله از ۱۰۰ برنده باشد ولی میانگین نتیجه منفی بماند؟ ابتدا با زبان خودت توضیح بده؛ سپس پاسخ نمونه را باز کن." }),
				/* @__PURE__ */ F.jsx("label", {
					htmlFor: "risk-note",
					children: "بازگویی خودت"
				}),
				/* @__PURE__ */ F.jsx("textarea", {
					id: "risk-note",
					rows: 3,
					maxLength: 1600,
					placeholder: "با مثال عددی یا رابطه ریاضی…",
					value: c,
					onChange: (e) => l(e.target.value)
				}),
				/* @__PURE__ */ F.jsx(I, {
					type: "button",
					id: "risk-save",
					onClick: function() {
						let e = c.trim();
						if (e.length < 15) d("حداقل ۱۵ حرف از توضیح خودت بنویس.");
						else try {
							localStorage.setItem(H, e), d("یادداشت روی همین دستگاه ذخیره شد؛ ارزیابی خودکار نیست.");
						} catch {
							d("ذخیره محلی در دسترس نیست.");
						}
					},
					children: "ثبت یادداشت روی دستگاه"
				}),
				/* @__PURE__ */ F.jsx("p", {
					id: "risk-note-status",
					role: "status",
					children: u
				}),
				/* @__PURE__ */ F.jsxs("details", { children: [
					/* @__PURE__ */ F.jsx("summary", { children: "پاسخ نمونه و فرمول" }),
					/* @__PURE__ */ F.jsx("p", {
						dir: "ltr",
						children: "W = gross win − fee; L = gross loss + fee + extra loss cost; E = pW − (1−p)L; p_BE = L/(W+L) if W > 0."
					}),
					/* @__PURE__ */ F.jsx("p", { children: "وقتی بزرگی باخت بیشتر از برد است، تعداد برد زیاد ممکن است همچنان هزینه و باخت را جبران نکند. اگر برد خالص مثبت نباشد و باخت منفی باشد، نرخ سربه‌سر قابل دستیابی نداریم. نسبت برد مشاهده‌شده و بازه ویلسون توصیف نمونه‌اند و تضمین آینده نیستند." })
				] }),
				/* @__PURE__ */ F.jsxs("p", {
					className: "notice",
					children: [
						"مبنای ایده: ابزار عمومی ",
						/* @__PURE__ */ F.jsx("a", {
							href: "https://salazarcapital.netlify.app/breakeven/",
							target: "_blank",
							rel: "noopener noreferrer",
							children: "Breakeven Win Rate"
						}),
						"؛ پیاده‌سازی مستقل فارسی، بدون کپی کد یا ادعای صحت بک‌تست سازنده."
					]
				})
			]
		})
	] });
}
// src/prompts.ts
var G = [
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
function K(e, t) {
	return e = e.trim().toLowerCase(), G.filter((n) => (!t || n.category === t) && (!e || (n.title + " " + n.tags + " " + n.text).toLowerCase().includes(e)));
}
// src/PromptLab.tsx
var q = {
	learn: "آموزشی",
	practice: "تمرین عملی",
	research: "پژوهشی"
};
function J({ p: e }) {
	let t = i.useRef(null), [n, r] = i.useState("");
	return /* @__PURE__ */ F.jsxs("article", { children: [
		/* @__PURE__ */ F.jsx("small", { children: q[e.category] }),
		/* @__PURE__ */ F.jsx("h3", { children: e.title }),
		/* @__PURE__ */ F.jsx("textarea", {
			ref: t,
			readOnly: !0,
			rows: 6,
			"aria-label": e.title,
			value: e.text
		}),
		/* @__PURE__ */ F.jsx(I, {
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
		/* @__PURE__ */ F.jsx("p", {
			role: "status",
			children: n
		})
	] });
}
function Y() {
	let [e, t] = i.useState(""), [n, r] = i.useState(""), a = K(e, n);
	return /* @__PURE__ */ F.jsxs(F.Fragment, { children: [
		/* @__PURE__ */ F.jsx("p", {
			className: "eyebrow",
			children: "PROMPT LIBRARY · ASHEGH FLOW"
		}),
		/* @__PURE__ */ F.jsx("h2", {
			id: "prompt-title",
			children: "کتابخانه پرامپت آموزشی و پژوهشی"
		}),
		/* @__PURE__ */ F.jsx("p", { children: "پرامپت‌های مستقل و قابل کپی برای مطالعه، تحلیل تصویر تاریخی و بازبینی پژوهش. از مدل بخواه اول شواهد را ببیند، سپس هر مرحله را بررسی کند." }),
		/* @__PURE__ */ F.jsx("label", {
			htmlFor: "prompt-filter",
			children: "جست‌وجو در الگوها"
		}),
		/* @__PURE__ */ F.jsx("input", {
			id: "prompt-filter",
			type: "search",
			placeholder: "BOS، Replay، بک‌تست، Feynman…",
			value: e,
			onChange: (e) => t(e.target.value)
		}),
		/* @__PURE__ */ F.jsx("label", {
			htmlFor: "prompt-category",
			children: "نوع استفاده"
		}),
		/* @__PURE__ */ F.jsxs("select", {
			id: "prompt-category",
			value: n,
			onChange: (e) => r(e.target.value),
			children: [
				/* @__PURE__ */ F.jsx("option", {
					value: "",
					children: "همه"
				}),
				/* @__PURE__ */ F.jsx("option", {
					value: "learn",
					children: "آموزشی"
				}),
				/* @__PURE__ */ F.jsx("option", {
					value: "practice",
					children: "تمرین عملی"
				}),
				/* @__PURE__ */ F.jsx("option", {
					value: "research",
					children: "پژوهشی"
				})
			]
		}),
		/* @__PURE__ */ F.jsxs("p", {
			id: "prompt-count",
			role: "status",
			children: [a.length.toLocaleString("fa-IR"), " الگو"]
		}),
		/* @__PURE__ */ F.jsx("div", {
			id: "prompt-results",
			className: "prompt-grid",
			children: a.length ? a.map((e) => /* @__PURE__ */ F.jsx(J, { p: e }, e.title)) : /* @__PURE__ */ F.jsx("p", { children: "الگویی پیدا نشد." })
		}),
		/* @__PURE__ */ F.jsxs("p", {
			className: "notice",
			children: [
				"ایده ساخت کتابخانه از ",
				/* @__PURE__ */ F.jsx("a", {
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
// src/labs.tsx
function X(e, t) {
	a.createRoot(e).render(t === "risk-lab" ? /* @__PURE__ */ F.jsx(W, {}) : /* @__PURE__ */ F.jsx(Y, {}));
}
export { X as mountLab };
