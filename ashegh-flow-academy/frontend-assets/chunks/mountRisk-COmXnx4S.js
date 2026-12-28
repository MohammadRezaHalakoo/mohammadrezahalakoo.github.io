import { a as e, i as t, n, t as r } from "./jsx-runtime-lYcfFNjY.js";
import { t as i } from "./ui--yeggRAu.js";
// src/riskMath.ts
var a = /* @__PURE__ */ e(t(), 1), o = n();
function s(e, t, n, r, i, a) {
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
// src/RiskLab.tsx
var c = r(), l = [
	"4",
	"9",
	"0.5",
	"0.2",
	"100",
	"70"
], u = [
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
], d = (e) => e.toLocaleString("fa-IR", { maximumFractionDigits: 4 }), f = (e) => d(100 * e) + "٪", p = (e) => e.map((e) => e.trim() === "" ? NaN : Number(e)), m = "af-academy-public-risk-note-v1";
function h() {
	try {
		return localStorage.getItem(m) || "";
	} catch {
		return "";
	}
}
function g() {
	let [e, t] = a.useState(l), [n, r] = a.useState(() => s(...p(l))), [o, g] = a.useState(""), [_, v] = a.useState(h), [y, b] = a.useState("");
	return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
		/* @__PURE__ */ c.jsx("p", {
			className: "eyebrow",
			children: "RISK LAB · SIMULATED DATA"
		}),
		/* @__PURE__ */ c.jsx("h2", {
			id: "risk-title",
			children: "آزمایشگاه نقطه سربه‌سر و امید ریاضی"
		}),
		/* @__PURE__ */ c.jsx("p", { children: "آیا درصد برد بالا به‌تنهایی کافی است؟ با اعداد تمرینی یا آمار تاریخی واردشده، تفاوت برد، باخت و هزینه را یاد بگیر. این ابزار معامله یا قیمت واقعی پیشنهاد نمی‌کند." }),
		/* @__PURE__ */ c.jsxs("div", {
			className: "risk-layout",
			children: [/* @__PURE__ */ c.jsxs("form", {
				id: "risk-form",
				className: "card",
				onSubmit: function(t) {
					t.preventDefault();
					try {
						r(s(...p(e))), g("");
					} catch (e) {
						g(e instanceof Error ? e.message : "اعداد نامعتبر است."), r(null);
					}
				},
				onReset: function(e) {
					e.preventDefault(), t(l), g(""), r(s(...p(l)));
				},
				children: [
					/* @__PURE__ */ c.jsx("h3", { children: "۱. مفروضات آموزشی" }),
					/* @__PURE__ */ c.jsx("div", {
						className: "grid2",
						children: u.map(([n, i, a, o], s) => /* @__PURE__ */ c.jsxs("label", { children: [i, /* @__PURE__ */ c.jsx("input", {
							type: "number",
							id: n,
							min: a,
							max: 1e6,
							step: o,
							required: !0,
							value: e[s],
							onChange: (e) => {
								t((t) => t.map((t, n) => n === s ? e.target.value : t)), r(null), g("برای دیدن نتیجه تازه، محاسبه آموزشی را بزن.");
							}
						})] }, n))
					}),
					/* @__PURE__ */ c.jsx(i, {
						className: "primary",
						type: "submit",
						children: "محاسبه آموزشی"
					}),
					/* @__PURE__ */ c.jsx(i, {
						type: "reset",
						children: "بازگشت به مثال"
					}),
					/* @__PURE__ */ c.jsx("p", {
						className: "notice",
						children: "واحدها باید یکسان باشند. برد و باخت میانگین‌های ثابت فرض شده‌اند؛ هزینه‌ها تقریبی‌اند و توزیع واقعی ممکن است متفاوت باشد. شمار برد و باخت به‌صورت فرضی وارد شده است، نه از بازار."
					}),
					/* @__PURE__ */ c.jsx("p", {
						id: "risk-error",
						role: "alert",
						children: o
					})
				]
			}), /* @__PURE__ */ c.jsxs("div", {
				className: "card",
				id: "risk-output",
				"aria-live": "polite",
				hidden: !n,
				children: [/* @__PURE__ */ c.jsx("h3", { children: "۲. نتیجه محاسبه" }), n && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
					/* @__PURE__ */ c.jsx("div", {
						className: "risk-kpis",
						children: [
							[
								"برد خالص",
								"risk-w",
								d(n.w)
							],
							[
								"بزرگی باخت خالص",
								"risk-l",
								d(n.l)
							],
							[
								"نرخ سربه‌سر",
								"risk-be",
								n.be === null ? "دست‌نیافتنی" : f(n.be)
							],
							[
								"میانگین فرضی هر معامله",
								"risk-e",
								d(n.expected)
							]
						].map(([e, t, n]) => /* @__PURE__ */ c.jsxs("article", { children: [/* @__PURE__ */ c.jsx("small", { children: e }), /* @__PURE__ */ c.jsx("strong", {
							id: t,
							children: n
						})] }, t))
					}),
					/* @__PURE__ */ c.jsxs("p", {
						id: "risk-ci",
						className: "notice",
						children: [
							"نسبت برد نمونه ",
							f(n.p),
							"؛ بازه تقریبی ۹۵٪ ویلسون ",
							f(n.low),
							" تا ",
							f(n.high),
							" (با فرض استقلال نمونه‌ها؛ نه پیش‌بینی).",
							Number(e[4]) < 100 ? " نمونه کوچک است." : ""
						]
					}),
					/* @__PURE__ */ c.jsx("p", {
						id: "risk-summary",
						children: n.be === null ? "برد خالص مثبت نیست؛ باخت و هزینه‌ها جبران‌پذیر نیستند." : n.expected > 0 ? "در همین مثال و تحت مفروضات، میانگین مثبت است؛ نه شاهد سودآوری." : n.expected < 0 ? "در همین مثال، با وجود نسبت برد نمونه، میانگین منفی است." : "در همین مثال، میانگین تقریباً صفر است."
					}),
					/* @__PURE__ */ c.jsxs("div", {
						className: "risk-graphic",
						children: [/* @__PURE__ */ c.jsxs("svg", {
							viewBox: "0 0 320 88",
							role: "img",
							"aria-labelledby": "risk-graphic-label",
							children: [
								/* @__PURE__ */ c.jsx("title", {
									id: "risk-graphic-label",
									children: "مقایسه نسبت برد نمونه و نرخ سربه‌سر"
								}),
								/* @__PURE__ */ c.jsx("rect", {
									x: "14",
									y: "27",
									width: "292",
									height: "12",
									rx: "6",
									fill: "#cbd9d8"
								}),
								/* @__PURE__ */ c.jsx("rect", {
									id: "risk-bar",
									x: "14",
									y: "27",
									width: 292 * n.p,
									height: "12",
									rx: "6",
									fill: "#0b796b"
								}),
								n.be !== null && /* @__PURE__ */ c.jsx("line", {
									id: "risk-marker",
									x1: 14 + 292 * n.be,
									x2: 14 + 292 * n.be,
									y1: "15",
									y2: "49",
									stroke: "#ad6b20",
									strokeWidth: "3"
								}),
								/* @__PURE__ */ c.jsx("text", {
									x: "14",
									y: "70",
									fontSize: "12",
									children: "0%"
								}),
								/* @__PURE__ */ c.jsx("text", {
									x: "282",
									y: "70",
									fontSize: "12",
									children: "100%"
								})
							]
						}), /* @__PURE__ */ c.jsx("p", {
							className: "risk-legend",
							children: "سبز: نسبت برد نمونه · خط طلایی: سربه‌سر"
						})]
					}),
					/* @__PURE__ */ c.jsxs("details", { children: [/* @__PURE__ */ c.jsx("summary", { children: "جدول حساسیت به نرخ برد" }), /* @__PURE__ */ c.jsxs("table", {
						className: "risk-table",
						children: [/* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [/* @__PURE__ */ c.jsx("th", { children: "نرخ فرضی برد" }), /* @__PURE__ */ c.jsx("th", { children: "میانگین خالص فرضی" })] }) }), /* @__PURE__ */ c.jsx("tbody", {
							id: "risk-table",
							children: [
								.25,
								.5,
								.7,
								.9,
								1
							].map((e) => /* @__PURE__ */ c.jsxs("tr", { children: [/* @__PURE__ */ c.jsx("td", { children: f(e) }), /* @__PURE__ */ c.jsx("td", { children: d(e * n.w - (1 - e) * n.l) })] }, e))
						})]
					})] })
				] })]
			})]
		}),
		/* @__PURE__ */ c.jsxs("div", {
			className: "card",
			children: [
				/* @__PURE__ */ c.jsx("h3", { children: "۳. تمرین فاینمن" }),
				/* @__PURE__ */ c.jsx("p", { children: "چرا ممکن است ۷۰ معامله از ۱۰۰ برنده باشد ولی میانگین نتیجه منفی بماند؟ ابتدا با زبان خودت توضیح بده؛ سپس پاسخ نمونه را باز کن." }),
				/* @__PURE__ */ c.jsx("label", {
					htmlFor: "risk-note",
					children: "بازگویی خودت"
				}),
				/* @__PURE__ */ c.jsx("textarea", {
					id: "risk-note",
					rows: 3,
					maxLength: 1600,
					placeholder: "با مثال عددی یا رابطه ریاضی…",
					value: _,
					onChange: (e) => v(e.target.value)
				}),
				/* @__PURE__ */ c.jsx(i, {
					type: "button",
					id: "risk-save",
					onClick: function() {
						let e = _.trim();
						if (e.length < 15) b("حداقل ۱۵ حرف از توضیح خودت بنویس.");
						else try {
							localStorage.setItem(m, e), b("یادداشت روی همین دستگاه ذخیره شد؛ ارزیابی خودکار نیست.");
						} catch {
							b("ذخیره محلی در دسترس نیست.");
						}
					},
					children: "ثبت یادداشت روی دستگاه"
				}),
				/* @__PURE__ */ c.jsx("p", {
					id: "risk-note-status",
					role: "status",
					children: y
				}),
				/* @__PURE__ */ c.jsxs("details", { children: [
					/* @__PURE__ */ c.jsx("summary", { children: "پاسخ نمونه و فرمول" }),
					/* @__PURE__ */ c.jsx("p", {
						dir: "ltr",
						children: "W = gross win − fee; L = gross loss + fee + extra loss cost; E = pW − (1−p)L; p_BE = L/(W+L) if W > 0."
					}),
					/* @__PURE__ */ c.jsx("p", { children: "وقتی بزرگی باخت بیشتر از برد است، تعداد برد زیاد ممکن است همچنان هزینه و باخت را جبران نکند. اگر برد خالص مثبت نباشد و باخت منفی باشد، نرخ سربه‌سر قابل دستیابی نداریم. نسبت برد مشاهده‌شده و بازه ویلسون توصیف نمونه‌اند و تضمین آینده نیستند." })
				] }),
				/* @__PURE__ */ c.jsxs("p", {
					className: "notice",
					children: [
						"مبنای ایده: ابزار عمومی ",
						/* @__PURE__ */ c.jsx("a", {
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
// src/mountRisk.tsx
var _ = (e) => o.createRoot(e).render(/* @__PURE__ */ c.jsx(g, {}));
export { _ as mount };
