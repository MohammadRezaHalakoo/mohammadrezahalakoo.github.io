import { a as e, i as t, n, t as r } from "./jsx-runtime-lYcfFNjY.js";
// .english-src/.common-voice/VoiceSearch.tsx
var i = n(), a = /* @__PURE__ */ e(t(), 1), o = r(), s = 48e3, c = 48e4, l = 18e4, u = 2e4, d = 5e3, f = 18e4, p = (e) => {
	e.timer !== null && window.clearTimeout(e.timer), e.interval !== null && window.clearInterval(e.interval), e.deadline !== null && window.clearTimeout(e.deadline), e.timer = e.interval = e.deadline = null;
}, m = (e) => {
	e.stream?.getTracks().forEach((e) => e.stop()), e.stream = null;
};
function h(e) {
	if (e.node) {
		e.node.port.onmessage = null;
		try {
			e.node.disconnect();
		} catch {}
	}
	try {
		e.source?.disconnect();
	} catch {}
	try {
		e.gain?.disconnect();
	} catch {}
	e.node = e.source = e.gain = null, e.ctx?.close().catch(() => {}), e.ctx = null, m(e), e.queue.forEach((e) => e.fill(0)), e.queue = [], p(e);
}
function g({ rtl: e, onTranscript: t, initialOpen: n = !1, panelId: r = "voice-search-panel", maxRecordSeconds: i = 120, onInterimTranscript: g }) {
	let [_, v] = a.useState(n), [y, b] = a.useState("intro"), [x, S] = a.useState(0), [C, w] = a.useState(""), [ee, T] = a.useState(""), [E, D] = a.useState(e ? "fa" : "en"), [te, O] = a.useState(!1), [k, A] = a.useState(""), [j, M] = a.useState(0), N = Math.max(10, Math.min(120, Math.floor(i || 120))), P = a.useRef(g);
	P.current = g;
	let F = a.useRef(null), I = a.useRef(null), L = a.useRef(null), R = a.useRef(!1), z = a.useRef(null), B = a.useRef(null), V = a.useRef(0), H = a.useRef(e), U = a.useRef(t);
	U.current = t;
	let W = (t, n) => e ? n : t, G = (e) => B.current === e && e.id === V.current, K = () => {
		z.current !== null && window.clearTimeout(z.current), z.current = null;
	}, q = (e = !0) => {
		K(), L.current?.terminate(), L.current = null, R.current = !1, e && O(!1);
	}, J = () => {
		K(), L.current && R.current && (z.current = window.setTimeout(() => {
			B.current || q();
		}, l));
	}, Y = (e = !1, t = !0) => {
		let n = B.current;
		B.current = null, V.current++, K(), n && (h(n), P.current?.(null)), e || n?.inference || !R.current ? q(t) : J();
	}, X = () => {
		Y(), v(!1), b("intro"), w(""), T(""), A(""), F.current?.focus();
	}, Z = (e, t, n = !1) => {
		G(e) && (B.current = null, V.current++, h(e), P.current?.(null), n || e.inference ? q() : J(), b("error"), w(""), T(t));
	};
	a.useEffect(() => {
		let e = () => {
			Y(!0), v(!1), b("intro"), w(""), T("");
		}, t = () => {
			document.visibilityState === "hidden" && e();
		};
		return document.addEventListener("visibilitychange", t), window.addEventListener("pagehide", e), () => {
			Y(!0, !1), document.removeEventListener("visibilitychange", t), window.removeEventListener("pagehide", e);
		};
	}, []), a.useLayoutEffect(() => {
		_ && I.current?.focus();
	}, [_]), a.useLayoutEffect(() => {
		if (!_) return;
		let e = I.current, t = document.activeElement;
		e && (t === document.body || t === F.current) && e.focus();
	}, [_, y]);
	let Q = (e) => {
		if (!G(e) || e.pending || !e.inference) return;
		let t = L.current;
		if (!t) {
			Z(e, W("Recognition unavailable.", "تشخیص گفتار در دسترس نیست."), !0);
			return;
		}
		let n = e.queue.shift();
		M(Math.ceil(e.queue.reduce((e, t) => e + t.length, 0) / 16e3)), n ? (e.pending = !0, t.postMessage({
			type: "audio",
			requestId: e.id,
			audio: n
		}, [n.buffer])) : e.stopping && e.flushed && (e.flushed = !1, t.postMessage({
			type: "stop",
			requestId: e.id
		}));
	}, $ = (e = B.current) => {
		if (e && G(e) && !e.stopping && e.node && e.inference) {
			e.stopping = !0, p(e), b("transcribing"), w(""), e.deadline = window.setTimeout(() => Z(e, W("Final recognition timed out.", "تشخیص نهایی طول کشید."), !0), f);
			try {
				e.source?.disconnect(), m(e), e.node.port.postMessage({ type: "flush" });
			} catch {
				Z(e, W("Recording could not finish.", "ضبط کامل نشد."), !0);
			}
		}
	}, ne = async () => {
		Y(), K();
		let e = {
			id: ++V.current,
			stream: null,
			ctx: null,
			node: null,
			source: null,
			gain: null,
			queue: [],
			pending: !1,
			flushed: !1,
			stopping: !1,
			silence: 0,
			samples: 0,
			timer: null,
			interval: null,
			deadline: null,
			inference: !1
		};
		B.current = e;
		let t = E;
		if (T(""), w(""), S(0), A(""), M(0), b("permission"), !window.isSecureContext || !navigator.mediaDevices?.getUserMedia || typeof AudioWorkletNode > "u" || typeof Worker > "u") Z(e, W("Streaming needs HTTPS or localhost and a supported browser.", "تشخیص پیوسته به HTTPS یا localhost و مرورگر سازگار نیاز دارد."));
		else {
			e.deadline = window.setTimeout(() => Z(e, W("Microphone permission timed out.", "زمان درخواست میکروفون پایان یافت.")), u);
			try {
				if (e.ctx = new AudioContext(), e.ctx.sampleRate < 16e3) throw Error("UNSUPPORTED_SAMPLE_RATE");
				if (await e.ctx.resume(), !G(e)) return;
				let n = await navigator.mediaDevices.getUserMedia({
					audio: {
						channelCount: 1,
						echoCancellation: !0,
						noiseSuppression: !0
					},
					video: !1
				});
				if (!G(e)) {
					n.getTracks().forEach((e) => e.stop());
					return;
				}
				if (p(e), e.stream = n, await e.ctx.audioWorklet.addModule(new URL("data:text/javascript;base64,Ly8gT3JpZ2luYWwgYm91bmRlZCBzdHJlYW1pbmcgMTYga0h6IFBDTSBjYXB0dXJlLiBObyBuZXR3b3JrIG9yIHN0b3JhZ2UuCmNsYXNzIEhhbGFrb29QQ00gZXh0ZW5kcyBBdWRpb1dvcmtsZXRQcm9jZXNzb3IgewogY29uc3RydWN0b3IoKXtzdXBlcigpO3RoaXMud2VpZ2h0PTA7dGhpcy5zdW09MDt0aGlzLm91dD1bXTt0aGlzLmNsb3NlZD1mYWxzZTt0aGlzLnBvcnQub25tZXNzYWdlPWU9PntpZihlLmRhdGE/LnR5cGU9PT0nZmx1c2gnJiYhdGhpcy5jbG9zZWQpe3RoaXMuY2xvc2VkPXRydWU7dGhpcy5mbHVzaCgpO3RoaXMucG9ydC5wb3N0TWVzc2FnZSh7dHlwZTonZmx1c2hlZCd9KX19fQogZmx1c2goKXtpZih0aGlzLm91dC5sZW5ndGgpe2NvbnN0IGF1ZGlvPUZsb2F0MzJBcnJheS5mcm9tKHRoaXMub3V0KTt0aGlzLm91dD1bXTt0aGlzLnBvcnQucG9zdE1lc3NhZ2Uoe3R5cGU6J3BjbScsYXVkaW99LFthdWRpby5idWZmZXJdKX19CiBwcm9jZXNzKGlucHV0cyl7aWYodGhpcy5jbG9zZWQpcmV0dXJuIHRydWU7Y29uc3QgY2hhbm5lbHM9aW5wdXRzWzBdO2lmKCFjaGFubmVscz8ubGVuZ3RoKXJldHVybiB0cnVlO2NvbnN0IHJhdGlvPTE2MDAwL3NhbXBsZVJhdGUsbj1jaGFubmVsc1swXS5sZW5ndGg7Zm9yKGxldCBpPTA7aTxuO2krKyl7bGV0IHg9MDtmb3IoY29uc3QgYyBvZiBjaGFubmVscyl4Kz1jW2ldL2NoYW5uZWxzLmxlbmd0aDtsZXQgbGVmdD1yYXRpbzt3aGlsZShsZWZ0PjFlLTEwKXtjb25zdCB1c2U9TWF0aC5taW4obGVmdCwxLXRoaXMud2VpZ2h0KTt0aGlzLnN1bSs9eCp1c2U7dGhpcy53ZWlnaHQrPXVzZTtsZWZ0LT11c2U7aWYodGhpcy53ZWlnaHQ+PTEtMWUtMTApe3RoaXMub3V0LnB1c2godGhpcy5zdW0pO3RoaXMuc3VtPTA7dGhpcy53ZWlnaHQ9MDtpZih0aGlzLm91dC5sZW5ndGg+PTMyMDApdGhpcy5mbHVzaCgpfX19cmV0dXJuIHRydWV9Cn0KcmVnaXN0ZXJQcm9jZXNzb3IoJ2hhbGFrb28tbG9jYWwtcGNtJyxIYWxha29vUENNKTsK", "" + import.meta.url).href), !G(e)) return;
				let r = e.ctx, i = new AudioWorkletNode(r, "halakoo-local-pcm", {
					numberOfInputs: 1,
					numberOfOutputs: 1,
					outputChannelCount: [1]
				});
				e.node = i, e.source = r.createMediaStreamSource(n), e.gain = r.createGain(), e.gain.gain.value = 0, i.connect(e.gain).connect(r.destination), i.port.onmessage = (t) => {
					if (!G(e)) return;
					if (t.data?.type === "flushed") {
						e.flushed = !0, Q(e);
						return;
					}
					let n = t.data?.audio;
					if (!(n instanceof Float32Array) || !n.length) return;
					if (!e.inference) {
						n.fill(0);
						return;
					}
					let r = 16e3 * N - e.samples;
					if (r <= 0) {
						n.fill(0);
						return;
					}
					let i = n.length > r ? n.slice(0, r) : n;
					i !== n && n.fill(0), e.samples += i.length;
					let a = Math.sqrt(i.reduce((e, t) => e + t * t, 0) / i.length);
					e.silence = a < .015 ? e.silence + i.length : 0, e.queue.push(i), M(Math.ceil(e.queue.reduce((e, t) => e + t.length, 0) / 16e3)), e.queue.reduce((e, t) => e + t.length, 0) > c ? Z(e, W("Your device cannot keep up with local real-time recognition.", "دستگاه از سرعت تشخیص پیوسته عقب ماند."), !0) : (S(Math.floor(e.samples / 16e3)), Q(e), !e.stopping && (e.silence >= s || e.samples >= 16e3 * N) && $(e));
				};
				let a = L.current ?? new Worker(new URL(
					/* @vite-ignore */
					new URL("../assets/voice.worker-C2TL3W5q.js", import.meta.url).href,
					"" + import.meta.url
				), { type: "module" });
				L.current = a, e.inference = !0, b(R.current ? "transcribing" : "loading");
				let o = () => Z(e, W("Local streaming could not start.", "تشخیص گفتار محلی آغاز نشد."), !0);
				a.onerror = o, a.onmessageerror = o, a.onmessage = (n) => {
					if (!G(e) || n.data?.requestId !== e.id) return;
					let r = n.data;
					if (r.type === "progress") {
						let e = String(r.file || "").split("/").pop();
						w((r.cached ? W("Cached", "حافظه مرورگر") : W("Downloading", "دریافت")) + ": " + e + " " + Math.round(Number(r.progress) || 0) + "%");
					} else if (r.type === "initializing") b("loading"), w(W("Initializing local speech engine…", "آغاز موتور تشخیص محلی…"));
					else if (r.type === "prepared") R.current = !0, O(!0), p(e), e.deadline = window.setTimeout(o, d), a.postMessage({
						type: "start",
						requestId: e.id,
						language: t
					});
					else if (r.type === "started") {
						p(e), b("recording"), w(""), e.source.connect(i), e.timer = window.setTimeout(() => $(e), N * 1e3);
						let t = 0;
						e.interval = window.setInterval(() => {
							G(e) && !e.stopping && (e.samples === t && $(e), t = e.samples);
						}, 3500);
					} else if (r.type === "audio-ack") e.pending = !1, Q(e);
					else if (r.type === "interim") {
						let e = String(r.text || "");
						A(e), P.current?.(e);
					} else if (r.type === "complete") {
						let t = String(r.text || "").trim();
						if (e.inference = !1, R.current = !0, O(!0), !t) {
							Z(e, W("No text was recognized. Try again or type.", "متنی تشخیص داده نشد. دوباره امتحان کنید."));
							return;
						}
						B.current = null, h(e), a.onmessage = null, a.onerror = null, a.onmessageerror = null, v(!1), b("intro"), w(""), T(""), A(""), J(), U.current(t);
					} else r.type === "error" && o();
				}, e.deadline = window.setTimeout(o, f), a.postMessage({
					type: "prepare",
					requestId: e.id
				});
			} catch (t) {
				if (!G(e)) return;
				let n = t instanceof DOMException ? t.name : "";
				Z(e, n === "NotAllowedError" ? W("Microphone permission denied. You can still type.", "اجازه میکروفون داده نشد. می‌توانید تایپ کنید.") : W("No usable microphone or streaming runtime found.", "میکروفون یا موتور پیوسته قابل استفاده پیدا نشد."), e.inference);
			}
		}
	}, re = () => {
		H.current !== e && (H.current = e, D(e ? "fa" : "en")), v(!0);
	};
	return /* @__PURE__ */ o.jsxs("div", {
		className: "voice-control",
		children: [/* @__PURE__ */ o.jsx("button", {
			ref: F,
			type: "button",
			className: "voice-mic",
			"aria-label": W("Voice search", "جستجوی صوتی"),
			"aria-expanded": _,
			"aria-controls": _ ? r : void 0,
			onKeyDown: (e) => {
				_ && e.key === "Escape" && (e.preventDefault(), X());
			},
			onClick: () => _ ? X() : re(),
			children: /* @__PURE__ */ o.jsxs("svg", {
				width: "24",
				height: "24",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.7",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ o.jsx("rect", {
					x: "9",
					y: "3",
					width: "6",
					height: "12",
					rx: "3"
				}), /* @__PURE__ */ o.jsx("path", { d: "M5 11v1a7 7 0 0 0 14 0v-1M12 19v3m-4 0h8" })]
			})
		}), _ && /* @__PURE__ */ o.jsxs("div", {
			ref: I,
			role: "dialog",
			tabIndex: -1,
			"aria-modal": "false",
			"aria-labelledby": `${r}-title`,
			id: r,
			className: "voice-search-panel",
			onKeyDown: (e) => {
				e.key === "Escape" && (e.preventDefault(), X());
			},
			children: [
				/* @__PURE__ */ o.jsx("h3", {
					id: `${r}-title`,
					children: W("Voice search", "جستجوی صوتی")
				}),
				y === "intro" && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
					/* @__PURE__ */ o.jsx("p", { children: W("Your voice stays on this device. Telegram TinyASR (FA/EN, ≈33 MB first use including runtime) downloads from this site after you start; cached assets can be reused offline.", "صدا روی دستگاه شما پردازش می‌شود. مدل Telegram TinyASR (فارسی و انگلیسی، حدود ۳۳ مگابایت همراه با موتور اجرا در اولین استفاده) پس از شروع از همین سایت دریافت می‌شود و در صورت ذخیره مرورگر آفلاین هم قابل استفاده است.") }),
					/* @__PURE__ */ o.jsx("p", {
						role: "status",
						children: te ? W("Local model ready for another recording.", "مدل محلی برای ضبط مجدد آماده است.") : W("First use may require model preparation.", "اولین استفاده ممکن است نیاز به آماده‌سازی مدل داشته باشد.")
					}),
					/* @__PURE__ */ o.jsx("p", { children: W("Record up to " + N + " seconds; automatic stop after 3 seconds of low audio energy.", "تا " + N + " ثانیه ضبط؛ توقف خودکار با ۳ ثانیه صدای کم.") })
				] }),
				(y === "intro" || y === "error") && /* @__PURE__ */ o.jsxs("label", {
					className: "voice-language",
					children: [W("Recognition language", "زبان تشخیص گفتار"), /* @__PURE__ */ o.jsxs("select", {
						value: E,
						onChange: (e) => D(e.target.value),
						children: [/* @__PURE__ */ o.jsx("option", {
							value: "fa",
							children: "فارسی"
						}), /* @__PURE__ */ o.jsx("option", {
							value: "en",
							children: "English"
						})]
					})]
				}),
				y === "permission" && /* @__PURE__ */ o.jsx("p", {
					role: "status",
					children: W("Allow microphone access to continue.", "برای ادامه دسترسی میکروفون را تأیید کنید.")
				}),
				y === "recording" && /* @__PURE__ */ o.jsxs("p", {
					role: "status",
					className: "voice-recording",
					children: [
						/* @__PURE__ */ o.jsx("span", { "aria-hidden": "true" }),
						" ",
						W("Recording", "در حال ضبط"),
						" ",
						x,
						"/",
						N,
						"s",
						j > 5 && /* @__PURE__ */ o.jsxs("small", { children: [
							" · ",
							W("Local processing backlog", "صف پردازش محلی"),
							" ",
							j,
							"s"
						] })
					]
				}),
				y === "decoding" && /* @__PURE__ */ o.jsx("p", {
					role: "status",
					children: W("Finishing local recording…", "تکمیل ضبط محلی…")
				}),
				y === "loading" && /* @__PURE__ */ o.jsxs("p", {
					role: "status",
					children: [
						W("Preparing local model", "در حال آماده‌سازی مدل محلی"),
						" ",
						/* @__PURE__ */ o.jsx("span", {
							dir: "auto",
							children: C
						})
					]
				}),
				y === "transcribing" && /* @__PURE__ */ o.jsx("p", {
					role: "status",
					children: W("Recognizing locally…", "تشخیص گفتار روی دستگاه…")
				}),
				(y === "recording" || y === "transcribing") && k && /* @__PURE__ */ o.jsx("p", {
					className: "voice-interim",
					role: "status",
					dir: "auto",
					children: k
				}),
				y === "error" && /* @__PURE__ */ o.jsx("p", {
					role: "alert",
					children: ee
				}),
				/* @__PURE__ */ o.jsxs("div", {
					className: "voice-actions",
					children: [
						(y === "intro" || y === "error") && /* @__PURE__ */ o.jsx("button", {
							type: "button",
							className: "voice-primary",
							onClick: ne,
							children: W("Start recording", "شروع ضبط")
						}),
						y === "recording" && /* @__PURE__ */ o.jsx("button", {
							type: "button",
							className: "voice-primary",
							onClick: () => $(),
							children: W("Stop", "پایان ضبط")
						}),
						/* @__PURE__ */ o.jsx("button", {
							type: "button",
							className: "voice-secondary",
							onClick: X,
							children: W("Cancel", "انصراف")
						})
					]
				})
			]
		})]
	});
}
// .english-src/mountChapterVoice.tsx
function _(e) {
	let t = i.createRoot(e), n = document.documentElement.lang === "fa", r = null, a = null, s = () => document.getElementById("search"), c = (e) => {
		let t = s();
		t && (t.value = e, t.dispatchEvent(new Event("input", { bubbles: !0 })));
	};
	return t.render(/* @__PURE__ */ o.jsx(g, {
		rtl: n,
		panelId: "af-chapter-voice-panel",
		onInterimTranscript: (e) => {
			let t = s();
			t && (e === null ? (r !== null && t.value === a && c(r), r = a = null) : e.trim() && ((r === null || t.value !== a) && (r = t.value), a = e, c(e)));
		},
		onTranscript: (e) => {
			r = a = null, c(e), s()?.focus();
		}
	})), () => t.unmount();
}
export { _ as mount };
