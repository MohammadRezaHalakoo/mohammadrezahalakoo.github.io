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
			(n === "risk-lab" ? await import("./chunks/mountRisk-CDIr0qu4.js") : n === "prompt-lab" ? await import("./chunks/mountPrompt-DW4vshVT.js") : await import("./chunks/mountTwoSided-B64a3htp.js")).mount(r), r.dataset.reactMounted = "true", e.add(n);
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
			window.AFViews = (await import("./chunks/viewBridge-B5QkdYdn.js")).views, window.AFViewRefresh?.();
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
			window.AFWorkspace = (await import("./chunks/workspaceBridge-D2kt4QeF.js")).renderWorkspace, window.AFWorkspaceRefresh?.();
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
	let a = await import("./chunks/mountMotion-C4XSpvBX.js");
	return !i() || !e.isConnected || e.closest("[hidden]") ? () => {} : a.mount(e, t, n, r);
}, function() {
	let e = document.documentElement.lang === "en" ? "en" : "fa", t = document.createElement("div");
	t.id = "af-guide-host", document.body.append(t);
	let n = document.createElement("button");
	n.type = "button", n.className = "af-guide-launcher guide-action", n.textContent = e === "en" ? "Site guide ✦" : "راهنمای سایت ✦", t.append(n), n.addEventListener("click", async () => {
		if (!n.disabled) {
			n.disabled = !0, n.setAttribute("aria-busy", "true");
			try {
				let e = await import("./chunks/mountGuide-CmQQ60wx.js");
				t.replaceChildren(), e.mountGuide(t);
			} catch {
				t.replaceChildren(n), n.disabled = !1, n.removeAttribute("aria-busy"), n.textContent = e === "en" ? "Site guide unavailable — retry" : "راهنما باز نشد؛ تلاش مجدد", n.focus();
			}
		}
	});
}();
