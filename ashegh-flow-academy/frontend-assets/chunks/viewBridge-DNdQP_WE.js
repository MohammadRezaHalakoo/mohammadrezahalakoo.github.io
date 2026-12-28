import { a as e, i as t, n, r, t as i } from "./jsx-runtime-lYcfFNjY.js";
// src/VisualViews.tsx
var a = r(), o = n(), s = /* @__PURE__ */ e(t(), 1), c = i();
function l({ chapter: e, points: t, palette: [n, r, i] }) {
	let a = Math.min(...t) - 1, o = Math.max(...t) + 1, s = (e) => 120 - 88 * (e - a) / Math.max(1, o - a), l = (e) => 23 + e * 22;
	return /* @__PURE__ */ c.jsxs("svg", {
		viewBox: "0 0 300 150",
		xmlns: "http://www.w3.org/2000/svg",
		"aria-hidden": "true",
		focusable: "false",
		children: [
			/* @__PURE__ */ c.jsx("rect", {
				width: "300",
				height: "150",
				rx: "8",
				fill: n
			}),
			/* @__PURE__ */ c.jsx("g", {
				stroke: r,
				opacity: ".12",
				children: /* @__PURE__ */ c.jsx("path", { d: "M0 25H300M0 50H300M0 75H300M0 100H300M0 125H300M25 0V150M50 0V150M75 0V150M100 0V150M125 0V150M150 0V150M175 0V150M200 0V150M225 0V150M250 0V150M275 0V150" })
			}),
			t.map((e, n) => {
				let a = n ? t[n - 1] : e - 1, o = e >= a ? r : i;
				return /* @__PURE__ */ c.jsxs("g", { children: [/* @__PURE__ */ c.jsx("path", {
					d: "M" + l(n) + " " + Math.min(s(a), s(e) - 6) + "V" + Math.max(s(a), s(e) + 6),
					stroke: o,
					strokeWidth: "1.5"
				}), /* @__PURE__ */ c.jsx("rect", {
					x: l(n) - 4,
					y: Math.min(s(e), s(a)),
					width: "8",
					height: Math.max(2, Math.abs(s(e) - s(a))),
					rx: "1",
					fill: o
				})] }, n);
			}),
			e.diagram === "profile" ? [
				32,
				45,
				72,
				100,
				66,
				47,
				18
			].map((e, t) => /* @__PURE__ */ c.jsx("rect", {
				x: 280 - e,
				y: 23 + 15 * t,
				width: e,
				height: "10",
				rx: "1",
				fill: i,
				opacity: ".55"
			}, t)) : e.diagram === "vwap" || e.diagram === "auction" ? /* @__PURE__ */ c.jsx("path", {
				d: "M23 104 Q100 97 155 79T267 54",
				fill: "none",
				stroke: i,
				strokeWidth: "2.5"
			}) : e.diagram === "fvg" || e.diagram === "orb" ? /* @__PURE__ */ c.jsx("rect", {
				x: "68",
				y: "46",
				width: e.diagram === "orb" ? 75 : 190,
				height: "33",
				fill: r,
				fillOpacity: ".12",
				stroke: r,
				strokeDasharray: "4 4"
			}) : /* @__PURE__ */ c.jsx("path", {
				d: "M20 69H280M20 105H280",
				stroke: i,
				strokeDasharray: "6 6",
				opacity: ".8"
			}),
			/* @__PURE__ */ c.jsxs("text", {
				x: "15",
				y: "142",
				fill: r,
				fontFamily: "Arial",
				fontSize: "9",
				letterSpacing: "2",
				children: [
					"EDU / ",
					String(e.id).padStart(2, "0"),
					" · SCHEMATIC"
				]
			})
		]
	});
}
var u = (e) => e.toLocaleString("fa-IR");
function d({ groups: e }) {
	return /* @__PURE__ */ c.jsx(c.Fragment, { children: e.map(({ title: e, tiles: t }, n) => /* @__PURE__ */ c.jsxs("section", {
		className: "course-module",
		children: [/* @__PURE__ */ c.jsxs("div", {
			className: "module-caption",
			children: [
				/* @__PURE__ */ c.jsx("span", {
					className: "module-index",
					children: u(n + 1)
				}),
				/* @__PURE__ */ c.jsx("h3", { children: e }),
				/* @__PURE__ */ c.jsxs("span", { children: [u(t.length), " فصل"] })
			]
		}), /* @__PURE__ */ c.jsx("div", {
			className: "chapter-grid",
			children: t.map((e) => /* @__PURE__ */ c.jsxs("button", {
				className: "course-tile",
				"data-open-ch": e.chapter.id,
				children: [/* @__PURE__ */ c.jsx("div", {
					className: "course-art",
					children: /* @__PURE__ */ c.jsx(l, { ...e })
				}), /* @__PURE__ */ c.jsxs("div", {
					className: "course-info",
					children: [
						/* @__PURE__ */ c.jsxs("span", {
							className: "course-meta",
							children: [
								"فصل ",
								u(e.chapter.id),
								" ",
								/* @__PURE__ */ c.jsx("i", { children: "·" }),
								" ",
								e.master ? "تسلط ثبت شد" : e.unlocked ? "قابل مطالعه" : "نمای کلی"
							]
						}),
						/* @__PURE__ */ c.jsx("strong", { children: e.chapter.title }),
						/* @__PURE__ */ c.jsx("span", {
							className: "english-title",
							dir: "ltr",
							children: e.chapter.en
						}),
						/* @__PURE__ */ c.jsxs("div", {
							className: "course-foot",
							children: [/* @__PURE__ */ c.jsxs("span", { children: [u(e.done), " از ۳ درس"] }), /* @__PURE__ */ c.jsx("span", {
								className: "meter",
								children: /* @__PURE__ */ c.jsx("i", { style: { width: 100 * e.done / 3 + "%" } })
							})]
						})
					]
				})]
			}, e.chapter.id))
		})]
	}, e)) });
}
function f({ items: e }) {
	return /* @__PURE__ */ c.jsx("div", {
		className: "gallery-grid",
		children: e.map((e) => /* @__PURE__ */ c.jsxs("article", {
			className: "gallery-card",
			children: [/* @__PURE__ */ c.jsx("div", {
				className: "course-art",
				children: /* @__PURE__ */ c.jsx(l, { ...e })
			}), /* @__PURE__ */ c.jsxs("div", {
				className: "course-info",
				children: [
					/* @__PURE__ */ c.jsxs("span", {
						className: "course-meta",
						children: [
							"فصل ",
							u(e.chapter.id),
							" · نمونه شماتیک"
						]
					}),
					/* @__PURE__ */ c.jsx("h2", { children: e.chapter.title }),
					/* @__PURE__ */ c.jsx("p", { children: e.chapter.summary }),
					/* @__PURE__ */ c.jsx("button", {
						"data-open-ch": e.chapter.id,
						children: "مشاهده درس و نمودار مرحله‌ای"
					})
				]
			})]
		}, e.chapter.id))
	});
}
function p(e) {
	let { cards: t, mode: n, scope: r, selected: i, query: a, done: o, total: l, pct: d } = e, f = t[i], [p, m] = s.useState(!1), [h, g] = s.useState(a);
	return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsxs("div", {
		className: "study-deck-toolbar",
		children: [/* @__PURE__ */ c.jsx("div", {
			className: "study-mode-buttons",
			"aria-label": "روش مطالعه",
			children: [
				[
					"review",
					"مرور کارتی",
					"▣"
				],
				[
					"browse",
					"مطالعه پیوسته",
					"☷"
				],
				[
					"explain",
					"توضیح فاینمن",
					"✎"
				]
			].map(([e, t, r]) => /* @__PURE__ */ c.jsxs("button", {
				"data-study-deck": e,
				"aria-pressed": n === e,
				children: [/* @__PURE__ */ c.jsx("span", {
					className: "study-mode-icon",
					"aria-hidden": "true",
					children: r
				}), t]
			}, e))
		}), /* @__PURE__ */ c.jsxs("div", {
			className: "deck-progress-row",
			children: [/* @__PURE__ */ c.jsxs("div", { children: [/* @__PURE__ */ c.jsx("span", {
				className: "study-caption",
				children: "پیشرفت همین نشست · کارت‌های دیده‌شده"
			}), /* @__PURE__ */ c.jsxs("strong", { children: [
				u(o),
				" از ",
				u(l),
				" کارت خودارزیابی شده"
			] })] }), /* @__PURE__ */ c.jsxs("div", {
				className: "deck-session-progress",
				children: [/* @__PURE__ */ c.jsx("progress", {
					value: d,
					max: 100,
					"aria-label": "پیشرفت نشست مرور"
				}), /* @__PURE__ */ c.jsxs("span", { children: [u(d), "٪"] })]
			})]
		})]
	}), /* @__PURE__ */ c.jsxs("div", {
		className: "deck-layout study-deck-layout",
		children: [/* @__PURE__ */ c.jsx("div", {
			className: "study-deck-body",
			children: f ? n === "browse" ? /* @__PURE__ */ c.jsx("section", {
				className: "deck-browse",
				children: t.map((e, t) => /* @__PURE__ */ c.jsxs("article", {
					className: "reader-article",
					children: [/* @__PURE__ */ c.jsx("header", {
						className: "reader-heading",
						children: /* @__PURE__ */ c.jsxs("div", { children: [/* @__PURE__ */ c.jsxs("span", {
							className: "reader-kicker",
							children: [
								"کارت ",
								u(t + 1),
								" · فصل ",
								u(e.c.id)
							]
						}), /* @__PURE__ */ c.jsx("h3", { children: e.s.title })] })
					}), /* @__PURE__ */ c.jsxs("div", {
						className: "reader-copy",
						children: [
							/* @__PURE__ */ c.jsx("h4", { children: "پرسش" }),
							/* @__PURE__ */ c.jsx("p", { children: e.s.cardQ }),
							/* @__PURE__ */ c.jsx("h4", { children: "پاسخ" }),
							/* @__PURE__ */ c.jsx("p", { children: e.s.cardA }),
							/* @__PURE__ */ c.jsx("button", {
								"data-start-card": t,
								children: "مرور این کارت"
							})
						]
					})]
				}, e.key))
			}) : /* @__PURE__ */ c.jsxs("section", {
				className: "study-deck-main",
				children: [
					/* @__PURE__ */ c.jsxs("div", {
						className: "deck-card study-card",
						children: [
							/* @__PURE__ */ c.jsxs("div", {
								className: "deck-top",
								children: [/* @__PURE__ */ c.jsxs("span", { children: [
									"فصل ",
									u(f.c.id),
									" · ",
									f.c.title
								] }), /* @__PURE__ */ c.jsx("span", {
									className: "deck-position",
									children: /* @__PURE__ */ c.jsxs("span", {
										dir: "ltr",
										children: [
											u(i + 1),
											" / ",
											u(t.length)
										]
									})
								})]
							}),
							/* @__PURE__ */ c.jsxs("div", {
								className: "deck-question",
								children: [
									/* @__PURE__ */ c.jsx("span", {
										className: "question-chip",
										children: n === "explain" ? "تمرین فاینمن" : "یادآوری فعال"
									}),
									/* @__PURE__ */ c.jsx("h2", { children: f.s.cardQ }),
									n === "explain" ? /* @__PURE__ */ c.jsxs("div", {
										className: "self-explain",
										children: [
											/* @__PURE__ */ c.jsx("label", {
												htmlFor: "deckExplain",
												children: "با زبان خودت توضیح بده؛ مثال خودت را بنویس."
											}),
											/* @__PURE__ */ c.jsx("textarea", {
												id: "deckExplain",
												rows: 4,
												placeholder: "توضیح من…",
												defaultValue: e.draft,
												onChange: (t) => e.onDraft(t.currentTarget.value)
											}),
											/* @__PURE__ */ c.jsx("p", {
												className: "study-caption",
												children: "یادداشت موقت نشست است؛ هیچ ارزیابی خودکار یا ذخیره دائمی ندارد."
											})
										]
									}) : /* @__PURE__ */ c.jsx("p", {
										className: "recall-tip",
										children: "ابتدا از حافظه پاسخ بده، بعد آن را مقایسه کن."
									}),
									/* @__PURE__ */ c.jsxs("button", {
										id: "deckFlip",
										className: "primary",
										"aria-expanded": p,
										"aria-controls": "deckAnswer",
										onClick: () => m((e) => !e),
										children: [
											p ? "پنهان کردن پاسخ" : "نمایش پاسخ",
											" ",
											/* @__PURE__ */ c.jsx("kbd", { children: "Space" })
										]
									}),
									/* @__PURE__ */ c.jsxs("div", {
										id: "deckAnswer",
										className: "deck-answer",
										hidden: !p,
										children: [
											/* @__PURE__ */ c.jsx("span", {
												className: "question-chip answer-chip",
												children: "پاسخ و مقایسه"
											}),
											/* @__PURE__ */ c.jsx("p", { children: f.s.cardA }),
											n === "explain" && /* @__PURE__ */ c.jsxs("details", { children: [/* @__PURE__ */ c.jsx("summary", { children: "خودارزیابی فاینمن" }), /* @__PURE__ */ c.jsxs("ul", { children: [
												/* @__PURE__ */ c.jsx("li", { children: "تعریف را ساده و دقیق گفتم؟" }),
												/* @__PURE__ */ c.jsx("li", { children: "یک مثال مستقل و محدودیت را مشخص کردم؟" }),
												/* @__PURE__ */ c.jsx("li", { children: "مشاهده را از فرضیه جدا کردم؟" })
											] })] })
										]
									})
								]
							}),
							/* @__PURE__ */ c.jsxs("div", {
								className: "deck-footer",
								children: [/* @__PURE__ */ c.jsxs("button", {
									id: "deckPrev",
									disabled: i === 0,
									"aria-label": "کارت قبلی",
									onClick: () => e.onMove(i - 1),
									children: ["کارت قبلی ", /* @__PURE__ */ c.jsx("kbd", {
										dir: "ltr",
										children: "→"
									})]
								}), /* @__PURE__ */ c.jsxs("button", {
									id: "deckNext",
									disabled: i === t.length - 1,
									"aria-label": "کارت بعدی",
									onClick: () => e.onMove(i + 1),
									children: ["کارت بعدی ", /* @__PURE__ */ c.jsx("kbd", {
										dir: "ltr",
										children: "←"
									})]
								})]
							})
						]
					}),
					/* @__PURE__ */ c.jsxs("div", {
						className: "deck-rate",
						children: [/* @__PURE__ */ c.jsxs("button", {
							id: "deckFail",
							disabled: !p,
							onClick: () => e.onGrade(!1),
							children: ["نیاز به مرور ", /* @__PURE__ */ c.jsx("kbd", { children: "1" })]
						}), /* @__PURE__ */ c.jsxs("button", {
							id: "deckPass",
							className: "primary",
							disabled: !p,
							onClick: () => e.onGrade(!0),
							children: ["درست یادم بود ", /* @__PURE__ */ c.jsx("kbd", { children: "2" })]
						})]
					}),
					/* @__PURE__ */ c.jsx("p", {
						className: "notice",
						children: "مرور زمان‌بندی‌شده بر پایه خودارزیابی است؛ تسلط تنها از مسیر آزمون ثبت می‌شود. کلیدهای میانبر وقتی در کادر یا دکمه نیستی کار می‌کنند."
					})
				]
			}) : /* @__PURE__ */ c.jsxs("div", {
				className: "empty-state",
				children: [
					/* @__PURE__ */ c.jsx("h2", { children: a ? "کارت مطابق جست‌وجو پیدا نشد." : "فعلاً کارت موعددار نداری." }),
					/* @__PURE__ */ c.jsx("p", { children: "برای مطالعه می‌توانی به مجموعه کارت‌های باز برگردی." }),
					/* @__PURE__ */ c.jsx("button", {
						id: "deckClearSearch",
						onClick: () => e.onSearch(""),
						children: "پاک کردن جست‌وجو"
					}),
					/* @__PURE__ */ c.jsx("button", {
						"data-deck-mode": "all",
						children: "همه کارت‌های باز"
					})
				]
			})
		}), /* @__PURE__ */ c.jsxs("aside", {
			className: "deck-index study-deck-index",
			"aria-label": "فهرست کارت‌ها",
			children: [
				/* @__PURE__ */ c.jsxs("div", {
					className: "study-index-header",
					children: [/* @__PURE__ */ c.jsx("strong", { children: "فهرست کارت‌ها" }), /* @__PURE__ */ c.jsxs("span", { children: [u(t.length), " کارت"] })]
				}),
				/* @__PURE__ */ c.jsxs("div", {
					className: "segmented deck-scope",
					children: [/* @__PURE__ */ c.jsx("button", {
						"data-deck-mode": "all",
						"aria-pressed": r === "all",
						children: "همه بازها"
					}), /* @__PURE__ */ c.jsx("button", {
						"data-deck-mode": "due",
						"aria-pressed": r === "due",
						children: "موعددار"
					})]
				}),
				/* @__PURE__ */ c.jsx("label", {
					className: "sr-only",
					htmlFor: "deckStudySearch",
					children: "جست‌وجو در کارت‌ها"
				}),
				/* @__PURE__ */ c.jsxs("div", {
					className: "deck-search",
					children: [/* @__PURE__ */ c.jsx("input", {
						type: "search",
						id: "deckStudySearch",
						placeholder: "جست‌وجو در کارت‌ها",
						value: h,
						onChange: (e) => g(e.currentTarget.value),
						onKeyDown: (t) => {
							t.key === "Enter" && (t.preventDefault(), e.onSearch(h));
						}
					}), /* @__PURE__ */ c.jsx("button", {
						id: "deckSearchGo",
						onClick: () => e.onSearch(h),
						children: "جست‌وجو"
					})]
				}),
				t.map((e, t) => /* @__PURE__ */ c.jsxs("button", {
					"data-deck-index": t,
					"aria-pressed": t === i,
					children: [
						/* @__PURE__ */ c.jsx("span", { children: u(t + 1) }),
						/* @__PURE__ */ c.jsx("span", {
							className: "deck-index-title",
							children: e.s.title
						}),
						/* @__PURE__ */ c.jsx("span", {
							className: "deck-index-status",
							children: e.scored ? "✓" : ""
						})
					]
				}, e.key))
			]
		})]
	})] });
}
// src/viewBridge.tsx
var m = /* @__PURE__ */ new WeakMap(), h = 0;
function g(e) {
	let t = m.get(e);
	return t || (t = o.createRoot(e), m.set(e, t), e.dataset.reactMounted = "true"), t;
}
var _ = {
	dashboard: (e, t) => a.flushSync(() => g(e).render(/* @__PURE__ */ c.jsx(d, { ...t }))),
	gallery: (e, t) => a.flushSync(() => g(e).render(/* @__PURE__ */ c.jsx(f, { items: t }))),
	deck: (e, t) => a.flushSync(() => g(e).render(/* @__PURE__ */ c.jsx(p, { ...t }, ++h)))
};
export { _ as views };
