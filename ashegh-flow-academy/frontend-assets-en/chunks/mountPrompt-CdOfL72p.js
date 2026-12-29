import { a as e, i as t, n, t as r } from "./jsx-runtime-lYcfFNjY.js";
import { t as i } from "./ui-xehp24gU.js";
// .english-src/prompts.ts
var a = /* @__PURE__ */ e(t(), 1), o = n(), s = [
	{
		title: "Market structure education | BOS / CHoCH / MSS",
		category: "learn",
		tags: "BOS CHoCH MSS Feynman",
		text: "Act as a rigorous educational instructor. Assess the topic with three short questions first. Give simple and technical definitions of BOS, CHoCH and MSS with wholly hypothetical examples and differences. Create a step-by-step schematic chart. Ask me to explain in my own words; correct one conceptual mistake. Do not record mastery without my response. Do not produce real signals."
	},
	{
		title: "Active lesson review | PQ4R / SQ3R",
		category: "learn",
		tags: "Feynman Flashcards Active Recall PQ4R SQ3R",
		text: "From the notes I provide, create an overview and three questions first, then ask me to explain the concept. Create at most five original flashcards with brief answers and one practical example, without copying book text. Record completion and reviews after 1, 3, 7 and 14 days only based on actual responses."
	},
	{
		title: "Replay candle by candle",
		category: "practice",
		tags: "Replay OHLCV chart",
		text: "My input is historical data or an image. Identify the source, timeframe and order of candles; say if unknown. Describe only revealed candles and keep future candles hidden. Ask me for an observation, a hypothesis and an educational invalidation condition; then reveal only one new candle. Do not give trading advice."
	},
	{
		title: "Observation and hypothesis audit",
		category: "practice",
		tags: "Sweep FVG Order Block VWAP",
		text: "From the submitted image, make three columns: verifiable observation, uncertain interpretation and missing evidence. Sweep, FVG, Order Block and VWAP should only be named when clearly observed. If the axis, volume or time is unavailable, do not invent numbers. Design a question so I can distinguish observation from hypothesis."
	},
	{
		title: "Extract published strategy rules",
		category: "research",
		tags: "Strategy rules source license",
		text: "Review the specific source, date, version and license. Summarize the strategy logic independently in a table of hypothetical entry conditions, invalidation, exit, cost, confirmation timing and ambiguities. Distinguish the creator’s claims from independent evidence. If rules are incomplete, use RULES_INCOMPLETE and BACKTEST_NOT_RUN; do not guess missing elements."
	},
	{
		title: "Preregister historical testing and cost controls",
		category: "research",
		tags: "Backtest OOS Walk Forward costs",
		text: "Before seeing test data, record the hypothesis and fixed rules, source and period, independent sample size, cost and slippage assumptions, split and acceptance criteria. Prevent look-ahead and parameter changes on the final test. Report trade count, expectancy, PF, drawdown and uncertainty; Win rate alone is insufficient. Do not fabricate results without actual execution."
	},
	{
		title: "Audit tuning and recurring errors",
		category: "research",
		tags: "Harness Ralph loop anti-overfit",
		text: "Separate the baseline version from the proposed change; define which filter is changing and why before testing. Use only development data for tuning. Keep final test data separate. In each cycle record evidence, outcomes, failures and the decision to retain or reject. Do not count a rejected path again as a new strategy."
	},
	{
		title: "Journal and error review",
		category: "practice",
		tags: "journal review emotions",
		text: "Based only on my educational notes, group recurring errors. For each error suggest evidence, a simple explanation, a recall question and a small exercise. Do not judge or speculate about actual performance; assess progress from recorded answers and practice."
	}
];
function c(e, t) {
	return e = e.trim().toLowerCase(), s.filter((n) => (!t || n.category === t) && (!e || (n.title + " " + n.tags + " " + n.text).toLowerCase().includes(e)));
}
// .english-src/PromptLab.tsx
var l = r(), u = {
	learn: "Education",
	practice: "Practice",
	research: "Research"
};
function d({ p: e }) {
	let t = a.useRef(null), [n, r] = a.useState("");
	return /* @__PURE__ */ l.jsxs("article", { children: [
		/* @__PURE__ */ l.jsx("small", { children: u[e.category] }),
		/* @__PURE__ */ l.jsx("h3", { children: e.title }),
		/* @__PURE__ */ l.jsx("textarea", {
			ref: t,
			readOnly: !0,
			rows: 6,
			"aria-label": e.title,
			value: e.text
		}),
		/* @__PURE__ */ l.jsx(i, {
			type: "button",
			onClick: async function() {
				try {
					await navigator.clipboard.writeText(e.text), r("Copied.");
				} catch {
					t.current?.focus(), t.current?.select(), r("Text selected; copy manually.");
				}
			},
			children: "Copy prompt"
		}),
		/* @__PURE__ */ l.jsx("p", {
			role: "status",
			children: n
		})
	] });
}
function f() {
	let [e, t] = a.useState(""), [n, r] = a.useState(""), i = c(e, n);
	return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
		/* @__PURE__ */ l.jsx("p", {
			className: "eyebrow",
			children: "PROMPT LIBRARY · ASHEGH FLOW"
		}),
		/* @__PURE__ */ l.jsx("h2", {
			id: "prompt-title",
			children: "Education and research prompt library"
		}),
		/* @__PURE__ */ l.jsx("p", { children: "Independent, copyable prompts for study, historical image analysis and research review. Ask the model to examine evidence first, then review each step." }),
		/* @__PURE__ */ l.jsx("label", {
			htmlFor: "prompt-filter",
			children: "Search templates"
		}),
		/* @__PURE__ */ l.jsx("input", {
			id: "prompt-filter",
			type: "search",
			placeholder: "BOS, Replay, backtest, Feynman…",
			value: e,
			onChange: (e) => t(e.target.value)
		}),
		/* @__PURE__ */ l.jsx("label", {
			htmlFor: "prompt-category",
			children: "Usage type"
		}),
		/* @__PURE__ */ l.jsxs("select", {
			id: "prompt-category",
			value: n,
			onChange: (e) => r(e.target.value),
			children: [
				/* @__PURE__ */ l.jsx("option", {
					value: "",
					children: "All"
				}),
				/* @__PURE__ */ l.jsx("option", {
					value: "learn",
					children: "Education"
				}),
				/* @__PURE__ */ l.jsx("option", {
					value: "practice",
					children: "Practice"
				}),
				/* @__PURE__ */ l.jsx("option", {
					value: "research",
					children: "Research"
				})
			]
		}),
		/* @__PURE__ */ l.jsxs("p", {
			id: "prompt-count",
			role: "status",
			children: [i.length.toLocaleString("en-US"), " templates"]
		}),
		/* @__PURE__ */ l.jsx("div", {
			id: "prompt-results",
			className: "prompt-grid",
			children: i.length ? i.map((e) => /* @__PURE__ */ l.jsx(d, { p: e }, e.title)) : /* @__PURE__ */ l.jsx("p", { children: "No templates found." })
		}),
		/* @__PURE__ */ l.jsxs("p", {
			className: "notice",
			children: [
				"Library idea inspired by ",
				/* @__PURE__ */ l.jsx("a", {
					href: "https://code.claude.com/docs/en/prompt-library",
					target: "_blank",
					rel: "noopener noreferrer",
					children: "Claude Code Prompt Library"
				}),
				". This content is original to the academy. Copying to the clipboard does not send data or execute anything automatically."
			]
		})
	] });
}
// .english-src/mountPrompt.tsx
var p = (e) => o.createRoot(e).render(/* @__PURE__ */ l.jsx(f, {}));
export { p as mount };
