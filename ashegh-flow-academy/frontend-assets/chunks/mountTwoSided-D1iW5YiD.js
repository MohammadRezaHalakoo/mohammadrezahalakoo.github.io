import { a as e, i as t, n, t as r } from "./jsx-runtime-lYcfFNjY.js";
import { t as i } from "./ui-87QR9A-B.js";
// src/TwoSidedLab.tsx
var a = n(), o = /* @__PURE__ */ e(t(), 1), s = r();
function c(e, t, n = 1, r = 0) {
	if (![
		e,
		t,
		n,
		r
	].every(Number.isFinite) || e <= 0 || t < 0 || n <= 0 || r < 0 || e > 1e8 || t > 1e8 || n > 1e4 || r > 1e8) return null;
	let i = (t - e) * n, a = (e - t) * n;
	return {
		longGross: i,
		shortGross: a,
		longNet: i - r,
		shortNet: a - r
	};
}
var l = 1e7, u = (e) => new Intl.NumberFormat("fa-IR").format(e), d = (e) => u(e) + " تومان", f = "af-academy-public-two-sided-note-v1";
function p() {
	try {
		return localStorage.getItem(f) || "";
	} catch {
		return "";
	}
}
function m() {
	let [e, t] = o.useState(11e6), [n, r] = o.useState("0"), [a, m] = o.useState(p), [h, g] = o.useState(""), [_, v] = o.useState(""), y = n === "" ? 0 : Number(n), b = y > 1e6 ? null : c(l, e, 1, y), x = (e) => e > 0 ? "سود " + d(e) : e < 0 ? "زیان " + d(Math.abs(e)) : "بدون سود یا زیان";
	return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
		/* @__PURE__ */ s.jsxs("div", {
			className: "welcome",
			children: [/* @__PURE__ */ s.jsxs("div", { children: [
				/* @__PURE__ */ s.jsx("p", {
					className: "eyebrow",
					children: "FEYNMAN · LONG / SHORT"
				}),
				/* @__PURE__ */ s.jsx("h1", {
					id: "two-sided-title",
					children: "بازار دوطرفه را با یک گرم طلا یاد بگیر"
				}),
				/* @__PURE__ */ s.jsx("p", { children: "در خرید و فروش هدف یکسان است: گران‌تر بفروش، ارزان‌تر بخر؛ فقط ترتیب فرق دارد." })
			] }), /* @__PURE__ */ s.jsx("span", {
				className: "edition",
				children: "مثال فرضی | نه قیمت بازار"
			})]
		}),
		/* @__PURE__ */ s.jsxs("div", {
			className: "twosided-scenario card",
			children: [
				/* @__PURE__ */ s.jsxs("div", { children: [
					/* @__PURE__ */ s.jsx("p", {
						className: "eyebrow",
						children: "مثال قابل تغییر"
					}),
					/* @__PURE__ */ s.jsx("h2", { children: "قیمت ورود ۱۰ میلیون تومان" }),
					/* @__PURE__ */ s.jsx("p", { children: "یک گرم طلای فرضی. قیمت بعدی را تغییر بده و هم‌زمان نتیجه خرید و فروش را ببین." })
				] }),
				/* @__PURE__ */ s.jsxs("div", {
					className: "scenario-field",
					children: [
						/* @__PURE__ */ s.jsx("label", {
							htmlFor: "twosided-exit",
							children: "قیمت بعدی"
						}),
						/* @__PURE__ */ s.jsx("strong", {
							id: "twosided-price",
							dir: "rtl",
							children: d(e)
						}),
						/* @__PURE__ */ s.jsx("input", {
							id: "twosided-exit",
							type: "range",
							min: 5e6,
							max: 15e6,
							step: 5e5,
							value: e,
							"aria-describedby": "twosided-range-info",
							"aria-valuetext": d(e),
							onChange: (e) => t(e.currentTarget.valueAsNumber)
						}),
						/* @__PURE__ */ s.jsx("span", {
							id: "twosided-range-info",
							children: "۵ تا ۱۵ میلیون تومان، فرضی"
						})
					]
				}),
				/* @__PURE__ */ s.jsx("div", {
					className: "preset-buttons",
					children: [
						9e6,
						1e7,
						11e6
					].map((e) => /* @__PURE__ */ s.jsxs(i, {
						type: "button",
						"data-exit-price": e,
						onClick: () => t(e),
						children: [u(e / 1e6), " میلیون"]
					}, e))
				}),
				/* @__PURE__ */ s.jsxs("div", {
					className: "cost-field",
					children: [
						/* @__PURE__ */ s.jsx("label", {
							htmlFor: "twosided-cost",
							children: "هزینه فرضی کامل معامله (تومان)"
						}),
						/* @__PURE__ */ s.jsx("input", {
							type: "number",
							id: "twosided-cost",
							min: 0,
							max: 1e6,
							step: 1e3,
							value: n,
							inputMode: "numeric",
							onChange: (e) => r(e.currentTarget.value)
						}),
						/* @__PURE__ */ s.jsx("p", { children: "مثال بدون اهرم، بهره، تأمین مالی و لغزش؛ فقط قیمت و هزینه اختیاری." })
					]
				})
			]
		}),
		/* @__PURE__ */ s.jsx("div", {
			className: "two-lanes",
			"aria-live": "polite",
			children: ["long", "short"].map((t) => {
				let n = t === "long", r = b ? n ? b.longNet : b.shortNet : null, i = b ? e === l ? "قیمت تغییری نکرده؛ هزینه می‌تواند نتیجه را منفی کند." : n ? e > l ? "طلای خودت را گران‌تر می‌فروشی؛ اختلاف ناخالص به نفع توست." : "طلای خودت را ارزان‌تر می‌فروشی؛ اختلاف ناخالص علیه توست." : e > l ? "طلا گران شده اما تو باید آن را بازخرید کنی؛ پرداخت بیشتر باعث زیان می‌شود." : "طلا را ارزان‌تر بازخرید می‌کنی؛ اختلاف ناخالص به نفع توست." : "";
				return /* @__PURE__ */ s.jsxs("article", {
					className: "position-lane card",
					children: [
						/* @__PURE__ */ s.jsxs("div", {
							className: "lane-heading",
							children: [
								/* @__PURE__ */ s.jsx("span", {
									className: "lane-badge " + t,
									children: t.toUpperCase()
								}),
								/* @__PURE__ */ s.jsx("h2", { children: n ? "اول خرید، بعد فروش" : "اول فروش، بعد خرید" }),
								/* @__PURE__ */ s.jsx("p", { children: n ? "مالک یک گرم طلای فرضی هستی." : "در مثال قرضی، باید یک گرم طلا پس بدهی." })
							]
						}),
						/* @__PURE__ */ s.jsxs("ol", {
							className: "position-timeline",
							children: [/* @__PURE__ */ s.jsxs("li", { children: [/* @__PURE__ */ s.jsx("span", { children: "۱" }), /* @__PURE__ */ s.jsxs("div", { children: [/* @__PURE__ */ s.jsx("strong", { children: n ? "خرید اولیه" : "فروش اولیه" }), /* @__PURE__ */ s.jsxs("small", { children: [
								"۱۰٬۰۰۰٬۰۰۰ تومان ",
								n ? "پرداخت" : "دریافت",
								" می‌کنی"
							] })] })] }), /* @__PURE__ */ s.jsxs("li", { children: [/* @__PURE__ */ s.jsx("span", { children: "۲" }), /* @__PURE__ */ s.jsxs("div", { children: [/* @__PURE__ */ s.jsx("strong", { children: n ? "فروش برای بستن خرید" : "بازخرید برای بستن فروش" }), /* @__PURE__ */ s.jsxs("small", {
								id: t + "-close",
								children: [
									d(e),
									" ",
									n ? "دریافت" : "پرداخت",
									" می‌کنی"
								]
							})] })] })]
						}),
						/* @__PURE__ */ s.jsxs("div", {
							className: "lane-result",
							id: t + "-result",
							"data-outcome": r === null ? "" : r > 0 ? "profit" : r < 0 ? "loss" : "flat",
							children: [
								/* @__PURE__ */ s.jsx("span", { children: "نتیجه پس از هزینه" }),
								/* @__PURE__ */ s.jsx("strong", {
									id: t + "-amount",
									children: r === null ? "هزینه نامعتبر" : x(r)
								}),
								/* @__PURE__ */ s.jsx("small", {
									id: t + "-equation",
									dir: "ltr",
									children: r === null ? "" : (n ? e + " − 10000000" : l + " − " + e) + " − " + y + " = " + r
								})
							]
						}),
						/* @__PURE__ */ s.jsx("p", {
							id: t + "-why",
							className: "lane-why",
							children: i
						})
					]
				}, t);
			})
		}),
		/* @__PURE__ */ s.jsxs("div", {
			className: "card twosided-explain",
			children: [
				/* @__PURE__ */ s.jsx("h2", { children: "چرا حد ضرر در دو جهت متفاوت است؟" }),
				/* @__PURE__ */ s.jsxs("div", {
					className: "stop-visual",
					role: "img",
					"aria-label": "طرح آموزشی: اگر ورود ۱۰ باشد، قیمت ۹ سمت زیان خرید و قیمت ۱۱ سمت زیان فروش است.",
					children: [
						/* @__PURE__ */ s.jsxs("div", {
							className: "stop-row",
							children: [
								/* @__PURE__ */ s.jsx("span", { children: "۹ میلیون" }),
								/* @__PURE__ */ s.jsx("b", { children: "سمت زیان Long" }),
								/* @__PURE__ */ s.jsx("i", { children: "سمت سود Short" })
							]
						}),
						/* @__PURE__ */ s.jsxs("div", {
							className: "stop-row stop-entry",
							children: [
								/* @__PURE__ */ s.jsx("span", { children: "۱۰ میلیون" }),
								/* @__PURE__ */ s.jsx("b", { children: "ورود فرضی مشترک" }),
								/* @__PURE__ */ s.jsx("i", { children: "بدون تغییر قیمت" })
							]
						}),
						/* @__PURE__ */ s.jsxs("div", {
							className: "stop-row",
							children: [
								/* @__PURE__ */ s.jsx("span", { children: "۱۱ میلیون" }),
								/* @__PURE__ */ s.jsx("b", { children: "سمت سود Long" }),
								/* @__PURE__ */ s.jsx("i", { children: "سمت زیان Short" })
							]
						})
					]
				}),
				/* @__PURE__ */ s.jsx("p", { children: "بنابراین در حالت معمول، Stop Loss برای خرید پایین‌تر از قیمت ورود و برای فروش بالاتر از قیمت ورود قرار می‌گیرد. اعداد بالا فقط مثال‌اند و پیشنهاد سطح حد ضرر نیستند؛ اجرای دستور هم همیشه در قیمت درخواستی تضمین نمی‌شود." }),
				/* @__PURE__ */ s.jsxs("p", { children: [/* @__PURE__ */ s.jsx("strong", { children: "فرق فروش دارایی و Short:" }), " اگر طلای متعلق به خودت را فروخته‌ای، بعد از فروش دیگر مالک آن نیستی و رشد بعدی فقط فرصت از دست‌رفته است، نه زیان یک بدهی باز. در Short باید پوزیشن را با خرید ببندی؛ در قرارداد مشتقه الزاماً طلای فیزیکی قرض نمی‌گیری و تسویه طبق قرارداد انجام می‌شود."] })
			]
		}),
		/* @__PURE__ */ s.jsxs("form", {
			id: "twosided-quiz",
			className: "card quiz",
			onSubmit: function(e) {
				e.preventDefault();
				let t = new FormData(e.currentTarget), n = Number(t.get("q1") === "b") + Number(t.get("q2") === "a");
				v(u(n) + " از ۲ پاسخ درست. " + (n === 2 ? "آفرین؛ حالا با زبان خودت توضیح بده." : "مرور کن: Short با بازخرید بسته می‌شود؛ Long با فروش."));
			},
			children: [
				/* @__PURE__ */ s.jsx("h2", { children: "آزمون کوتاه فاینمن" }),
				/* @__PURE__ */ s.jsxs("fieldset", { children: [
					/* @__PURE__ */ s.jsx("legend", { children: "اگر ورود Short ۱۰ میلیون و قیمت بعدی ۱۱ میلیون باشد، برای بستن پوزیشن چه می‌کنی؟" }),
					/* @__PURE__ */ s.jsxs("label", { children: [/* @__PURE__ */ s.jsx("input", {
						type: "radio",
						name: "q1",
						value: "a",
						required: !0
					}), " فروش دوباره"] }),
					/* @__PURE__ */ s.jsxs("label", { children: [/* @__PURE__ */ s.jsx("input", {
						type: "radio",
						name: "q1",
						value: "b"
					}), " بازخرید با قیمت ۱۱ میلیون؛ قبل از هزینه یک میلیون زیان"] }),
					/* @__PURE__ */ s.jsxs("label", { children: [/* @__PURE__ */ s.jsx("input", {
						type: "radio",
						name: "q1",
						value: "c"
					}), " دریافت یک میلیون سود"] })
				] }),
				/* @__PURE__ */ s.jsxs("fieldset", { children: [
					/* @__PURE__ */ s.jsx("legend", { children: "اگر Long ۱۰ میلیون بخری و در ۹ میلیون بفروشی چه می‌شود؟" }),
					/* @__PURE__ */ s.jsxs("label", { children: [/* @__PURE__ */ s.jsx("input", {
						type: "radio",
						name: "q2",
						value: "a",
						required: !0
					}), " قبل از هزینه یک میلیون ضرر"] }),
					/* @__PURE__ */ s.jsxs("label", { children: [/* @__PURE__ */ s.jsx("input", {
						type: "radio",
						name: "q2",
						value: "b"
					}), " یک میلیون سود"] }),
					/* @__PURE__ */ s.jsxs("label", { children: [/* @__PURE__ */ s.jsx("input", {
						type: "radio",
						name: "q2",
						value: "c"
					}), " نتیجه صفر"] })
				] }),
				/* @__PURE__ */ s.jsx(i, {
					type: "submit",
					className: "primary",
					children: "ارزیابی پاسخ‌ها"
				}),
				/* @__PURE__ */ s.jsx("p", {
					id: "twosided-feedback",
					role: "status",
					children: _
				}),
				/* @__PURE__ */ s.jsx("label", {
					htmlFor: "twosided-note",
					children: "با زبان خودت تفاوت فروش دارایی و پوزیشن Short را توضیح بده."
				}),
				/* @__PURE__ */ s.jsx("textarea", {
					id: "twosided-note",
					maxLength: 1800,
					rows: 3,
					placeholder: "وقتی شورت می‌کنم…",
					value: a,
					onChange: (e) => m(e.currentTarget.value)
				}),
				/* @__PURE__ */ s.jsx(i, {
					type: "button",
					id: "twosided-save",
					onClick: function() {
						let e = a.trim();
						if (e.length < 12) g("با یک جمله کامل توضیح بده.");
						else try {
							localStorage.setItem(f, e), g("بازگویی روی این دستگاه ذخیره شد.");
						} catch {
							g("ذخیره محلی در دسترس نیست.");
						}
					},
					children: "ثبت بازگویی روی همین دستگاه"
				}),
				/* @__PURE__ */ s.jsx("p", {
					id: "twosided-note-status",
					role: "status",
					className: "notice",
					children: h
				}),
				/* @__PURE__ */ s.jsx("p", {
					className: "notice",
					children: "یادداشت این تمرین فقط در همین مرورگر ذخیره می‌شود؛ نسخه عمومی همگام‌سازی حساب ندارد. هیچ توصیه مالی، سیگنال، سفارش یا پیش‌بینی واقعی وجود ندارد."
				})
			]
		})
	] });
}
// src/mountTwoSided.tsx
var h = (e) => a.createRoot(e).render(/* @__PURE__ */ s.jsx(m, {}));
export { h as mount };
