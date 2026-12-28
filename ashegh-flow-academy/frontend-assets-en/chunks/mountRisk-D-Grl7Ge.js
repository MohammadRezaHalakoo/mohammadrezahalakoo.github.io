import { a as e, i as t, n, t as r } from "./jsx-runtime-lYcfFNjY.js";
import { t as i } from "./ui-87QR9A-B.js";
// .english-src/riskMath.ts
var a = /* @__PURE__ */ e(t(), 1), o = n();
function s(e, t, n, r, i, a) {
	if ([
		e,
		t,
		n,
		r,
		i,
		a
	].some((e) => typeof e != "number" || !Number.isFinite(e) || e > 1e6) || e < .01 || t < .01 || n < 0 || r < 0 || !Number.isInteger(i) || !Number.isInteger(a) || i < 1 || a < 0 || a > i) throw Error("Enter valid numbers; the win count cannot exceed total sample size.");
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
// .english-src/RiskLab.tsx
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
		"Gross win per trade (hypothetical units)",
		.01,
		"any"
	],
	[
		"risk-loss",
		"Gross loss per trade (hypothetical units)",
		.01,
		"any"
	],
	[
		"risk-cost",
		"Round-trip cost per trade",
		0,
		"any"
	],
	[
		"risk-slip",
		"Additional cost of a losing trade",
		0,
		"any"
	],
	[
		"risk-n",
		"Hypothetical/historical sample size",
		1,
		"1"
	],
	[
		"risk-k",
		"Wins in sample",
		0,
		"1"
	]
], d = (e) => e.toLocaleString("en-US", { maximumFractionDigits: 4 }), f = (e) => d(100 * e) + "%", p = (e) => e.map((e) => e.trim() === "" ? NaN : Number(e)), m = "af-academy-public-risk-note-v1";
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
			children: "Break-even and expectancy lab"
		}),
		/* @__PURE__ */ c.jsx("p", { children: "Is a high win rate enough? Use practice numbers or historical statistics you enter to learn the difference between wins, losses and costs. This tool does not suggest trades or real prices." }),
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
						g(e instanceof Error ? e.message : "Invalid numbers."), r(null);
					}
				},
				onReset: function(e) {
					e.preventDefault(), t(l), g(""), r(s(...p(l)));
				},
				children: [
					/* @__PURE__ */ c.jsx("h3", { children: "1. Educational assumptions" }),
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
								t((t) => t.map((t, n) => n === s ? e.target.value : t)), r(null), g("Select Calculate to see the new result.");
							}
						})] }, n))
					}),
					/* @__PURE__ */ c.jsx(i, {
						className: "primary",
						type: "submit",
						children: "Calculate"
					}),
					/* @__PURE__ */ c.jsx(i, {
						type: "reset",
						children: "Reset example"
					}),
					/* @__PURE__ */ c.jsx("p", {
						className: "notice",
						children: "Units must match. Wins and losses are assumed to be constant averages; costs are approximate and the actual distribution may differ. The counts are hypothetical inputs, not market observations."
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
				children: [/* @__PURE__ */ c.jsx("h3", { children: "2. Calculation result" }), n && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
					/* @__PURE__ */ c.jsx("div", {
						className: "risk-kpis",
						children: [
							[
								"Net win",
								"risk-w",
								d(n.w)
							],
							[
								"Net loss magnitude",
								"risk-l",
								d(n.l)
							],
							[
								"Break-even win rate",
								"risk-be",
								n.be === null ? "Unattainable" : f(n.be)
							],
							[
								"Hypothetical mean per trade",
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
							"Sample win rate ",
							f(n.p),
							"; approximate 95% Wilson interval ",
							f(n.low),
							" to ",
							f(n.high),
							" (assuming independent samples; not a prediction).",
							Number(e[4]) < 100 ? " Sample is small." : ""
						]
					}),
					/* @__PURE__ */ c.jsx("p", {
						id: "risk-summary",
						children: n.be === null ? "Net wins are not positive; losses and costs cannot be offset." : n.expected > 0 ? "In this example, under the assumptions, the mean is positive; not evidence of profitability." : n.expected < 0 ? "In this example, despite the sample win rate, the mean is negative." : "In this example, the mean is approximately zero."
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
									children: "Comparison of the sample win rate and break-even rate"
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
							children: "Green: sample win rate · gold line: break-even"
						})]
					}),
					/* @__PURE__ */ c.jsxs("details", { children: [/* @__PURE__ */ c.jsx("summary", { children: "Win rate sensitivity table" }), /* @__PURE__ */ c.jsxs("table", {
						className: "risk-table",
						children: [/* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [/* @__PURE__ */ c.jsx("th", { children: "Hypothetical win rate" }), /* @__PURE__ */ c.jsx("th", { children: "Hypothetical net mean" })] }) }), /* @__PURE__ */ c.jsx("tbody", {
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
				/* @__PURE__ */ c.jsx("h3", { children: "3. Feynman exercise" }),
				/* @__PURE__ */ c.jsx("p", { children: "Why can 70 of 100 trades win while the mean result remains negative? Explain in your own words first, then reveal the sample answer." }),
				/* @__PURE__ */ c.jsx("label", {
					htmlFor: "risk-note",
					children: "Your explanation"
				}),
				/* @__PURE__ */ c.jsx("textarea", {
					id: "risk-note",
					rows: 3,
					maxLength: 1600,
					placeholder: "With a numerical example or formula…",
					value: _,
					onChange: (e) => v(e.target.value)
				}),
				/* @__PURE__ */ c.jsx(i, {
					type: "button",
					id: "risk-save",
					onClick: function() {
						let e = _.trim();
						if (e.length < 15) b("Write at least 15 characters of your own explanation.");
						else try {
							localStorage.setItem(m, e), b("Note saved on this device; no automatic assessment.");
						} catch {
							b("Local storage unavailable.");
						}
					},
					children: "Save note on device"
				}),
				/* @__PURE__ */ c.jsx("p", {
					id: "risk-note-status",
					role: "status",
					children: y
				}),
				/* @__PURE__ */ c.jsxs("details", { children: [
					/* @__PURE__ */ c.jsx("summary", { children: "Sample answer and formula" }),
					/* @__PURE__ */ c.jsx("p", {
						dir: "ltr",
						children: "W = gross win − fee; L = gross loss + fee + extra loss cost; E = pW − (1−p)L; p_BE = L/(W+L) if W > 0."
					}),
					/* @__PURE__ */ c.jsx("p", { children: "When the magnitude of losses exceeds wins, frequent wins may still fail to offset losses and costs. If net wins are not positive and losses remain negative, no attainable break-even rate exists. The observed win rate and Wilson interval describe the sample, not the future." })
				] }),
				/* @__PURE__ */ c.jsxs("p", {
					className: "notice",
					children: [
						"Idea inspired by the public tool ",
						/* @__PURE__ */ c.jsx("a", {
							href: "https://salazarcapital.netlify.app/breakeven/",
							target: "_blank",
							rel: "noopener noreferrer",
							children: "Breakeven Win Rate"
						}),
						"; independent Persian implementation translated here, without copying code or validating the creator’s backtest."
					]
				})
			]
		})
	] });
}
// .english-src/mountRisk.tsx
var _ = (e) => o.createRoot(e).render(/* @__PURE__ */ c.jsx(g, {}));
export { _ as mount };
