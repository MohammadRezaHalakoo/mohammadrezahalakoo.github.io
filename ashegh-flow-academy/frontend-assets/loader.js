// src/main.ts
var e = /* @__PURE__ */ new Set(), t = /* @__PURE__ */ new Set();
for (let n of [
	"risk-lab",
	"prompt-lab",
	"two-sided-lab"
]) {
	let r = document.getElementById(n);
	if (!r) continue;
	async function i() {
		if (!r || r.hidden || e.has(n) || t.has(n)) return;
		t.add(n);
		let i = document.createElement("p");
		i.setAttribute("role", "status"), i.textContent = "در حال آماده‌سازی ابزار یادگیری…";
		let a = [...r.childNodes];
		r.replaceChildren(i);
		try {
			(n === "risk-lab" ? await import("./chunks/mountRisk-DBxFoiKe.js") : n === "prompt-lab" ? await import("./chunks/mountPrompt-B_iNJ1to.js") : await import("./chunks/mountTwoSided-D1iW5YiD.js")).mount(r), r.dataset.reactMounted = "true", e.add(n);
		} catch (e) {
			r.replaceChildren(...a);
			let t = document.createElement("p");
			t.setAttribute("role", "alert"), t.textContent = "ابزار بارگذاری نشد؛ صفحه را دوباره باز کنید.", r.prepend(t), console.error(e);
		} finally {
			t.delete(n);
		}
	}
	new MutationObserver(i).observe(r, {
		attributes: !0,
		attributeFilter: ["hidden"]
	}), i();
}
var n = !1;
async function r() {
	if (!(n || window.AFViews)) {
		n = !0;
		try {
			window.AFViews = (await import("./chunks/viewBridge-CrsTD-vO.js")).views, window.AFViewRefresh?.();
		} catch (e) {
			for (let e of ["deck-content", "gallery-content"]) {
				let t = document.getElementById(e);
				if (t) {
					let e = document.createElement("p");
					e.setAttribute("role", "alert"), e.textContent = "نمای یادگیری بارگذاری نشد؛ صفحه را دوباره باز کنید.", t.replaceChildren(e);
				}
			}
			console.error(e);
		} finally {
			n = !1;
		}
	}
}
for (let e of ["deck-view", "gallery-view"]) {
	let t = document.getElementById(e);
	t && (new MutationObserver(() => {
		t.hidden || r();
	}).observe(t, {
		attributes: !0,
		attributeFilter: ["hidden"]
	}), t.hidden || r());
}
var i = document.getElementById("learning"), a = !1;
async function o() {
	if (!(!i || i.hidden || a || window.AFWorkspace)) {
		a = !0;
		try {
			window.AFWorkspace = (await import("./chunks/workspaceBridge-C3LdxhjS.js")).renderWorkspace, window.AFWorkspaceRefresh?.();
		} catch (e) {
			let t = document.getElementById("workspace");
			t && (t.textContent = "درس بارگذاری نشد؛ صفحه را دوباره باز کنید."), console.error(e);
		} finally {
			a = !1;
		}
	}
}
i && (new MutationObserver(o).observe(i, {
	attributes: !0,
	attributeFilter: ["hidden"]
}), o()), window.AFMotionMount = async (e, t, n, r, i) => {
	let a = await import("./chunks/mountMotion-Cad5dG7y.js");
	return !i() || !e.isConnected || e.closest("[hidden]") ? () => {} : a.mount(e, t, n, r);
}, function() {
	let e = document.documentElement.lang === "en" ? "en" : "fa", t = document.getElementById("af-guide-host");
	if (t?.dataset.bound === "true") return;
	let n = t ?? document.createElement("div");
	n.id = "af-guide-host", t || document.body.append(n);
	let r = n.querySelector(".af-guide-launcher");
	if (!r) {
		r = document.createElement("button"), r.type = "button", r.className = "af-guide-launcher guide-action";
		let t = document.createElement("span");
		t.textContent = "✦", t.setAttribute("aria-hidden", "true"), t.className = "af-guide-icon";
		let i = document.createElement("span");
		i.textContent = e === "en" ? "Site guide" : "راهنمای سایت", i.className = "af-guide-label", r.append(t, i), n.append(r);
	}
	let i = r;
	n.dataset.bound = "true", i.addEventListener("click", async () => {
		if (!i.disabled) {
			i.disabled = !0, i.setAttribute("aria-busy", "true");
			try {
				let e = await import("./chunks/mountGuide-d0fAMVfs.js");
				n.replaceChildren(), e.mountGuide(n);
			} catch {
				n.replaceChildren(i), i.disabled = !1, i.removeAttribute("aria-busy"), i.textContent = e === "en" ? "Site guide unavailable — retry" : "راهنما باز نشد؛ تلاش مجدد", i.focus();
			}
		}
	});
}(), function() {
	let e = document.querySelector("#app-rail nav");
	if (!e) return;
	let t = document.documentElement.lang === "fa", n = [
		{
			key: "dashboard",
			selector: "button[data-view=\"dashboard\"]",
			label: t ? "میز کار" : "Home"
		},
		{
			key: "learn",
			selector: "button[data-mode=\"learn\"]",
			label: t ? "درس‌ها" : "Lessons"
		},
		{
			key: "deck",
			selector: "button[data-view=\"deck\"]",
			label: t ? "فلش‌کارت" : "Cards"
		},
		{
			key: "practice",
			selector: "button[data-mode=\"practice\"]",
			label: t ? "تمرین" : "Practice"
		}
	], r = document.querySelector(".af-mobile-nav");
	if (r?.dataset.bound === "true") return;
	let i = r ?? document.createElement("nav");
	i.className = "af-mobile-nav", i.setAttribute("aria-label", t ? "دسترسی سریع موبایل" : "Mobile quick navigation");
	let a = n.map((t) => {
		let n = e.querySelector(t.selector);
		if (!n) return null;
		let a = i.querySelector("[data-af-quick=\"" + t.key + "\"]");
		if (!a && !r) {
			a = document.createElement("button"), a.type = "button", a.className = "af-mobile-tab", a.dataset.afQuick = t.key, a.setAttribute("aria-label", t.label);
			let e = n.querySelector("svg");
			e && a.append(e.cloneNode(!0));
			let r = document.createElement("span");
			r.textContent = t.label, a.append(r), i.append(a);
		}
		return a ? {
			original: n,
			button: a
		} : null;
	}).filter((e) => e !== null);
	if (a.length !== n.length) return;
	for (let { original: e, button: t } of a) t.addEventListener("click", () => e.click());
	r || document.body.append(i), i.dataset.bound = "true";
	let o = document.getElementById("af-guide-host"), s = matchMedia("(max-width:900px)"), c = () => {
		o && (s.matches ? i.append(o) : document.body.append(o));
	};
	s.addEventListener("change", c), c();
	let l = () => {
		let t = a.find(({ original: e }) => e.getAttribute("aria-current") === "page" || e.classList.contains("selected")), n = e.querySelector("button[aria-current=page],button.selected")?.dataset.view, r = !t && n ? [
			"twosided",
			"gallery",
			"sources"
		].includes(n) ? a[1] : ["risk", "prompt"].includes(n) ? a[3] : void 0 : void 0;
		for (let e of a) {
			let n = e === t || e === r;
			e.button.classList.toggle("selected", n), n ? e.button.setAttribute("aria-current", e === t ? "page" : "location") : e.button.removeAttribute("aria-current");
		}
	};
	new MutationObserver(l).observe(e, {
		subtree: !0,
		attributes: !0,
		attributeFilter: [
			"class",
			"aria-current",
			"aria-pressed"
		]
	}), l();
}();
var s = document.getElementById("af-search-voice"), c = document.querySelector("#af-chapter-disclosure"), l = () => !!i && !i.hidden && (!c || c.open) && !document.body.classList.contains("study-focus"), u, d = !1;
async function f() {
	if (i && s) {
		if ((i.hidden || document.body.classList.contains("study-focus")) && c?.open && (c.open = !1), !l()) u?.(), u = void 0;
		else if (!(u || d)) {
			d = !0;
			try {
				let e = await import("./chunks/mountChapterVoice-BFeyVcip.js");
				l() && (u = e.mount(s));
			} catch {} finally {
				d = !1;
			}
		}
	}
}
i && s && (new MutationObserver(f).observe(i, {
	attributes: !0,
	attributeFilter: ["hidden"]
}), new MutationObserver(f).observe(document.body, {
	attributes: !0,
	attributeFilter: ["class"]
}), c?.addEventListener("toggle", () => void f()), document.getElementById("chapters")?.addEventListener("click", (e) => {
	c?.open && e.target instanceof Element && e.target.closest("[data-ch]") && (c.open = !1, f(), requestAnimationFrame(() => document.getElementById("workspace")?.focus({ preventScroll: !0 })));
}), f());
