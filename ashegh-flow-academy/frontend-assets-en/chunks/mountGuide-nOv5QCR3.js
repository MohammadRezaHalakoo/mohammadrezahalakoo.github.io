import { a as e, i as t, n, t as r } from "./jsx-runtime-wf1tz92g.js";
// .english-src/siteGuideEngine.ts
var i = /* @__PURE__ */ e(t(), 1), a = n();
function o(e) {
	return e.toLowerCase().normalize("NFKC").replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[\u064B-\u065F\u0670]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}
var s = /^(بیشتر|ادامه|جزئیات|توضیح بیشتر|more|details|tell me more|continue)$/;
function c(e, t, n, r) {
	let i = o(e), a = n === "fa" ? "در منابع همین سایت پاسخ مطمئنی پیدا نکردم. نام درس، ابزار یا صفحه را دقیق‌تر بگو." : "I could not find a supported answer in this site’s sources. Try the lesson, tool or page name.";
	if (!i) return {
		kind: "abstain",
		text: a
	};
	if (/(?:سیگنال|خرید کنم|فروش کنم|قیمت الان|نقطه ورود|سود تضمینی|buy now|sell now|trade now|live signal|entry signal|price now|current price|guaranteed profit)/i.test(i)) return {
		kind: "abstain",
		text: n === "fa" ? "این راهنما فقط برای آموزش است و سیگنال، قیمت زنده یا پیشنهاد معامله ارائه نمی‌کند." : "This guide is educational only. It does not provide signals, live prices or trade recommendations."
	};
	let c = t.filter((e) => {
		var t = e.href;
		return t.startsWith("#") || t.startsWith("/") && !t.startsWith("//") || /^https:\/\//i.test(t);
	});
	if (s.test(i)) {
		let e = c.find((e) => e.id === r);
		return e ? {
			kind: "answer",
			source: e,
			text: e.detail[n]
		} : {
			kind: "abstain",
			text: a
		};
	}
	let l = c.map((e) => ({
		d: e,
		n: e.tags.map(o).filter(Boolean).reduce((e, t) => e + ((" " + i + " ").includes(" " + t + " ") ? t.split(" ").length * 2 : 0), 0)
	})).filter((e) => e.n > 0).sort((e, t) => t.n - e.n);
	if (!l.length || l[1]?.n === l[0].n) return {
		kind: "abstain",
		text: a
	};
	let u = l[0].d;
	return {
		kind: "answer",
		source: u,
		text: u.detail[n]
	};
}
// .english-src/SiteGuide.tsx
var l = r();
function u({ docs: e, language: t = "fa", brand: n, initialOpen: r = !1, onNavigate: a }) {
	let [o, s] = i.useState(r), [u, d] = i.useState(""), [f, p] = i.useState([]), [m, h] = i.useState(), g = i.useRef(null), _ = i.useRef(null), v = i.useRef(null), y = t === "fa", b = (e, t) => y ? e : t;
	function x() {
		s(!1), g.current?.focus();
	}
	i.useEffect(() => {
		o && _.current?.focus();
	}, [o]), i.useEffect(() => {
		o && f.length && v.current?.scrollIntoView({ block: "nearest" });
	}, [f, o]), i.useEffect(() => {
		p([]), h(void 0), d("");
	}, [t, n]);
	function S(n) {
		if (!n.trim()) return;
		let r = c(n, e, t, m);
		r.source ? h(r.source.id) : h(void 0), p((e) => [...e, {
			question: n,
			reply: r
		}]), d("");
	}
	return /* @__PURE__ */ l.jsxs("div", {
		dir: y ? "rtl" : "ltr",
		lang: t,
		"data-site-guide": "local-source-v1",
		className: "af-site-guide fixed bottom-4 end-4 z-50 max-w-[calc(100vw-2rem)]",
		children: [/* @__PURE__ */ l.jsxs("button", {
			ref: g,
			type: "button",
			"aria-expanded": o,
			"aria-controls": o ? "site-guide-panel" : void 0,
			onClick: () => o ? x() : s(!0),
			className: "rounded-full guide-action px-5 py-3 text-white shadow-xl font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700",
			children: [/* @__PURE__ */ l.jsx("span", {
				className: "af-guide-icon",
				"aria-hidden": "true",
				children: o ? "×" : "✦"
			}), /* @__PURE__ */ l.jsx("span", {
				className: "af-guide-label",
				children: o ? b("بستن گفتگو", "Close chat") : b("راهنمای سایت", "Site guide")
			})]
		}), o && /* @__PURE__ */ l.jsxs("section", {
			id: "site-guide-panel",
			role: "dialog",
			"aria-modal": "false",
			"aria-labelledby": "site-guide-heading",
			onKeyDown: (e) => {
				e.key === "Escape" && (e.preventDefault(), x());
			},
			className: "af-guide-panel absolute bottom-16 end-0 flex w-[min(26rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border shadow-2xl",
			children: [
				/* @__PURE__ */ l.jsxs("header", {
					className: "flex items-start justify-between gap-3 border-b guide-border guide-surface p-4",
					children: [/* @__PURE__ */ l.jsxs("div", { children: [
						/* @__PURE__ */ l.jsx("p", {
							className: "text-xs font-medium guide-accent",
							children: n
						}),
						/* @__PURE__ */ l.jsx("h2", {
							id: "site-guide-heading",
							className: "text-lg font-bold",
							children: b("گفتگو با راهنمای سایت", "Chat with the site guide")
						}),
						/* @__PURE__ */ l.jsx("p", {
							className: "mt-1 text-xs guide-muted",
							children: b("راهنمای منابع آموزشی، نه مدل زبانی یا سیگنال", "Educational source guide, not an LLM or signals")
						})
					] }), /* @__PURE__ */ l.jsx("button", {
						type: "button",
						onClick: x,
						"aria-label": b("بستن گفتگو", "Close chat"),
						className: "rounded-lg p-2 text-xl focus-visible:outline-2",
						children: "×"
					})]
				}),
				/* @__PURE__ */ l.jsxs("div", {
					role: "log",
					"aria-live": "polite",
					"aria-label": b("تاریخچه گفتگو", "Conversation history"),
					className: "flex-1 space-y-3 overflow-y-auto p-4",
					children: [
						/* @__PURE__ */ l.jsx("p", {
							className: "rounded-2xl guide-surface p-3 text-sm",
							children: b("سلام! درباره صفحات یا منابع همین سایت بپرس. پاسخ‌ من فقط بر اساس منابع ثبت‌شده است.", "Hello! Ask about pages or sources on this site. Answers are limited to registered sources.")
						}),
						!f.length && /* @__PURE__ */ l.jsx("div", {
							className: "flex flex-wrap gap-2",
							children: e.slice(0, 3).map((e) => /* @__PURE__ */ l.jsx("button", {
								type: "button",
								className: "rounded-full border guide-border px-3 py-1 text-sm guide-accent focus-visible:outline-2",
								onClick: () => S(e.tags[0] ?? e.title[t]),
								children: e.title[t]
							}, e.id))
						}),
						f.map((e, n) => /* @__PURE__ */ l.jsxs("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ l.jsx("p", {
								className: "ms-7 rounded-2xl guide-action p-3 text-sm text-white break-words",
								children: e.question
							}), /* @__PURE__ */ l.jsxs("div", {
								className: "me-7 rounded-2xl guide-surface p-3 text-sm break-words",
								children: [/* @__PURE__ */ l.jsx("p", { children: e.reply.text }), e.reply.source && /* @__PURE__ */ l.jsxs("a", {
									href: e.reply.source.href,
									onClick: (t) => {
										a && e.reply.source && (t.preventDefault(), a(e.reply.source), s(!1));
									},
									className: "mt-2 block font-semibold guide-accent underline underline-offset-2 focus-visible:outline-2",
									children: [b("منبع / بازکردن فصل: ", "Source / open chapter: "), e.reply.source.title[t]]
								})]
							})]
						}, n)),
						/* @__PURE__ */ l.jsx("div", { ref: v })
					]
				}),
				/* @__PURE__ */ l.jsxs("form", {
					onSubmit: (e) => {
						e.preventDefault(), S(u);
					},
					className: "border-t guide-border p-3",
					children: [
						/* @__PURE__ */ l.jsx("label", {
							htmlFor: "guide-query",
							className: "sr-only",
							children: b("سؤال شما", "Your question")
						}),
						/* @__PURE__ */ l.jsxs("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ l.jsx("input", {
								ref: _,
								id: "guide-query",
								value: u,
								onChange: (e) => d(e.target.value),
								maxLength: 240,
								placeholder: b("نام موضوع یا صفحه…", "Topic or page name…"),
								className: "min-w-0 flex-1 rounded-xl border guide-border guide-surface px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-teal-700"
							}), /* @__PURE__ */ l.jsx("button", {
								type: "submit",
								disabled: !u.trim(),
								className: "rounded-xl guide-action px-3 py-2 font-semibold text-white disabled:opacity-50 focus-visible:outline-2",
								children: b("ارسال", "Send")
							})]
						}),
						/* @__PURE__ */ l.jsxs("div", {
							className: "mt-2 flex items-center justify-between gap-2 text-xs",
							children: [/* @__PURE__ */ l.jsxs("button", {
								type: "button",
								disabled: !0,
								className: "cursor-not-allowed guide-muted",
								"aria-describedby": "mic-note",
								children: ["🎙 ", b("صوت غیرفعال", "Voice unavailable")]
							}), /* @__PURE__ */ l.jsx("button", {
								type: "button",
								className: "guide-accent underline",
								onClick: () => {
									p([]), h(void 0), d(""), _.current?.focus();
								},
								children: b("پاک‌کردن گفتگو", "Clear chat")
							})]
						}),
						/* @__PURE__ */ l.jsx("p", {
							id: "mic-note",
							className: "mt-1 text-[11px] guide-muted",
							children: b("تا بررسی مجوز و آزمون تشخیص گفتار؛ هیچ صدایی ضبط نمی‌شود.", "Pending speech recognition rights and testing; no audio recorded.")
						})
					]
				})
			]
		})]
	});
}
// .english-src/mountGuide.tsx
var d = {
	1: [
		"auction",
		"حراج",
		"ماهیت قیمت"
	],
	2: [
		"candlestick",
		"کندل",
		"price action",
		"پرایس اکشن"
	],
	3: ["market structure", "ساختار بازار"],
	4: [
		"liquidity",
		"نقدینگی",
		"bsl",
		"ssl"
	],
	5: [
		"displacement",
		"order block",
		"اوردر بلاک"
	],
	6: [
		"vwap",
		"avwap",
		"میانگین وزنی"
	],
	7: [
		"volume profile",
		"پروفایل حجم",
		"poc",
		"value area"
	],
	8: [
		"order flow",
		"دلتا",
		"footprint",
		"جریان سفارش"
	],
	9: [
		"opening range",
		"orb",
		"محدوده بازگشایی"
	],
	10: [
		"research methods",
		"روش پژوهش",
		"فرضیه"
	],
	11: [
		"risk",
		"ریسک",
		"امید ریاضی",
		"walk forward"
	],
	12: [
		"journal",
		"ژورنال",
		"مرور جامع"
	]
}, f = {
	"3-3": [
		"bos",
		"choch",
		"mss",
		"شکست ساختاری"
	],
	"4-2": ["sweep", "سویپ"],
	"5-2": ["fvg", "شکاف ارزش منصفانه"],
	"8-2": ["delta", "cvd"],
	"12-2": [
		"mazaneh",
		"مظنه",
		"xauusd"
	]
};
function p(e, t) {
	return e.length !== 12 || e.some((e) => e.sub.length !== 3 || !Number.isInteger(e.id)) ? [] : e.flatMap((e) => {
		let t = {
			fa: e.title,
			en: e.title
		}, n = {
			fa: e.summary,
			en: e.summary
		};
		return [{
			id: "ch-" + e.id,
			title: t,
			detail: n,
			tags: [
				e.title,
				e.en,
				...d[e.id] ?? []
			],
			href: "#learning"
		}, ...e.sub.map((t, n) => ({
			id: "ls-" + e.id + "-" + (n + 1),
			title: {
				fa: t.title,
				en: t.title
			},
			detail: {
				fa: t.concept,
				en: t.concept
			},
			tags: [t.title, ...f[e.id + "-" + (n + 1)] ?? []],
			href: "#learning"
		}))];
	});
}
function m(e) {
	let t = document.documentElement.lang === "en" ? "en" : "fa", n = p(window.CURRICULUM ?? [], t);
	a.createRoot(e).render(/* @__PURE__ */ l.jsx(u, {
		docs: n,
		language: t,
		brand: "Ashegh Flow Academy",
		initialOpen: !0,
		onNavigate: function(e) {
			let t = /^(?:ch|ls)-(\d+)(?:-\d+)?$/.exec(e.id);
			t && document.querySelector("#course-library [data-open-ch=\"" + Number(t[1]) + "\"]")?.click();
		}
	}));
}
export { m as mountGuide };
