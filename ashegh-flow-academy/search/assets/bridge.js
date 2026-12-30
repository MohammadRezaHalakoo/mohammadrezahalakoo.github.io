import { r as e, t } from "./chunks/search-index-DCA0PoAo.js";
// src/search-route.ts
var n = document.querySelector("#search"), r = document.querySelector("#af-chapter-disclosure"), i = document.querySelector(".af-chapter-disclosure .panel-head");
if (n && r && i) {
	let a = document.documentElement.lang === "en" ? "en" : "fa", o = () => document.body.dataset.theme === "dark" ? "dark" : "light";
	n.maxLength = 160;
	let s = document.createElement("button");
	s.type = "button", s.id = "af-search-submit", s.className = "af-search-submit", s.textContent = a === "fa" ? "همه نتایج ↗" : "All results ↗", s.hidden = !0, i.append(s);
	let c = () => {
		s.hidden = !t(n.value);
		let e = new URL(location.href);
		e.searchParams.has("q") && (t(n.value) ? e.searchParams.set("q", t(n.value)) : e.searchParams.delete("q"), history.replaceState(null, "", e));
	}, l = () => {
		if (!t(n.value)) return;
		let r = e(n.value, a, o()), i = new URL(location.href);
		i.searchParams.delete("chapter"), i.searchParams.set("q", r.get("q")), i.searchParams.set("theme", o()), history.replaceState(null, "", i), location.assign(new URL("search/?" + r, location.href).href);
	};
	n.addEventListener("input", c), n.addEventListener("keydown", (e) => {
		e.key === "Enter" && (e.preventDefault(), l());
	}), s.addEventListener("click", l);
	let u = !1, d = () => {
		let e = new URLSearchParams(location.search), i = e.get("theme");
		(i === "light" || i === "dark") && o() !== i && document.getElementById("theme")?.click();
		let a = e.get("chapter"), s = t(e.get("q") || "");
		a && /^(?:[1-9]|1[0-2])$/.test(a) ? (document.querySelector("#app-rail [data-mode=\"learn\"]")?.click(), n.value = "", n.dispatchEvent(new Event("input", { bubbles: !0 })), document.querySelector("#chapters [data-ch=\"" + a + "\"]")?.click(), r.open = !1, requestAnimationFrame(() => document.getElementById("workspace")?.focus({ preventScroll: !0 }))) : s && (document.querySelector("#app-rail [data-mode=\"learn\"]")?.click(), r.open = !0, n.value = s, n.dispatchEvent(new Event("input", { bubbles: !0 }))), c(), u = !0;
	};
	d(), window.addEventListener("pageshow", (e) => {
		(e.persisted || !u) && d();
	}), document.addEventListener("click", (e) => {
		if (!e.isTrusted || !(e.target instanceof Element)) return;
		let t = new URL(location.href);
		e.target.closest("#theme") ? (t.searchParams.set("theme", o()), history.replaceState(null, "", t)) : e.target.closest("[data-mode],[data-view],[data-ch],[data-open-ch],[data-af-quick]") && (t.searchParams.has("chapter") || t.searchParams.has("q")) && (t.searchParams.delete("chapter"), t.searchParams.delete("q"), history.replaceState(null, "", t));
	});
}
