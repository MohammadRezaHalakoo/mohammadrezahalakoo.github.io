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
	let a = await import("./chunks/mountMotion-Ula4vFV8.js");
	return !i() || !e.isConnected || e.closest("[hidden]") ? () => {} : a.mount(e, t, n, r);
}, function() {
	let e = document.documentElement.lang === "en" ? "en" : "fa", t = document.createElement("div");
	t.id = "af-guide-host", document.body.append(t);
	let n = document.createElement("button");
	n.type = "button", n.className = "af-guide-launcher guide-action";
	let r = document.createElement("span");
	r.textContent = "✦", r.setAttribute("aria-hidden", "true"), r.className = "af-guide-icon";
	let i = document.createElement("span");
	i.textContent = e === "en" ? "Site guide" : "راهنمای سایت", i.className = "af-guide-label", n.append(r, i), t.append(n), n.addEventListener("click", async () => {
		if (!n.disabled) {
			n.disabled = !0, n.setAttribute("aria-busy", "true");
			try {
				let e = await import("./chunks/mountGuide-d0fAMVfs.js");
				t.replaceChildren(), e.mountGuide(t);
			} catch {
				t.replaceChildren(n), n.disabled = !1, n.removeAttribute("aria-busy"), n.textContent = e === "en" ? "Site guide unavailable — retry" : "راهنما باز نشد؛ تلاش مجدد", n.focus();
			}
		}
	});
}(), function() {
	let e = document.querySelector("#app-rail nav");
	if (!e || document.querySelector(".af-mobile-nav")) return;
	let t = document.documentElement.lang === "fa", n = [
		{
			selector: "button[data-view=\"dashboard\"]",
			label: t ? "میز کار" : "Home"
		},
		{
			selector: "button[data-mode=\"learn\"]",
			label: t ? "درس‌ها" : "Lessons"
		},
		{
			selector: "button[data-view=\"deck\"]",
			label: t ? "فلش‌کارت" : "Cards"
		},
		{
			selector: "button[data-mode=\"practice\"]",
			label: t ? "تمرین" : "Practice"
		}
	], r = document.createElement("nav");
	r.className = "af-mobile-nav", r.setAttribute("aria-label", t ? "دسترسی سریع موبایل" : "Mobile quick navigation");
	let i = n.map((t) => {
		let n = e.querySelector(t.selector);
		if (!n) return null;
		let i = document.createElement("button");
		i.type = "button", i.className = "af-mobile-tab", i.setAttribute("aria-label", t.label);
		let a = n.querySelector("svg");
		a && i.append(a.cloneNode(!0));
		let o = document.createElement("span");
		return o.textContent = t.label, i.append(o), i.addEventListener("click", () => n.click()), r.append(i), {
			original: n,
			button: i
		};
	}).filter((e) => e !== null);
	if (i.length !== n.length) return;
	document.body.append(r);
	let a = document.getElementById("af-guide-host"), o = matchMedia("(max-width:900px)"), s = () => {
		a && (o.matches ? r.append(a) : document.body.append(a));
	};
	o.addEventListener("change", s), s();
	let c = () => {
		let t = i.find(({ original: e }) => e.getAttribute("aria-current") === "page" || e.classList.contains("selected")), n = e.querySelector("button[aria-current=page],button.selected")?.dataset.view, r = !t && n ? [
			"twosided",
			"gallery",
			"sources"
		].includes(n) ? i[1] : ["risk", "prompt"].includes(n) ? i[3] : void 0 : void 0;
		for (let e of i) {
			let n = e === t || e === r;
			e.button.classList.toggle("selected", n), n ? e.button.setAttribute("aria-current", e === t ? "page" : "location") : e.button.removeAttribute("aria-current");
		}
	};
	new MutationObserver(c).observe(e, {
		subtree: !0,
		attributes: !0,
		attributeFilter: [
			"class",
			"aria-current",
			"aria-pressed"
		]
	}), c();
}();
var s = document.getElementById("af-search-voice"), c, l = !1;
async function u() {
	if (i && s) {
		if (i.hidden) c?.(), c = void 0;
		else if (!(c || l)) {
			l = !0;
			try {
				let e = await import("./chunks/mountChapterVoice-BFeyVcip.js");
				i.hidden || (c = e.mount(s));
			} catch {} finally {
				l = !1;
			}
		}
	}
}
i && s && (new MutationObserver(u).observe(i, {
	attributes: !0,
	attributeFilter: ["hidden"]
}), u());
