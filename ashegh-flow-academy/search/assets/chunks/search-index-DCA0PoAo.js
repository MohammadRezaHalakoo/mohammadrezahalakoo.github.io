// src/search-index.ts
var e = (e) => e.trim().slice(0, 160), t = (t, n) => {
	let r = e(n).toLowerCase();
	return r ? t.filter((e) => (e.title + " " + e.en + " " + e.sub.join(" ")).toLowerCase().includes(r)) : [];
}, n = (t, n, r) => new URLSearchParams({
	q: e(t),
	lang: n,
	theme: r
});
function r(e) {
	return !e || typeof e != "object" ? !1 : ["fa", "en"].every((t) => {
		let n = e[t];
		return Array.isArray(n) && n.length === 12 && n.every((e, t) => e.id === t + 1 && typeof e.title == "string" && typeof e.en == "string" && Array.isArray(e.sub) && e.sub.length === 3 && e.sub.every((e) => typeof e == "string"));
	});
}
export { r as i, t as n, n as r, e as t };
