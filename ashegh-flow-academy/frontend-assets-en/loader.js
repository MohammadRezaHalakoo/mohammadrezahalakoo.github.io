// .english-src/main.ts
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
		i.setAttribute("role", "status"), i.textContent = "Preparing learning tool…";
		let a = [...r.childNodes];
		r.replaceChildren(i);
		try {
			(n === "risk-lab" ? await import("./chunks/mountRisk-D-Grl7Ge.js") : n === "prompt-lab" ? await import("./chunks/mountPrompt-DYqo6xB6.js") : await import("./chunks/mountTwoSided-DsnWdJ6t.js")).mount(r), r.dataset.reactMounted = "true", e.add(n);
		} catch (e) {
			r.replaceChildren(...a);
			let t = document.createElement("p");
			t.setAttribute("role", "alert"), t.textContent = "Tool failed to load; reload the page.", r.prepend(t), console.error(e);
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
			window.AFViews = (await import("./chunks/viewBridge-Bk_FXP3x.js")).views, window.AFViewRefresh?.();
		} catch (e) {
			for (let e of ["deck-content", "gallery-content"]) {
				let t = document.getElementById(e);
				if (t) {
					let e = document.createElement("p");
					e.setAttribute("role", "alert"), e.textContent = "Learning view failed to load; reload the page.", t.replaceChildren(e);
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
			window.AFWorkspace = (await import("./chunks/workspaceBridge-D77xXx_9.js")).renderWorkspace, window.AFWorkspaceRefresh?.();
		} catch (e) {
			let t = document.getElementById("workspace");
			t && (t.textContent = "Lesson failed to load; reload the page."), console.error(e);
		} finally {
			a = !1;
		}
	}
}
i && (new MutationObserver(o).observe(i, {
	attributes: !0,
	attributeFilter: ["hidden"]
}), o()), window.AFMotionMount = async (e, t, n, r, i) => {
	let a = await import("./chunks/mountMotion-ErEqpaqD.js");
	return !i() || !e.isConnected || e.closest("[hidden]") ? () => {} : a.mount(e, t, n, r);
};
