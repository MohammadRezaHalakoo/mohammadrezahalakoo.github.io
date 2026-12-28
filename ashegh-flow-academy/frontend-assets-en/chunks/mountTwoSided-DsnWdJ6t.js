import { a as e, i as t, n, t as r } from "./jsx-runtime-lYcfFNjY.js";
import { t as i } from "./ui-87QR9A-B.js";
// .english-src/TwoSidedLab.tsx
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
var l = 1e7, u = (e) => new Intl.NumberFormat("en-US").format(e), d = (e) => u(e) + " toman", f = "af-academy-public-two-sided-note-v1";
function p() {
	try {
		return localStorage.getItem(f) || "";
	} catch {
		return "";
	}
}
function m() {
	let [e, t] = o.useState(11e6), [n, r] = o.useState("0"), [a, m] = o.useState(p), [h, g] = o.useState(""), [_, v] = o.useState(""), y = n === "" ? 0 : Number(n), b = y > 1e6 ? null : c(l, e, 1, y), x = (e) => e > 0 ? "Profit " + d(e) : e < 0 ? "Loss " + d(Math.abs(e)) : "No profit or loss";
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
					children: "Learn the two-sided market with one gram of gold"
				}),
				/* @__PURE__ */ s.jsx("p", { children: "Buying and selling share the same goal: sell higher, buy lower; only the sequence differs." })
			] }), /* @__PURE__ */ s.jsx("span", {
				className: "edition",
				children: "Hypothetical example | not a market price"
			})]
		}),
		/* @__PURE__ */ s.jsxs("div", {
			className: "twosided-scenario card",
			children: [
				/* @__PURE__ */ s.jsxs("div", { children: [
					/* @__PURE__ */ s.jsx("p", {
						className: "eyebrow",
						children: "Interactive example"
					}),
					/* @__PURE__ */ s.jsx("h2", { children: "Entry price: 10 million toman" }),
					/* @__PURE__ */ s.jsx("p", { children: "One hypothetical gram of gold. Change the next price and compare the results of buying and selling." })
				] }),
				/* @__PURE__ */ s.jsxs("div", {
					className: "scenario-field",
					children: [
						/* @__PURE__ */ s.jsx("label", {
							htmlFor: "twosided-exit",
							children: "Next price"
						}),
						/* @__PURE__ */ s.jsx("strong", {
							id: "twosided-price",
							dir: "ltr",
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
							children: "5 to 15 million toman, hypothetical"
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
						children: [u(e / 1e6), " million"]
					}, e))
				}),
				/* @__PURE__ */ s.jsxs("div", {
					className: "cost-field",
					children: [
						/* @__PURE__ */ s.jsx("label", {
							htmlFor: "twosided-cost",
							children: "Hypothetical total transaction cost (toman)"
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
						/* @__PURE__ */ s.jsx("p", { children: "Example excludes leverage, interest, financing and slippage; only price and optional cost." })
					]
				})
			]
		}),
		/* @__PURE__ */ s.jsx("div", {
			className: "two-lanes",
			"aria-live": "polite",
			children: ["long", "short"].map((t) => {
				let n = t === "long", r = b ? n ? b.longNet : b.shortNet : null, i = b ? e === l ? "The price is unchanged; costs can make the result negative." : n ? e > l ? "You sell your gold at a higher price; the gross difference favors you." : "You sell your gold at a lower price; the gross difference goes against you." : e > l ? "Gold became more expensive but you must buy it back; paying more creates a loss." : "You buy the gold back at a lower price; the gross difference favors you." : "";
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
								/* @__PURE__ */ s.jsx("h2", { children: n ? "Buy first, then sell" : "Sell first, then buy" }),
								/* @__PURE__ */ s.jsx("p", { children: n ? "You own one hypothetical gram of gold." : "In the borrowing example, you must return one gram of gold." })
							]
						}),
						/* @__PURE__ */ s.jsxs("ol", {
							className: "position-timeline",
							children: [/* @__PURE__ */ s.jsxs("li", { children: [/* @__PURE__ */ s.jsx("span", { children: "1" }), /* @__PURE__ */ s.jsxs("div", { children: [/* @__PURE__ */ s.jsx("strong", { children: n ? "Initial purchase" : "Initial sale" }), /* @__PURE__ */ s.jsxs("small", { children: [
								"You ",
								n ? "pay" : "receive",
								" 10,000,000 toman."
							] })] })] }), /* @__PURE__ */ s.jsxs("li", { children: [/* @__PURE__ */ s.jsx("span", { children: "2" }), /* @__PURE__ */ s.jsxs("div", { children: [/* @__PURE__ */ s.jsx("strong", { children: n ? "Sell to close the purchase" : "Buy back to close the sale" }), /* @__PURE__ */ s.jsxs("small", {
								id: t + "-close",
								children: [
									"You ",
									n ? "receive" : "pay",
									" ",
									d(e),
									"."
								]
							})] })] })]
						}),
						/* @__PURE__ */ s.jsxs("div", {
							className: "lane-result",
							id: t + "-result",
							"data-outcome": r === null ? "" : r > 0 ? "profit" : r < 0 ? "loss" : "flat",
							children: [
								/* @__PURE__ */ s.jsx("span", { children: "Result after costs" }),
								/* @__PURE__ */ s.jsx("strong", {
									id: t + "-amount",
									children: r === null ? "Invalid cost" : x(r)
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
				/* @__PURE__ */ s.jsx("h2", { children: "Why is the stop loss different in the two directions?" }),
				/* @__PURE__ */ s.jsxs("div", {
					className: "stop-visual",
					role: "img",
					"aria-label": "Educational diagram: if entry is 10, price 9 is the loss side for a long position and price 11 for a short position.",
					children: [
						/* @__PURE__ */ s.jsxs("div", {
							className: "stop-row",
							children: [
								/* @__PURE__ */ s.jsx("span", { children: "9 million" }),
								/* @__PURE__ */ s.jsx("b", { children: "Loss side: Long" }),
								/* @__PURE__ */ s.jsx("i", { children: "Profit side: Short" })
							]
						}),
						/* @__PURE__ */ s.jsxs("div", {
							className: "stop-row stop-entry",
							children: [
								/* @__PURE__ */ s.jsx("span", { children: "10 million" }),
								/* @__PURE__ */ s.jsx("b", { children: "Common hypothetical entry" }),
								/* @__PURE__ */ s.jsx("i", { children: "No price change" })
							]
						}),
						/* @__PURE__ */ s.jsxs("div", {
							className: "stop-row",
							children: [
								/* @__PURE__ */ s.jsx("span", { children: "11 million" }),
								/* @__PURE__ */ s.jsx("b", { children: "Profit side: Long" }),
								/* @__PURE__ */ s.jsx("i", { children: "Loss side: Short" })
							]
						})
					]
				}),
				/* @__PURE__ */ s.jsx("p", { children: "Therefore, normally, Stop Loss for a long position is below the entry price and for a short position above it. These figures are examples, not suggested stop-loss levels; order execution at the requested price is not guaranteed." }),
				/* @__PURE__ */ s.jsxs("p", { children: [/* @__PURE__ */ s.jsx("strong", { children: "Selling an asset versus Short:" }), " If you sold gold you owned, you no longer own it and a subsequent increase is only a missed opportunity, not a loss on an open liability. In Short you must close the position by buying; derivatives do not necessarily involve borrowing physical gold and settlement follows the contract."] })
			]
		}),
		/* @__PURE__ */ s.jsxs("form", {
			id: "twosided-quiz",
			className: "card quiz",
			onSubmit: function(e) {
				e.preventDefault();
				let t = new FormData(e.currentTarget), n = Number(t.get("q1") === "b") + Number(t.get("q2") === "a");
				v(u(n) + " of 2 answers correct. " + (n === 2 ? "Well done; now explain in your own words." : "Review: Short closes by buying back; Long closes by selling."));
			},
			children: [
				/* @__PURE__ */ s.jsx("h2", { children: "Short Feynman quiz" }),
				/* @__PURE__ */ s.jsxs("fieldset", { children: [
					/* @__PURE__ */ s.jsx("legend", { children: "If Short entry is 10 million and the next price is 11 million, what do you do to close the position?" }),
					/* @__PURE__ */ s.jsxs("label", { children: [/* @__PURE__ */ s.jsx("input", {
						type: "radio",
						name: "q1",
						value: "a",
						required: !0
					}), " Sell again"] }),
					/* @__PURE__ */ s.jsxs("label", { children: [/* @__PURE__ */ s.jsx("input", {
						type: "radio",
						name: "q1",
						value: "b"
					}), " Buy back at 11 million; loss of one million before costs"] }),
					/* @__PURE__ */ s.jsxs("label", { children: [/* @__PURE__ */ s.jsx("input", {
						type: "radio",
						name: "q1",
						value: "c"
					}), " Receive one million in profit"] })
				] }),
				/* @__PURE__ */ s.jsxs("fieldset", { children: [
					/* @__PURE__ */ s.jsx("legend", { children: "If you Long at 10 million and sell at 9 million, what happens?" }),
					/* @__PURE__ */ s.jsxs("label", { children: [/* @__PURE__ */ s.jsx("input", {
						type: "radio",
						name: "q2",
						value: "a",
						required: !0
					}), " One million loss before costs"] }),
					/* @__PURE__ */ s.jsxs("label", { children: [/* @__PURE__ */ s.jsx("input", {
						type: "radio",
						name: "q2",
						value: "b"
					}), " One million profit"] }),
					/* @__PURE__ */ s.jsxs("label", { children: [/* @__PURE__ */ s.jsx("input", {
						type: "radio",
						name: "q2",
						value: "c"
					}), " Zero result"] })
				] }),
				/* @__PURE__ */ s.jsx(i, {
					type: "submit",
					className: "primary",
					children: "Check answers"
				}),
				/* @__PURE__ */ s.jsx("p", {
					id: "twosided-feedback",
					role: "status",
					children: _
				}),
				/* @__PURE__ */ s.jsx("label", {
					htmlFor: "twosided-note",
					children: "In your own words, Short explain the difference between selling an asset and a short position."
				}),
				/* @__PURE__ */ s.jsx("textarea", {
					id: "twosided-note",
					maxLength: 1800,
					rows: 3,
					placeholder: "When I go short…",
					value: a,
					onChange: (e) => m(e.currentTarget.value)
				}),
				/* @__PURE__ */ s.jsx(i, {
					type: "button",
					id: "twosided-save",
					onClick: function() {
						let e = a.trim();
						if (e.length < 12) g("Explain in one complete sentence.");
						else try {
							localStorage.setItem(f, e), g("Explanation saved on this device.");
						} catch {
							g("Local storage unavailable.");
						}
					},
					children: "Save explanation on this device"
				}),
				/* @__PURE__ */ s.jsx("p", {
					id: "twosided-note-status",
					role: "status",
					className: "notice",
					children: h
				}),
				/* @__PURE__ */ s.jsx("p", {
					className: "notice",
					children: "The note is stored only in this browser; the public edition does not have account synchronization. No financial advice, signals, orders or real predictions are provided."
				})
			]
		})
	] });
}
// .english-src/mountTwoSided.tsx
var h = (e) => a.createRoot(e).render(/* @__PURE__ */ s.jsx(m, {}));
export { h as mount };
