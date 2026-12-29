import { n as e, r as t, t as n } from "./jsx-runtime-wf1tz92g.js";
// src/Workspace.tsx
var r = t(), i = e(), a = n(), o = (e) => e.toLocaleString("fa-IR");
function s({ c: e, p: t, locked: n }) {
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
				children: t.master ? "تسلط ثبت‌شده" : n ? "نمای کلی · قفل تسلط" : "فصل فعال"
			}),
			/* @__PURE__ */ a.jsx("h2", { children: e.title }),
			/* @__PURE__ */ a.jsx("p", { children: e.summary }),
			/* @__PURE__ */ a.jsxs("div", {
				className: "callout",
				children: [
					/* @__PURE__ */ a.jsx("strong", { children: "۲۰٪ مهم:" }),
					" ",
					e.focus,
					/* @__PURE__ */ a.jsx("br", {}),
					/* @__PURE__ */ a.jsxs("small", { children: [
						"پیش‌نیاز: ",
						e.prereq,
						" · مرجع پژوهشی: ",
						e.source
					] })
				]
			})
		]
	});
}
function c({ items: e, id: t, title: n }) {
	return /* @__PURE__ */ a.jsxs("form", {
		id: t,
		className: "quiz",
		children: [
			/* @__PURE__ */ a.jsx("h3", { children: n }),
			e.map((e, t) => /* @__PURE__ */ a.jsxs("fieldset", { children: [/* @__PURE__ */ a.jsxs("legend", { children: [
				o(t + 1),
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
				children: "ارزیابی پاسخ‌ها"
			}),
			/* @__PURE__ */ a.jsx("p", {
				className: "feedback",
				"aria-live": "polite"
			})
		]
	});
}
function l() {
	return /* @__PURE__ */ a.jsxs("div", {
		className: "chartbox",
		children: [
			/* @__PURE__ */ a.jsx("small", {
				id: "chartLabel",
				children: "نمونه شماتیک · داده مصنوعی"
			}),
			/* @__PURE__ */ a.jsx("div", { id: "chartGraph" }),
			/* @__PURE__ */ a.jsxs("div", {
				className: "controls",
				children: [
					/* @__PURE__ */ a.jsx("button", {
						id: "play",
						"aria-label": "پخش مرحله‌ای",
						children: "▶ پخش"
					}),
					/* @__PURE__ */ a.jsx("button", {
						id: "pause",
						children: "مکث"
					}),
					/* @__PURE__ */ a.jsx("button", {
						id: "back",
						children: "قبلی"
					}),
					/* @__PURE__ */ a.jsx("button", {
						id: "next",
						children: "کندل بعد"
					}),
					/* @__PURE__ */ a.jsx("button", {
						id: "resetReplay",
						children: "بازنشانی"
					}),
					/* @__PURE__ */ a.jsx("span", { id: "frameLabel" })
				]
			})
		]
	});
}
function u({ c: e, p: t, locked: n, stage: r, sub: i }) {
	return /* @__PURE__ */ a.jsxs("div", {
		className: "subnav",
		children: [
			/* @__PURE__ */ a.jsx("button", {
				"data-stage": "overview",
				className: r === "overview" ? "on" : "",
				children: "نمای کلی"
			}),
			/* @__PURE__ */ a.jsx("button", {
				"data-stage": "pre",
				className: r === "pre" ? "on" : "",
				children: "پیش‌آزمون"
			}),
			e.sub.map((e, s) => /* @__PURE__ */ a.jsxs("button", {
				"data-sub": s,
				disabled: n || !t.pre && r !== "overview",
				className: r === "lesson" && s === i ? "on" : "",
				children: [
					o(s + 1),
					". ",
					e.title,
					t.done[s]?.pass ? " ✓" : ""
				]
			}, s)),
			/* @__PURE__ */ a.jsx("button", {
				"data-stage": "exam",
				disabled: n,
				children: "آزمون فصل"
			})
		]
	});
}
function d(e) {
	let { c: t, p: n, locked: r, stage: i, sub: d, hasReplay: f } = e, p;
	if (r || i === "overview") p = /* @__PURE__ */ a.jsxs("div", {
		className: "card",
		children: [
			/* @__PURE__ */ a.jsx("h3", { children: "نقشه زیرفصل و خروجی" }),
			t.sub.map((e, t) => /* @__PURE__ */ a.jsxs("article", { children: [/* @__PURE__ */ a.jsxs("h4", { children: [
				o(t + 1),
				". ",
				e.title
			] }), /* @__PURE__ */ a.jsx("p", { children: e.concept })] }, t)),
			/* @__PURE__ */ a.jsx("p", {
				className: "notice",
				children: r ? "برای شروع این فصل، آزمون و تمرین فصل قبلی را کامل کن." : "ابتدا سه سؤال پیش‌آزمون؛ سپس با توضیح، نمودار و تمرین پیش برو."
			}),
			!r && /* @__PURE__ */ a.jsx("button", {
				"data-stage": "pre",
				className: "primary",
				children: "شروع پیش‌آزمون"
			})
		]
	});
	else if (i === "pre" || !n.pre) p = /* @__PURE__ */ a.jsxs("section", {
		className: "card",
		children: [/* @__PURE__ */ a.jsx(c, {
			items: t.pre,
			id: "preForm",
			title: "پیش‌آزمون · سطح امروز تو"
		}), /* @__PURE__ */ a.jsx("p", {
			className: "notice",
			children: "این ارزیابی برای شناسایی شکاف یادگیری است؛ حتی پاسخ اشتباه مانع شروع فصل نیست."
		})]
	});
	else if (i === "exam") {
		let e = t.sub.every((e, t) => n.done[t]?.pass);
		p = /* @__PURE__ */ a.jsxs("div", {
			className: "card",
			children: [
				/* @__PURE__ */ a.jsx("h3", { children: "چک‌لیست تسلط" }),
				/* @__PURE__ */ a.jsxs("p", { children: [e ? "✓" : "○", " سه زیردرس و سه بازگویی ذخیره شده‌اند."] }),
				/* @__PURE__ */ a.jsxs("p", { children: [f ? "✓" : "○", " تمرین Replay و تحلیل خودت ذخیره شده."] }),
				/* @__PURE__ */ a.jsx("p", {
					className: "notice",
					children: "آزمون تستی باید ۳ از ۳ صحیح باشد؛ تسلط در متن بازگویی و تمرین عملی خودارزیابی است، نه ارزیابی خودکار AI."
				}),
				e && f ? /* @__PURE__ */ a.jsx(c, {
					items: t.exam,
					id: "finalForm",
					title: "آزمون فصل"
				}) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [/* @__PURE__ */ a.jsx("p", { children: "ابتدا زیردرس‌ها و تمرین Replay را تمام کن." }), /* @__PURE__ */ a.jsx("button", {
					id: "goPractice",
					children: "رفتن به تمرین"
				})] })
			]
		});
	} else {
		let e = t.sub[d], r = n.done[d];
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
							d + 1
						]
					}),
					/* @__PURE__ */ a.jsx("h3", { children: e.title }),
					/* @__PURE__ */ a.jsxs("div", {
						className: "grid2",
						children: [
							/* @__PURE__ */ a.jsxs("article", {
								className: "mini",
								children: [/* @__PURE__ */ a.jsx("h4", { children: "تعریف ساده (Feynman)" }), /* @__PURE__ */ a.jsx("p", { children: e.concept })]
							}),
							/* @__PURE__ */ a.jsxs("article", {
								className: "mini",
								children: [/* @__PURE__ */ a.jsx("h4", { children: "تعریف فنی" }), /* @__PURE__ */ a.jsx("p", { children: e.technical })]
							}),
							/* @__PURE__ */ a.jsxs("article", {
								className: "mini",
								children: [/* @__PURE__ */ a.jsx("h4", { children: "مثال آموزشی" }), /* @__PURE__ */ a.jsx("p", { children: e.example })]
							}),
							/* @__PURE__ */ a.jsxs("article", {
								className: "mini",
								children: [/* @__PURE__ */ a.jsx("h4", { children: "مقایسه و دام رایج" }), /* @__PURE__ */ a.jsxs("p", { children: [
									e.compare,
									/* @__PURE__ */ a.jsx("br", {}),
									e.mistake
								] })]
							})
						]
					}),
					/* @__PURE__ */ a.jsx("h3", { children: "نمودار مصور و مرحله‌ای" }),
					/* @__PURE__ */ a.jsx(l, {}),
					/* @__PURE__ */ a.jsx("p", {
						className: "notice",
						children: "نمودار مستقل و شماتیک است؛ آن را به‌عنوان داده قیمت واقعی یا پیشنهاد معامله تفسیر نکن."
					})
				]
			}),
			/* @__PURE__ */ a.jsxs("section", {
				className: "flash",
				children: [
					/* @__PURE__ */ a.jsx("small", { children: "فلش‌کارت · Active Recall" }),
					/* @__PURE__ */ a.jsx("strong", { children: e.cardQ }),
					/* @__PURE__ */ a.jsx("button", {
						id: "flip",
						children: "نمایش پاسخ"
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
					/* @__PURE__ */ a.jsx(c, {
						items: [e],
						id: "lessonQuiz",
						title: "سؤال مفهومی"
					}),
					/* @__PURE__ */ a.jsx("h3", { children: "تمرین کاربردی" }),
					/* @__PURE__ */ a.jsx("p", { children: e.application }),
					/* @__PURE__ */ a.jsxs("p", { children: [
						/* @__PURE__ */ a.jsx("strong", { children: "تمرین:" }),
						" ",
						e.exercise
					] }),
					/* @__PURE__ */ a.jsx("label", {
						className: "form-label",
						htmlFor: "restate",
						children: "بازگویی با زبان خودت (حداقل ۱۵ حرف)"
					}),
					/* @__PURE__ */ a.jsx("textarea", {
						id: "restate",
						rows: 4,
						maxLength: 3e3,
						placeholder: "مفهوم، دلیل و یک مثال جدید…",
						defaultValue: r?.note || ""
					}),
					/* @__PURE__ */ a.jsxs("label", {
						className: "check",
						children: [/* @__PURE__ */ a.jsx("input", {
							id: "selfcheck",
							type: "checkbox",
							defaultChecked: !!r?.self
						}), " مفهوم را بدون نگاه کردن با مثال خودم توضیح دادم."]
					}),
					/* @__PURE__ */ a.jsx("button", {
						id: "saveLesson",
						className: "primary",
						children: "ثبت تسلط زیردرس"
					}),
					/* @__PURE__ */ a.jsx("p", {
						className: "notice",
						children: "تسلط بعد از یک پاسخ مفهومی درست و ثبت بازگویی/خودارزیابی؛ پاسخ‌های متنی در این نسخه به‌صورت خودکار نمره داده نمی‌شوند."
					})
				]
			})
		] });
	}
	return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
		/* @__PURE__ */ a.jsx(s, { ...e }),
		/* @__PURE__ */ a.jsx(u, { ...e }),
		p
	] });
}
function f(e) {
	let { c: t } = e;
	return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
		/* @__PURE__ */ a.jsx(s, { ...e }),
		/* @__PURE__ */ a.jsxs("section", {
			className: "card",
			children: [
				/* @__PURE__ */ a.jsxs("h3", { children: ["آزمایشگاه Replay · ", t.title] }),
				/* @__PURE__ */ a.jsx("label", {
					className: "form-label",
					htmlFor: "csv",
					children: "CSV تاریخی خودت (اختیاری)"
				}),
				/* @__PURE__ */ a.jsx("input", {
					id: "csv",
					type: "file",
					accept: ".csv,text/csv"
				}),
				/* @__PURE__ */ a.jsx("p", {
					className: "notice",
					children: "CSV با سرستون open,high,low,close و volume اختیاری؛ زمان (time/date/timestamp) اگر ارائه شود باید معتبر و صعودی باشد؛ بدون آن ترتیب به اظهار کاربر است. حداکثر ۱ مگابایت و ۳۰۰۰ ردیف. داده در همین صفحه می‌ماند؛ هیچ قیمت زنده یا سفارش واقعی."
				}),
				/* @__PURE__ */ a.jsx("button", {
					id: "synthetic",
					children: "بازگشت به نمودار تمرینی"
				}),
				/* @__PURE__ */ a.jsx("p", { id: "csvMsg" }),
				/* @__PURE__ */ a.jsx(l, {}),
				/* @__PURE__ */ a.jsx("h3", { children: "سناریو" }),
				/* @__PURE__ */ a.jsx("p", {
					className: "notice",
					children: "سؤال متنی نمونه مستقل از نمودار است و ممکن است اطلاعات موقعیت را شرح دهد؛ برای تمرین مشاهده ابتدا فقط کندل‌های آشکار را بررسی کن."
				}),
				/* @__PURE__ */ a.jsxs("details", { children: [/* @__PURE__ */ a.jsx("summary", { children: "نمایش سؤال آموزشی سناریو" }), /* @__PURE__ */ a.jsx("strong", { children: t.replay.question })] }),
				/* @__PURE__ */ a.jsx("label", {
					className: "form-label",
					htmlFor: "evidence",
					children: "مشاهده و دلیل تحلیل قبل از آشکار شدن ادامه"
				}),
				/* @__PURE__ */ a.jsx("textarea", {
					id: "evidence",
					maxLength: 3e3,
					rows: 4,
					placeholder: "چه چیزی قابل مشاهده است؟ چه چیزی هنوز فرضیه است؟"
				}),
				/* @__PURE__ */ a.jsx("label", {
					className: "form-label",
					htmlFor: "errorTag",
					children: "نوع خطای احتمالی"
				}),
				/* @__PURE__ */ a.jsxs("select", {
					id: "errorTag",
					defaultValue: "",
					children: [/* @__PURE__ */ a.jsx("option", {
						value: "",
						children: "هنوز مشخص نیست"
					}), [
						"عجله در تأیید",
						"اختلاط مشاهده و فرضیه",
						"داده یا واحد نامناسب",
						"نادیده‌گرفتن ابطال",
						"خطایی تشخیص ندادم"
					].map((e) => /* @__PURE__ */ a.jsx("option", { children: e }, e))]
				}),
				/* @__PURE__ */ a.jsx("button", {
					id: "submitReplay",
					className: "primary",
					children: "ثبت تحلیل"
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
				/* @__PURE__ */ a.jsx("h3", { children: "تحلیل تصویر ارسالی" }),
				/* @__PURE__ */ a.jsx("label", {
					className: "form-label",
					htmlFor: "image",
					children: "تصویر محلی PNG / JPEG / WebP (حداکثر ۵MB)"
				}),
				/* @__PURE__ */ a.jsx("input", {
					type: "file",
					id: "image",
					accept: "image/png,image/jpeg,image/webp"
				}),
				/* @__PURE__ */ a.jsx("div", { id: "imageview" }),
				/* @__PURE__ */ a.jsx("p", {
					className: "notice",
					children: "تصویر به‌صورت موقت در این دستگاه نمایش داده می‌شود. در دفتر فقط توضیح تو ذخیره می‌شود؛ تشخیص تصویر خودکار نیست."
				})
			]
		}),
		/* @__PURE__ */ a.jsxs("section", {
			className: "card",
			children: [/* @__PURE__ */ a.jsx("h3", { children: "دفتر تمرین‌ها و خطاهای تکرارشونده" }), /* @__PURE__ */ a.jsx("div", { id: "replayLedger" })]
		})
	] });
}
function p(e) {
	return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
		/* @__PURE__ */ a.jsx(s, { ...e }),
		/* @__PURE__ */ a.jsxs("section", {
			className: "card",
			children: [
				/* @__PURE__ */ a.jsx("h3", { children: "دفتر نسخه‌های استراتژی (پژوهشی)" }),
				/* @__PURE__ */ a.jsx("p", {
					className: "notice",
					children: "این فرم صرفاً ثبت فرضیه، نسخه، داده، معیارها و نتیجه آزمون تاریخی است. هیچ سیگنال یا سود تضمین‌شده صادر نمی‌شود."
				}),
				/* @__PURE__ */ a.jsxs("form", {
					id: "versionForm",
					children: [
						/* @__PURE__ */ a.jsx("label", {
							htmlFor: "vname",
							children: "نام استراتژی"
						}),
						/* @__PURE__ */ a.jsx("input", {
							id: "vname",
							required: !0,
							maxLength: 100,
							placeholder: "مثلاً VWAP + Structure"
						}),
						/* @__PURE__ */ a.jsx("label", {
							htmlFor: "ver",
							children: "نسخه و تاریخ"
						}),
						/* @__PURE__ */ a.jsx("input", {
							id: "ver",
							required: !0,
							maxLength: 60,
							placeholder: "v0.1"
						}),
						/* @__PURE__ */ a.jsx("label", {
							htmlFor: "hypo",
							children: "فرضیه و تغییرات تیون‌کردن"
						}),
						/* @__PURE__ */ a.jsx("textarea", {
							id: "hypo",
							required: !0,
							maxLength: 3e3,
							rows: 4
						}),
						/* @__PURE__ */ a.jsx("label", {
							htmlFor: "sourceData",
							children: "منبع داده، تایم‌فریم و دوره آزمون (بدون اطلاعات حساس)"
						}),
						/* @__PURE__ */ a.jsx("textarea", {
							id: "sourceData",
							required: !0,
							maxLength: 2e3,
							rows: 2
						}),
						/* @__PURE__ */ a.jsx("label", {
							htmlFor: "metricsInput",
							children: "معیار آزمون و نتیجه واقعی (تعداد معاملات، Win rate، PF، هزینه، OOS، یا NOT_RUN)"
						}),
						/* @__PURE__ */ a.jsx("textarea", {
							id: "metricsInput",
							required: !0,
							maxLength: 2e3,
							rows: 3
						}),
						/* @__PURE__ */ a.jsx("label", {
							htmlFor: "statusResearch",
							children: "وضعیت"
						}),
						/* @__PURE__ */ a.jsx("select", {
							id: "statusResearch",
							children: [
								"فرضیه · NOT_RUN",
								"در حال بررسی",
								"آزمون تاریخی · خوداظهاری",
								"رد شده",
								"نیازمند شاهد مستقل"
							].map((e) => /* @__PURE__ */ a.jsx("option", { children: e }, e))
						}),
						/* @__PURE__ */ a.jsx("button", {
							className: "primary",
							type: "submit",
							children: "ثبت نسخه مستقل"
						})
					]
				})
			]
		}),
		/* @__PURE__ */ a.jsxs("section", {
			className: "card",
			children: [/* @__PURE__ */ a.jsx("h3", { children: "سابقه نسخه‌ها" }), /* @__PURE__ */ a.jsx("div", {
				className: "ledger",
				id: "versionLedger"
			})]
		})
	] });
}
function m(e) {
	return e.mode === "learn" ? /* @__PURE__ */ a.jsx(d, { ...e }) : e.mode === "practice" ? /* @__PURE__ */ a.jsx(f, { ...e }) : /* @__PURE__ */ a.jsx(p, { ...e });
}
// src/workspaceBridge.tsx
var h = null;
function g(e, t) {
	h &&= (r.flushSync(() => h.unmount()), null), e.replaceChildren(), h = i.createRoot(e), r.flushSync(() => h.render(/* @__PURE__ */ a.jsx(m, { ...t }))), e.dataset.reactMounted = "true";
}
export { g as renderWorkspace };
