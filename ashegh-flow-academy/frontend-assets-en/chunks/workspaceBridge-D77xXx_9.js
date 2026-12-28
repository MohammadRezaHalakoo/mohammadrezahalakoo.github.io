import { n as e, r as t, t as n } from "./jsx-runtime-lYcfFNjY.js";
// .english-src/Workspace.tsx
var r = t(), i = e(), a = n(), o = (e) => ({
	"Premature confirmation": "عجله در تأیید",
	"Mixing observation and hypothesis": "اختلاط مشاهده و فرضیه",
	"Inappropriate data or unit": "داده یا واحد نامناسب",
	"Ignoring invalidation": "نادیده‌گرفتن ابطال",
	"No error identified": "خطایی تشخیص ندادم",
	"Hypothesis · NOT_RUN": "فرضیه · NOT_RUN",
	"Under review": "در حال بررسی",
	"Historical test · self-reported": "آزمون تاریخی · خوداظهاری",
	Rejected: "رد شده",
	"Needs independent evidence": "نیازمند شاهد مستقل",
	"CSV user": "CSV کاربر",
	"User image + synthetic exercise": "تصویر کاربر + تمرین مصنوعی",
	"Synthetic exercise": "تمرین مصنوعی"
})[e] || e, s = (e) => e.toLocaleString("en-US");
function c({ c: e, p: t, locked: n }) {
	return /* @__PURE__ */ a.jsxs("div", {
		className: "chapter-heading",
		children: [
			/* @__PURE__ */ a.jsxs("p", {
				className: "eyebrow",
				children: [
					String(e.id).padStart(2, "0"),
					" / ",
					e.en
				]
			}),
			/* @__PURE__ */ a.jsx("span", {
				className: "badge",
				children: t.master ? "Mastery recorded" : n ? "Overview · mastery locked" : "Active chapter"
			}),
			/* @__PURE__ */ a.jsx("h2", { children: e.title }),
			/* @__PURE__ */ a.jsx("p", { children: e.summary }),
			/* @__PURE__ */ a.jsxs("div", {
				className: "callout",
				children: [
					/* @__PURE__ */ a.jsx("strong", { children: "Key 20%:" }),
					" ",
					e.focus,
					/* @__PURE__ */ a.jsx("br", {}),
					/* @__PURE__ */ a.jsxs("small", { children: [
						"Prerequisite: ",
						e.prereq,
						" · Research source: ",
						e.source
					] })
				]
			})
		]
	});
}
function l({ items: e, id: t, title: n }) {
	return /* @__PURE__ */ a.jsxs("form", {
		id: t,
		className: "quiz",
		children: [
			/* @__PURE__ */ a.jsx("h3", { children: n }),
			e.map((e, t) => /* @__PURE__ */ a.jsxs("fieldset", { children: [/* @__PURE__ */ a.jsxs("legend", { children: [
				s(t + 1),
				". ",
				e.q || e.question
			] }), e.options.map((e, n) => /* @__PURE__ */ a.jsxs("label", { children: [/* @__PURE__ */ a.jsx("input", {
				required: !0,
				name: "q" + t,
				value: n,
				type: "radio"
			}), e] }, n))] }, t)),
			/* @__PURE__ */ a.jsx("button", {
				className: "primary",
				type: "submit",
				children: "Check answers"
			}),
			/* @__PURE__ */ a.jsx("p", {
				className: "feedback",
				"aria-live": "polite"
			})
		]
	});
}
function u() {
	return /* @__PURE__ */ a.jsxs("div", {
		className: "chartbox",
		children: [
			/* @__PURE__ */ a.jsx("small", {
				id: "chartLabel",
				children: "Schematic example · synthetic data"
			}),
			/* @__PURE__ */ a.jsx("div", { id: "chartGraph" }),
			/* @__PURE__ */ a.jsxs("div", {
				className: "controls",
				children: [
					/* @__PURE__ */ a.jsx("button", {
						id: "play",
						"aria-label": "Play step by step",
						children: "▶ Play"
					}),
					/* @__PURE__ */ a.jsx("button", {
						id: "pause",
						children: "Pause"
					}),
					/* @__PURE__ */ a.jsx("button", {
						id: "back",
						children: "Previous"
					}),
					/* @__PURE__ */ a.jsx("button", {
						id: "next",
						children: "Next candle"
					}),
					/* @__PURE__ */ a.jsx("button", {
						id: "resetReplay",
						children: "Reset"
					}),
					/* @__PURE__ */ a.jsx("span", { id: "frameLabel" })
				]
			})
		]
	});
}
function d({ c: e, p: t, locked: n, stage: r, sub: i }) {
	return /* @__PURE__ */ a.jsxs("div", {
		className: "subnav",
		children: [
			/* @__PURE__ */ a.jsx("button", {
				"data-stage": "overview",
				className: r === "overview" ? "on" : "",
				children: "Overview"
			}),
			/* @__PURE__ */ a.jsx("button", {
				"data-stage": "pre",
				className: r === "pre" ? "on" : "",
				children: "Pre-test"
			}),
			e.sub.map((e, o) => /* @__PURE__ */ a.jsxs("button", {
				"data-sub": o,
				disabled: n || !t.pre && r !== "overview",
				className: r === "lesson" && o === i ? "on" : "",
				children: [
					s(o + 1),
					". ",
					e.title,
					t.done[o]?.pass ? " ✓" : ""
				]
			}, o)),
			/* @__PURE__ */ a.jsx("button", {
				"data-stage": "exam",
				disabled: n,
				children: "Chapter exam"
			})
		]
	});
}
function f(e) {
	let { c: t, p: n, locked: r, stage: i, sub: o, hasReplay: f } = e, p;
	if (r || i === "overview") p = /* @__PURE__ */ a.jsxs("div", {
		className: "card",
		children: [
			/* @__PURE__ */ a.jsx("h3", { children: "Lesson roadmap and outcomes" }),
			t.sub.map((e, t) => /* @__PURE__ */ a.jsxs("article", { children: [/* @__PURE__ */ a.jsxs("h4", { children: [
				s(t + 1),
				". ",
				e.title
			] }), /* @__PURE__ */ a.jsx("p", { children: e.concept })] }, t)),
			/* @__PURE__ */ a.jsx("p", {
				className: "notice",
				children: r ? "To start this chapter, complete the previous chapter’s exam and practice." : "Start with three pre-test questions, then proceed through explanations, charts and exercises."
			}),
			!r && /* @__PURE__ */ a.jsx("button", {
				"data-stage": "pre",
				className: "primary",
				children: "Start pre-test"
			})
		]
	});
	else if (i === "pre" || !n.pre) p = /* @__PURE__ */ a.jsxs("section", {
		className: "card",
		children: [/* @__PURE__ */ a.jsx(l, {
			items: t.pre,
			id: "preForm",
			title: "Pre-test · your level today"
		}), /* @__PURE__ */ a.jsx("p", {
			className: "notice",
			children: "This assessment identifies learning gaps; incorrect answers do not prevent starting the chapter."
		})]
	});
	else if (i === "exam") {
		let e = t.sub.every((e, t) => n.done[t]?.pass);
		p = /* @__PURE__ */ a.jsxs("div", {
			className: "card",
			children: [
				/* @__PURE__ */ a.jsx("h3", { children: "Mastery checklist" }),
				/* @__PURE__ */ a.jsxs("p", { children: [e ? "✓" : "○", " Three lessons and three explanations saved."] }),
				/* @__PURE__ */ a.jsxs("p", { children: [f ? "✓" : "○", " Practice Replay and your analysis saved."] }),
				/* @__PURE__ */ a.jsx("p", {
					className: "notice",
					children: "The multiple-choice exam requires 3/3 correct; mastery in explanations and practical exercises is self-assessed, not automatically graded by AI."
				}),
				e && f ? /* @__PURE__ */ a.jsx(l, {
					items: t.exam,
					id: "finalForm",
					title: "Chapter exam"
				}) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [/* @__PURE__ */ a.jsx("p", { children: "Complete the lessons and Replay first." }), /* @__PURE__ */ a.jsx("button", {
					id: "goPractice",
					children: "Go to practice"
				})] })
			]
		});
	} else {
		let e = t.sub[o], r = n.done[o];
		p = /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
			/* @__PURE__ */ a.jsxs("section", {
				className: "card",
				children: [
					/* @__PURE__ */ a.jsxs("p", {
						className: "eyebrow",
						children: [
							"LESSON ",
							t.id,
							".",
							o + 1
						]
					}),
					/* @__PURE__ */ a.jsx("h3", { children: e.title }),
					/* @__PURE__ */ a.jsxs("div", {
						className: "grid2",
						children: [
							/* @__PURE__ */ a.jsxs("article", {
								className: "mini",
								children: [/* @__PURE__ */ a.jsx("h4", { children: "Simple definition (Feynman)" }), /* @__PURE__ */ a.jsx("p", { children: e.concept })]
							}),
							/* @__PURE__ */ a.jsxs("article", {
								className: "mini",
								children: [/* @__PURE__ */ a.jsx("h4", { children: "Technical definition" }), /* @__PURE__ */ a.jsx("p", { children: e.technical })]
							}),
							/* @__PURE__ */ a.jsxs("article", {
								className: "mini",
								children: [/* @__PURE__ */ a.jsx("h4", { children: "Educational example" }), /* @__PURE__ */ a.jsx("p", { children: e.example })]
							}),
							/* @__PURE__ */ a.jsxs("article", {
								className: "mini",
								children: [/* @__PURE__ */ a.jsx("h4", { children: "Comparison and common pitfall" }), /* @__PURE__ */ a.jsxs("p", { children: [
									e.compare,
									/* @__PURE__ */ a.jsx("br", {}),
									e.mistake
								] })]
							})
						]
					}),
					/* @__PURE__ */ a.jsx("h3", { children: "Illustrated step-by-step chart" }),
					/* @__PURE__ */ a.jsx(u, {}),
					/* @__PURE__ */ a.jsx("p", {
						className: "notice",
						children: "This chart is independently created and schematic; do not interpret it as real price data or a trade recommendation."
					})
				]
			}),
			/* @__PURE__ */ a.jsxs("section", {
				className: "flash",
				children: [
					/* @__PURE__ */ a.jsx("small", { children: "Flashcard · Active Recall" }),
					/* @__PURE__ */ a.jsx("strong", { children: e.cardQ }),
					/* @__PURE__ */ a.jsx("button", {
						id: "flip",
						children: "Reveal answer"
					}),
					/* @__PURE__ */ a.jsx("p", {
						id: "flashAnswer",
						hidden: !0,
						children: e.cardA
					})
				]
			}),
			/* @__PURE__ */ a.jsxs("section", {
				className: "card",
				children: [
					/* @__PURE__ */ a.jsx(l, {
						items: [e],
						id: "lessonQuiz",
						title: "Concept question"
					}),
					/* @__PURE__ */ a.jsx("h3", { children: "Applied exercise" }),
					/* @__PURE__ */ a.jsx("p", { children: e.application }),
					/* @__PURE__ */ a.jsxs("p", { children: [
						/* @__PURE__ */ a.jsx("strong", { children: "Exercise:" }),
						" ",
						e.exercise
					] }),
					/* @__PURE__ */ a.jsx("label", {
						className: "form-label",
						htmlFor: "restate",
						children: "Explain in your own words (at least 15 characters)"
					}),
					/* @__PURE__ */ a.jsx("textarea", {
						id: "restate",
						rows: 4,
						maxLength: 3e3,
						placeholder: "Concept, reason and a new example…",
						defaultValue: r?.note || ""
					}),
					/* @__PURE__ */ a.jsxs("label", {
						className: "check",
						children: [/* @__PURE__ */ a.jsx("input", {
							id: "selfcheck",
							type: "checkbox",
							defaultChecked: !!r?.self
						}), " I explained the concept from memory with my own example."]
					}),
					/* @__PURE__ */ a.jsx("button", {
						id: "saveLesson",
						className: "primary",
						children: "Record lesson mastery"
					}),
					/* @__PURE__ */ a.jsx("p", {
						className: "notice",
						children: "Mastery requires one correct concept answer plus an explanation and self-assessment; text answers are not automatically graded in this edition."
					})
				]
			})
		] });
	}
	return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
		/* @__PURE__ */ a.jsx(c, { ...e }),
		/* @__PURE__ */ a.jsx(d, { ...e }),
		p
	] });
}
function p(e) {
	let { c: t } = e;
	return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
		/* @__PURE__ */ a.jsx(c, { ...e }),
		/* @__PURE__ */ a.jsxs("section", {
			className: "card",
			children: [
				/* @__PURE__ */ a.jsxs("h3", { children: ["Lab Replay · ", t.title] }),
				/* @__PURE__ */ a.jsx("label", {
					className: "form-label",
					htmlFor: "csv",
					children: "CSV historical file (optional)"
				}),
				/* @__PURE__ */ a.jsx("input", {
					id: "csv",
					type: "file",
					accept: ".csv,text/csv"
				}),
				/* @__PURE__ */ a.jsx("p", {
					className: "notice",
					children: "CSV with columns open,high,low,close and volume optional; time (time/date/timestamp) if supplied must be valid and increasing; otherwise the order is as stated by the user. Maximum 1 MB and 3,000 rows. Data stays on this page; no live prices or real orders."
				}),
				/* @__PURE__ */ a.jsx("button", {
					id: "synthetic",
					children: "Return to practice chart"
				}),
				/* @__PURE__ */ a.jsx("p", { id: "csvMsg" }),
				/* @__PURE__ */ a.jsx(u, {}),
				/* @__PURE__ */ a.jsx("h3", { children: "Scenario" }),
				/* @__PURE__ */ a.jsx("p", {
					className: "notice",
					children: "The sample text question is independent of the chart and may describe context; for observation practice, examine only the revealed candles first."
				}),
				/* @__PURE__ */ a.jsxs("details", { children: [/* @__PURE__ */ a.jsx("summary", { children: "Reveal educational scenario question" }), /* @__PURE__ */ a.jsx("strong", { children: t.replay.question })] }),
				/* @__PURE__ */ a.jsx("label", {
					className: "form-label",
					htmlFor: "evidence",
					children: "Observation and reason before revealing the next bars"
				}),
				/* @__PURE__ */ a.jsx("textarea", {
					id: "evidence",
					maxLength: 3e3,
					rows: 4,
					placeholder: "What can be observed? What remains a hypothesis?"
				}),
				/* @__PURE__ */ a.jsx("label", {
					className: "form-label",
					htmlFor: "errorTag",
					children: "Potential error type"
				}),
				/* @__PURE__ */ a.jsxs("select", {
					id: "errorTag",
					defaultValue: "",
					children: [/* @__PURE__ */ a.jsx("option", {
						value: "",
						children: "Not identified yet"
					}), [
						"Premature confirmation",
						"Mixing observation and hypothesis",
						"Inappropriate data or unit",
						"Ignoring invalidation",
						"No error identified"
					].map((e) => /* @__PURE__ */ a.jsx("option", {
						value: o(e),
						children: e
					}, e))]
				}),
				/* @__PURE__ */ a.jsx("button", {
					id: "submitReplay",
					className: "primary",
					children: "Save analysis"
				}),
				/* @__PURE__ */ a.jsx("div", {
					id: "replayFeedback",
					hidden: !0,
					className: "callout"
				})
			]
		}),
		/* @__PURE__ */ a.jsxs("section", {
			className: "card",
			children: [
				/* @__PURE__ */ a.jsx("h3", { children: "Analyze submitted image" }),
				/* @__PURE__ */ a.jsx("label", {
					className: "form-label",
					htmlFor: "image",
					children: "Local image PNG / JPEG / WebP (maximum 5MB)"
				}),
				/* @__PURE__ */ a.jsx("input", {
					type: "file",
					id: "image",
					accept: "image/png,image/jpeg,image/webp"
				}),
				/* @__PURE__ */ a.jsx("div", { id: "imageview" }),
				/* @__PURE__ */ a.jsx("p", {
					className: "notice",
					children: "The image is temporarily displayed on this device. Only your explanation is saved in the notebook; image recognition is not automatic."
				})
			]
		}),
		/* @__PURE__ */ a.jsxs("section", {
			className: "card",
			children: [/* @__PURE__ */ a.jsx("h3", { children: "Practice notebook and recurring errors" }), /* @__PURE__ */ a.jsx("div", { id: "replayLedger" })]
		})
	] });
}
function m(e) {
	return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
		/* @__PURE__ */ a.jsx(c, { ...e }),
		/* @__PURE__ */ a.jsxs("section", {
			className: "card",
			children: [
				/* @__PURE__ */ a.jsx("h3", { children: "Strategy version notebook (research)" }),
				/* @__PURE__ */ a.jsx("p", {
					className: "notice",
					children: "This form only records hypotheses, versions, data, criteria and historical test results. No signals or guaranteed returns are issued."
				}),
				/* @__PURE__ */ a.jsxs("form", {
					id: "versionForm",
					children: [
						/* @__PURE__ */ a.jsx("label", {
							htmlFor: "vname",
							children: "Strategy name"
						}),
						/* @__PURE__ */ a.jsx("input", {
							id: "vname",
							required: !0,
							maxLength: 100,
							placeholder: "e.g. VWAP + Structure"
						}),
						/* @__PURE__ */ a.jsx("label", {
							htmlFor: "ver",
							children: "Version and date"
						}),
						/* @__PURE__ */ a.jsx("input", {
							id: "ver",
							required: !0,
							maxLength: 60,
							placeholder: "v0.1"
						}),
						/* @__PURE__ */ a.jsx("label", {
							htmlFor: "hypo",
							children: "Hypothesis and tuning changes"
						}),
						/* @__PURE__ */ a.jsx("textarea", {
							id: "hypo",
							required: !0,
							maxLength: 3e3,
							rows: 4
						}),
						/* @__PURE__ */ a.jsx("label", {
							htmlFor: "sourceData",
							children: "Data source, timeframe and test period (no sensitive information)"
						}),
						/* @__PURE__ */ a.jsx("textarea", {
							id: "sourceData",
							required: !0,
							maxLength: 2e3,
							rows: 2
						}),
						/* @__PURE__ */ a.jsx("label", {
							htmlFor: "metricsInput",
							children: "Test criteria and actual result (trade count, Win rate, PF, costs, OOS, or NOT_RUN)"
						}),
						/* @__PURE__ */ a.jsx("textarea", {
							id: "metricsInput",
							required: !0,
							maxLength: 2e3,
							rows: 3
						}),
						/* @__PURE__ */ a.jsx("label", {
							htmlFor: "statusResearch",
							children: "Status"
						}),
						/* @__PURE__ */ a.jsx("select", {
							id: "statusResearch",
							children: [
								"Hypothesis · NOT_RUN",
								"Under review",
								"Historical test · self-reported",
								"Rejected",
								"Needs independent evidence"
							].map((e) => /* @__PURE__ */ a.jsx("option", {
								value: o(e),
								children: e
							}, e))
						}),
						/* @__PURE__ */ a.jsx("button", {
							className: "primary",
							type: "submit",
							children: "Save independent version"
						})
					]
				})
			]
		}),
		/* @__PURE__ */ a.jsxs("section", {
			className: "card",
			children: [/* @__PURE__ */ a.jsx("h3", { children: "Version history" }), /* @__PURE__ */ a.jsx("div", {
				className: "ledger",
				id: "versionLedger"
			})]
		})
	] });
}
function h(e) {
	return e.mode === "learn" ? /* @__PURE__ */ a.jsx(f, { ...e }) : e.mode === "practice" ? /* @__PURE__ */ a.jsx(p, { ...e }) : /* @__PURE__ */ a.jsx(m, { ...e });
}
// .english-src/workspaceBridge.tsx
var g = null;
function _(e, t) {
	g &&= (r.flushSync(() => g.unmount()), null), e.replaceChildren(), g = i.createRoot(e), r.flushSync(() => g.render(/* @__PURE__ */ a.jsx(h, { ...t }))), e.dataset.reactMounted = "true";
}
export { _ as renderWorkspace };
