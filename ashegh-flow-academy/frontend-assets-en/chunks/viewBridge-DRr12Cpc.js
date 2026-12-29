import { a as e, i as t, n, r, t as i } from "./jsx-runtime-wf1tz92g.js";
// .english-src/VisualViews.tsx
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
var u = (e) => e.toLocaleString("en-US");
function d({ items: e }) {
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
							"Chapter ",
							u(e.chapter.id),
							" · Schematic example"
						]
					}),
					/* @__PURE__ */ c.jsx("h2", { children: e.chapter.title }),
					/* @__PURE__ */ c.jsx("p", { children: e.chapter.summary }),
					/* @__PURE__ */ c.jsx("button", {
						"data-open-ch": e.chapter.id,
						children: "View lesson and step-by-step chart"
					})
				]
			})]
		}, e.chapter.id))
	});
}
function f(e) {
	let { cards: t, mode: n, scope: r, selected: i, query: a, done: o, total: l, pct: d } = e, f = t[i], [p, m] = s.useState(!1), [h, g] = s.useState(a);
	return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [/* @__PURE__ */ c.jsxs("div", {
		className: "study-deck-toolbar",
		children: [/* @__PURE__ */ c.jsx("div", {
			className: "study-mode-buttons",
			"aria-label": "Study method",
			children: [
				[
					"review",
					"Card review",
					"▣"
				],
				[
					"browse",
					"Continuous reading",
					"☷"
				],
				[
					"explain",
					"Feynman explanation",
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
				children: "Session progress · cards seen"
			}), /* @__PURE__ */ c.jsxs("strong", { children: [
				u(o),
				" of ",
				u(l),
				" cards self-assessed"
			] })] }), /* @__PURE__ */ c.jsxs("div", {
				className: "deck-session-progress",
				children: [/* @__PURE__ */ c.jsx("progress", {
					value: d,
					max: 100,
					"aria-label": "Review session progress"
				}), /* @__PURE__ */ c.jsxs("span", { children: [u(d), "%"] })]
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
								"Card ",
								u(t + 1),
								" · Chapter ",
								u(e.c.id)
							]
						}), /* @__PURE__ */ c.jsx("h3", { children: e.s.title })] })
					}), /* @__PURE__ */ c.jsxs("div", {
						className: "reader-copy",
						children: [
							/* @__PURE__ */ c.jsx("h4", { children: "Question" }),
							/* @__PURE__ */ c.jsx("p", { children: e.s.cardQ }),
							/* @__PURE__ */ c.jsx("h4", { children: "Answer" }),
							/* @__PURE__ */ c.jsx("p", { children: e.s.cardA }),
							/* @__PURE__ */ c.jsx("button", {
								"data-start-card": t,
								children: "Review this card"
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
									"Chapter ",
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
										children: n === "explain" ? "Feynman exercise" : "Active recall"
									}),
									/* @__PURE__ */ c.jsx("h2", { children: f.s.cardQ }),
									n === "explain" ? /* @__PURE__ */ c.jsxs("div", {
										className: "self-explain",
										children: [
											/* @__PURE__ */ c.jsx("label", {
												htmlFor: "deckExplain",
												children: "Explain in your own words; write your own example."
											}),
											/* @__PURE__ */ c.jsx("textarea", {
												id: "deckExplain",
												rows: 4,
												placeholder: "My explanation…",
												defaultValue: e.draft,
												onChange: (t) => e.onDraft(t.currentTarget.value)
											}),
											/* @__PURE__ */ c.jsx("p", {
												className: "study-caption",
												children: "This is a temporary session note; no automatic assessment or permanent storage."
											})
										]
									}) : /* @__PURE__ */ c.jsx("p", {
										className: "recall-tip",
										children: "Recall from memory first, then compare your answer."
									}),
									/* @__PURE__ */ c.jsxs("button", {
										id: "deckFlip",
										className: "primary",
										"aria-expanded": p,
										"aria-controls": "deckAnswer",
										onClick: () => m((e) => !e),
										children: [
											p ? "Hide answer" : "Reveal answer",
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
												children: "Answer and comparison"
											}),
											/* @__PURE__ */ c.jsx("p", { children: f.s.cardA }),
											n === "explain" && /* @__PURE__ */ c.jsxs("details", { children: [/* @__PURE__ */ c.jsx("summary", { children: "Feynman self-assessment" }), /* @__PURE__ */ c.jsxs("ul", { children: [
												/* @__PURE__ */ c.jsx("li", { children: "Did I explain the definition simply and accurately?" }),
												/* @__PURE__ */ c.jsx("li", { children: "Did I provide an independent example and identify a limitation?" }),
												/* @__PURE__ */ c.jsx("li", { children: "Did I separate observation from hypothesis?" })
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
									"aria-label": "Previous card",
									onClick: () => e.onMove(i - 1),
									children: ["Previous card ", /* @__PURE__ */ c.jsx("kbd", {
										dir: "ltr",
										children: "←"
									})]
								}), /* @__PURE__ */ c.jsxs("button", {
									id: "deckNext",
									disabled: i === t.length - 1,
									"aria-label": "Next card",
									onClick: () => e.onMove(i + 1),
									children: ["Next card ", /* @__PURE__ */ c.jsx("kbd", {
										dir: "ltr",
										children: "→"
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
							children: ["Needs review ", /* @__PURE__ */ c.jsx("kbd", { children: "1" })]
						}), /* @__PURE__ */ c.jsxs("button", {
							id: "deckPass",
							className: "primary",
							disabled: !p,
							onClick: () => e.onGrade(!0),
							children: ["I remembered ", /* @__PURE__ */ c.jsx("kbd", { children: "2" })]
						})]
					}),
					/* @__PURE__ */ c.jsx("p", {
						className: "notice",
						children: "Scheduled review is based on self-assessment; mastery is recorded only through exams. Shortcuts work when you are not focused on a field or button."
					})
				]
			}) : /* @__PURE__ */ c.jsxs("div", {
				className: "empty-state",
				children: [
					/* @__PURE__ */ c.jsx("h2", { children: a ? "No cards match your search." : "No cards are due right now." }),
					/* @__PURE__ */ c.jsx("p", { children: "You can return to your available cards to study." }),
					/* @__PURE__ */ c.jsx("button", {
						id: "deckClearSearch",
						onClick: () => e.onSearch(""),
						children: "Clear search"
					}),
					/* @__PURE__ */ c.jsx("button", {
						"data-deck-mode": "all",
						children: "All available cards"
					})
				]
			})
		}), /* @__PURE__ */ c.jsxs("aside", {
			className: "deck-index study-deck-index",
			"aria-label": "Card list",
			children: [
				/* @__PURE__ */ c.jsxs("div", {
					className: "study-index-header",
					children: [/* @__PURE__ */ c.jsx("strong", { children: "Card list" }), /* @__PURE__ */ c.jsxs("span", { children: [u(t.length), " Card"] })]
				}),
				/* @__PURE__ */ c.jsxs("div", {
					className: "segmented deck-scope",
					children: [/* @__PURE__ */ c.jsx("button", {
						"data-deck-mode": "all",
						"aria-pressed": r === "all",
						children: "All available"
					}), /* @__PURE__ */ c.jsx("button", {
						"data-deck-mode": "due",
						"aria-pressed": r === "due",
						children: "Due"
					})]
				}),
				/* @__PURE__ */ c.jsx("label", {
					className: "sr-only",
					htmlFor: "deckStudySearch",
					children: "Search cards"
				}),
				/* @__PURE__ */ c.jsxs("div", {
					className: "deck-search",
					children: [/* @__PURE__ */ c.jsx("input", {
						type: "search",
						id: "deckStudySearch",
						placeholder: "Search cards",
						value: h,
						onChange: (e) => g(e.currentTarget.value),
						onKeyDown: (t) => {
							t.key === "Enter" && (t.preventDefault(), e.onSearch(h));
						}
					}), /* @__PURE__ */ c.jsx("button", {
						id: "deckSearchGo",
						onClick: () => e.onSearch(h),
						children: "Search"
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
// .english-src/viewBridge.tsx
var p = /* @__PURE__ */ new WeakMap(), m = 0;
function h(e) {
	let t = p.get(e);
	return t || (t = o.createRoot(e), p.set(e, t), e.dataset.reactMounted = "true"), t;
}
var g = {
	gallery: (e, t) => a.flushSync(() => h(e).render(/* @__PURE__ */ c.jsx(d, { items: t }))),
	deck: (e, t) => a.flushSync(() => h(e).render(/* @__PURE__ */ c.jsx(f, { ...t }, ++m)))
};
export { g as views };
