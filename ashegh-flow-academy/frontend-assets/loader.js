// src/main.ts
var e = /* @__PURE__ */ new Set(), t = /* @__PURE__ */ new Set();
for (let n of ["risk-lab", "prompt-lab"]) {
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
			(await import("./chunks/labs-CRLhK0EX.js")).mountLab(r, n), r.dataset.reactMounted = "true", e.add(n);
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
			window.AFViews = (await import("./chunks/viewBridge-DNdQP_WE.js")).views, window.AFViewRefresh?.();
		} catch (e) {
			console.error(e);
		} finally {
			n = !1;
		}
	}
}
for (let e of [
	"dashboard",
	"deck-view",
	"gallery-view"
]) {
	let t = document.getElementById(e);
	t && new MutationObserver(() => {
		t.hidden || r();
	}).observe(t, {
		attributes: !0,
		attributeFilter: ["hidden"]
	});
}
"requestIdleCallback" in window ? window.requestIdleCallback(() => void r(), { timeout: 1e3 }) : setTimeout(() => void r(), 300);
