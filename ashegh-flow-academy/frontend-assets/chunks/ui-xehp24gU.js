import { a as e, i as t, t as n } from "./jsx-runtime-lYcfFNjY.js";
// ../../../trade-erp-voice-release-20261229/ashegh-flow-academy/frontend/node_modules/@radix-ui/react-compose-refs/dist/index.mjs
var r = /* @__PURE__ */ e(t(), 1), i = Object.defineProperty, a = (e, t) => i(e, "name", {
	value: t,
	configurable: !0
});
function o(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
a(o, "setRef");
function s(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = o(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : o(e[t], null);
			}
		};
	};
}
a(s, "composeRefs");
function c(...e) {
	return r.useCallback(s(...e), e);
}
a(c, "useComposedRefs");
// ../../../trade-erp-voice-release-20261229/ashegh-flow-academy/frontend/node_modules/@radix-ui/utils/dist/aria.mjs
var l = Object.defineProperty;
function u(...e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) if (typeof n == "string") for (let e of n.trim().split(/\s+/)) e && t.add(e);
	return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
((e, t) => l(e, "name", {
	value: t,
	configurable: !0
}))(u, "concatAriaDescribedby");
// ../../../trade-erp-voice-release-20261229/ashegh-flow-academy/frontend/node_modules/@radix-ui/utils/dist/type-checking.mjs
var d = Object.defineProperty, f = (e, t) => d(e, "name", {
	value: t,
	configurable: !0
});
f(function(e) {
	return !(!e || {}.toString.call(e) !== "[object Function]");
}, "isFunction");
function p(e) {
	return typeof e == "object" && !!e && "then" in e;
}
f(p, "isPromiseLike");
// ../../../trade-erp-voice-release-20261229/ashegh-flow-academy/frontend/node_modules/@radix-ui/utils/dist/react.mjs
var m = Object.defineProperty, h = (e, t) => m(e, "name", {
	value: t,
	configurable: !0
}), g = r.use, _ = Symbol.for("react.lazy");
function v(e) {
	return typeof e == "object" && !!e && "$$typeof" in e && e.$$typeof === _ && "_payload" in e && p(e._payload);
}
h(v, "isLazyComponent"), h(function(e) {
	return (t) => t.pointerType === "mouse" ? e(t) : void 0;
}, "whenMouse");
function y(e) {
	let t = e;
	for (; v(t) && typeof g == "function";) t = g(t._payload);
	return t;
}
h(y, "useUnwrappedLazy");
// ../../../trade-erp-voice-release-20261229/ashegh-flow-academy/frontend/node_modules/@radix-ui/react-slot/dist/index.mjs
var b = Object.defineProperty, x = (e, t) => b(e, "name", {
	value: t,
	configurable: !0
}), S = r.use;
// @__NO_SIDE_EFFECTS__
function C(e) {
	let t = r.forwardRef((t, n) => {
		let { children: i, ...a } = t, o = null, s = !1, l = [];
		i = y(i), r.Children.forEach(i, (e) => {
			if (k(e)) {
				s = !0;
				let t = e, n = "child" in t.props ? t.props.child : t.props.children;
				for (; v(n) && typeof S == "function";) n = S(n._payload);
				o = E(t, n), l.push(o?.props?.children);
			} else l.push(e);
		}), o ? o = r.cloneElement(o, void 0, l) : !s && r.Children.count(i) === 1 && r.isValidElement(i) && (o = i);
		let u = o ? O(o) : void 0, d = c(n, u);
		if (!o) {
			if (i || i === 0) throw Error(s ? j(e) : A(e));
			return i;
		}
		let f = D(a, o.props ?? {});
		return o.type !== r.Fragment && (f.ref = n ? d : u), r.cloneElement(o, f);
	});
	return t.displayName = `${e}.Slot`, t;
}
x(C, "createSlot");
var w = /* @__PURE__ */ C("Slot"), T = Symbol.for("radix.slottable");
x(/* @__NO_SIDE_EFFECTS__ */ function(e) {
	let t = /* @__PURE__ */ x((e) => "child" in e ? e.children(e.child) : e.children, "Slottable");
	return t.displayName = `${e}.Slottable`, t.__radixId = T, t;
}, "createSlottable");
var E = /* @__PURE__ */ x((e, t) => "child" in e.props ? r.isValidElement(t) ? r.cloneElement(t, void 0, e.props.children(t.props.children)) : null : r.isValidElement(t) ? t : null, "getSlottableElementFromSlottable");
function D(e, t) {
	let n = { ...t };
	for (let r in t) {
		let i = e[r], a = t[r];
		/^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
			let t = a(...e);
			return i(...e), t;
		} : i && (n[r] = i) : r === "style" ? n[r] = {
			...i,
			...a
		} : r === "className" ? n[r] = [i, a].filter(Boolean).join(" ") : r === "aria-describedby" && (n[r] = u(a, i));
	}
	return {
		...e,
		...n
	};
}
x(D, "mergeProps");
function O(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, (n = t && "isReactWarning" in t && t.isReactWarning) ? e.props.ref : e.props.ref || e.ref);
}
x(O, "getElementRef");
function k(e) {
	return r.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === T;
}
x(k, "isSlottable");
var A = /* @__PURE__ */ x((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), j = /* @__PURE__ */ x((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), M = n();
function N({ className: e = "", asChild: t = !1, ...n }) {
	return /* @__PURE__ */ M.jsx(t ? w : "button", {
		className: "af-button focus-visible:outline-2 focus-visible:outline-offset-2 " + e,
		...n
	});
}
export { N as t };
