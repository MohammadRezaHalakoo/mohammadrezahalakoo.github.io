import { a as e, i as t, n, t as r } from "./jsx-runtime-lYcfFNjY.js";
// .english-src/.common-voice/VoiceSearch.tsx
var i = n(), a = /* @__PURE__ */ e(t(), 1), o = r(), s = 8e3, c = 18e4, l = 2e4, u = 5e3, d = 18e4, f = (e) => {
	e.timer !== null && window.clearTimeout(e.timer), e.interval !== null && window.clearInterval(e.interval), e.deadline !== null && window.clearTimeout(e.deadline), e.timer = e.interval = e.deadline = null;
}, p = (e) => {
	e.stream?.getTracks().forEach((e) => e.stop()), e.stream = null;
};
function m(e) {
	let t = e.recorder;
	if (t) {
		if (t.onstop = null, t.ondataavailable = null, t.onerror = null, t.state !== "inactive") try {
			t.stop();
		} catch {}
		e.recorder = null;
	}
	p(e), e.chunks = [], f(e);
}
function h({ rtl: e, onTranscript: t, initialOpen: n = !1, panelId: r = "voice-search-panel" }) {
	let [i, h] = a.useState(n), [g, _] = a.useState("intro"), [v, y] = a.useState(0), [b, x] = a.useState(""), [S, C] = a.useState(""), [w, T] = a.useState(e ? "fa" : "en"), [E, D] = a.useState(!1), O = a.useRef(null), k = a.useRef(null), A = a.useRef(null), j = a.useRef(!1), M = a.useRef(null), N = a.useRef(null), P = a.useRef(0), F = a.useRef(e), I = a.useRef(t);
	I.current = t;
	let L = (t, n) => e ? n : t, R = (e) => N.current === e && e.id === P.current, z = () => {
		M.current !== null && window.clearTimeout(M.current), M.current = null;
	}, B = (e = !0) => {
		z(), A.current?.terminate(), A.current = null, j.current = !1, e && D(!1);
	}, V = () => {
		z(), A.current && j.current && (M.current = window.setTimeout(() => {
			N.current || B();
		}, c));
	}, H = (e = !1, t = !0) => {
		let n = N.current;
		N.current = null, P.current++, z(), n && m(n), e || n?.inference || !j.current ? B(t) : V();
	}, U = () => {
		H(), h(!1), _("intro"), x(""), C(""), O.current?.focus();
	}, W = (e, t, n = !1) => {
		R(e) && (N.current = null, P.current++, m(e), n || e.inference && !j.current ? B() : V(), _("error"), x(""), C(t));
	};
	a.useEffect(() => {
		let e = () => {
			H(!0), h(!1), _("intro"), x(""), C("");
		}, t = () => {
			document.visibilityState === "hidden" && e();
		};
		return document.addEventListener("visibilitychange", t), window.addEventListener("pagehide", e), () => {
			H(!0, !1), document.removeEventListener("visibilitychange", t), window.removeEventListener("pagehide", e);
		};
	}, []), a.useLayoutEffect(() => {
		i && k.current?.focus();
	}, [i]), a.useLayoutEffect(() => {
		if (!i) return;
		let e = k.current, t = document.activeElement;
		e && (t === document.body || t === O.current) && e.focus();
	}, [i, g]);
	let G = async (e) => {
		let t = new AudioContext();
		try {
			let n = await t.decodeAudioData(await e.arrayBuffer()), r = Math.min(Math.ceil(n.duration * 16e3), 128e3), i = new OfflineAudioContext(1, r, 16e3), a = i.createBufferSource();
			a.buffer = n, a.connect(i.destination), a.start();
			let o = await i.startRendering();
			return new Float32Array(o.getChannelData(0));
		} finally {
			await t.close();
		}
	}, K = async (e, t, n) => {
		try {
			let r = await G(e);
			if (!R(t)) {
				r.fill(0);
				return;
			}
			if (r.length < 1600 || !r.some((e) => Math.abs(e) > 1e-4)) {
				r.fill(0), W(t, L("No usable speech was recorded. Try again or type your search.", "صدای قابل استفاده‌ای ثبت نشد. دوباره امتحان کنید یا تایپ کنید."));
				return;
			}
			let i = j.current && !!A.current;
			_(i ? "transcribing" : "loading"), x(i ? "" : L("Checking local model files…", "بررسی فایل‌های مدل محلی…"));
			let a = A.current ?? new Worker(new URL(
				/* @vite-ignore */
				new URL("../assets/voice.worker-BlDCCcUG.js", import.meta.url).href,
				"" + import.meta.url
			), { type: "module" });
			A.current = a, t.inference = !0;
			let o = () => W(t, L("Local recognition could not start. Use text search or retry in a supported browser.", "تشخیص گفتار محلی آغاز نشد. جستجوی متنی همچنان فعال است."), !0);
			a.onerror = o, a.onmessageerror = o, a.onmessage = (e) => {
				if (!R(t)) return;
				let n = e.data;
				if (n.requestId === t.id) {
					if (n.type === "progress") {
						let e = String(n.file || "").split("/").pop();
						x((n.cached ? L("Cached", "حافظه مرورگر") : L("Downloading", "دریافت")) + ": " + e + " " + Math.round(Number(n.progress) || 0) + "%");
					} else if (n.type === "initializing") _("loading"), x(L("Initializing local speech engine (no audio upload)…", "آغاز موتور تشخیص محلی (بدون ارسال صدا)…"));
					else if (n.type === "transcribing") j.current = !0, D(!0), _("transcribing"), x("");
					else if (n.type === "complete") {
						let e = String(n.text || "").trim();
						if (t.inference = !1, j.current = !0, D(!0), !e) {
							W(t, L("No text was recognized. Try again or type.", "متنی تشخیص داده نشد. دوباره امتحان کنید یا تایپ کنید."));
							return;
						}
						N.current = null, m(t), a.onmessage = null, a.onerror = null, a.onmessageerror = null, h(!1), _("intro"), x(""), C(""), V(), I.current(e);
					} else n.type === "error" && W(t, L("Local model could not load or recognize this recording. Text search is available.", "مدل محلی آماده نشد یا صدا را تشخیص نداد. جستجوی متنی فعال است."), !0);
				}
			}, t.deadline = window.setTimeout(() => W(t, L("Local recognition timed out. Use text search or retry.", "تشخیص محلی طول کشید. جستجوی متنی را امتحان کنید."), !0), d), a.postMessage({
				audio: r,
				language: n,
				requestId: t.id
			}, [r.buffer]);
		} catch {
			R(t) && W(t, L("The recorded audio could not be decoded.", "رمزگشایی صدای ضبط‌شده ممکن نبود."), t.inference);
		}
	}, q = (e = N.current) => {
		if (e && R(e) && e.recorder?.state === "recording") {
			f(e), _("decoding"), e.deadline = window.setTimeout(() => W(e, L("Recording could not finish. Please retry.", "ضبط کامل نشد. دوباره امتحان کنید.")), u);
			try {
				e.recorder.stop();
			} catch {
				W(e, L("Recording could not finish. Please retry.", "ضبط کامل نشد. دوباره امتحان کنید."));
			}
		}
	}, J = async () => {
		H(), z();
		let e = {
			id: ++P.current,
			stream: null,
			recorder: null,
			chunks: [],
			timer: null,
			interval: null,
			deadline: null,
			inference: !1
		};
		N.current = e;
		let t = w;
		if (C(""), x(""), y(0), _("permission"), !window.isSecureContext || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder > "u" || typeof Worker > "u") W(e, L("Microphone search requires HTTPS or localhost and a supported browser.", "جستجوی صوتی به HTTPS یا localhost و مرورگر سازگار نیاز دارد."));
		else {
			e.deadline = window.setTimeout(() => W(e, L("Microphone permission timed out. Use text search or retry.", "زمان درخواست مجوز میکروفون پایان یافت. دوباره امتحان کنید.")), l);
			try {
				let n = await navigator.mediaDevices.getUserMedia({
					audio: {
						channelCount: 1,
						echoCancellation: !0,
						noiseSuppression: !0
					},
					video: !1
				});
				if (!R(e)) {
					n.getTracks().forEach((e) => e.stop());
					return;
				}
				f(e), e.stream = n;
				let r = new MediaRecorder(n);
				e.recorder = r, r.ondataavailable = (t) => {
					R(e) && t.data.size && e.chunks.push(t.data);
				}, r.onerror = () => W(e, L("Microphone recording failed.", "ضبط میکروفون ناموفق بود.")), r.onstop = () => {
					if (!R(e)) {
						p(e);
						return;
					}
					let n = new Blob(e.chunks, { type: r.mimeType });
					m(e), n.size ? (_("decoding"), K(n, e, t)) : W(e, L("No audio was recorded. Please retry.", "صدایی ضبط نشد. دوباره امتحان کنید."));
				}, r.start(), _("recording");
				let i = Date.now();
				e.interval = window.setInterval(() => {
					R(e) && y(Math.min(8, Math.floor((Date.now() - i) / 1e3)));
				}, 200), e.timer = window.setTimeout(() => q(e), s);
			} catch (t) {
				if (!R(e)) return;
				let n = t instanceof DOMException ? t.name : "";
				W(e, n === "NotAllowedError" ? L("Microphone permission denied. You can still type.", "اجازه میکروفون داده نشد. می‌توانید تایپ کنید.") : L("No usable microphone was found.", "میکروفون قابل استفاده پیدا نشد."));
			}
		}
	}, Y = () => {
		F.current !== e && (F.current = e, T(e ? "fa" : "en")), h(!0);
	};
	return /* @__PURE__ */ o.jsxs("div", {
		className: "voice-control",
		children: [/* @__PURE__ */ o.jsx("button", {
			ref: O,
			type: "button",
			className: "voice-mic",
			"aria-label": L("Voice search", "جستجوی صوتی"),
			"aria-expanded": i,
			"aria-controls": i ? r : void 0,
			onKeyDown: (e) => {
				i && e.key === "Escape" && (e.preventDefault(), U());
			},
			onClick: () => i ? U() : Y(),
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
		}), i && /* @__PURE__ */ o.jsxs("div", {
			ref: k,
			role: "dialog",
			tabIndex: -1,
			"aria-modal": "false",
			"aria-labelledby": `${r}-title`,
			id: r,
			className: "voice-search-panel",
			onKeyDown: (e) => {
				e.key === "Escape" && (e.preventDefault(), U());
			},
			children: [
				/* @__PURE__ */ o.jsx("h3", {
					id: `${r}-title`,
					children: L("Voice search", "جستجوی صوتی")
				}),
				g === "intro" && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
					/* @__PURE__ */ o.jsx("p", { children: L("Your voice stays on this device. Telegram TinyASR (FA/EN, ≈33 MB first use including runtime) downloads from this site only after you record; cached assets can be reused offline.", "صدا روی دستگاه شما پردازش می‌شود. مدل Telegram TinyASR (فارسی و انگلیسی، حدود ۳۳ مگابایت همراه با موتور اجرا در اولین استفاده) فقط پس از ضبط از همین سایت دریافت می‌شود و در صورت ذخیره مرورگر آفلاین هم قابل استفاده است.") }),
					/* @__PURE__ */ o.jsx("p", {
						role: "status",
						children: E ? L("Local model ready for another recording.", "مدل محلی برای ضبط مجدد آماده است.") : L("First use may require model preparation.", "اولین استفاده ممکن است نیاز به آماده‌سازی مدل داشته باشد.")
					}),
					/* @__PURE__ */ o.jsx("p", { children: L("Record up to 8 seconds. You can edit the recognized text before opening a result.", "حداکثر ۸ ثانیه ضبط کنید. متن تشخیص‌داده‌شده قابل اصلاح است.") })
				] }),
				(g === "intro" || g === "error") && /* @__PURE__ */ o.jsxs("label", {
					className: "voice-language",
					children: [L("Recognition language", "زبان تشخیص گفتار"), /* @__PURE__ */ o.jsxs("select", {
						value: w,
						onChange: (e) => T(e.target.value),
						children: [/* @__PURE__ */ o.jsx("option", {
							value: "fa",
							children: "فارسی"
						}), /* @__PURE__ */ o.jsx("option", {
							value: "en",
							children: "English"
						})]
					})]
				}),
				g === "permission" && /* @__PURE__ */ o.jsx("p", {
					role: "status",
					children: L("Allow microphone access to continue.", "برای ادامه دسترسی میکروفون را تأیید کنید.")
				}),
				g === "recording" && /* @__PURE__ */ o.jsxs("p", {
					role: "status",
					className: "voice-recording",
					children: [
						/* @__PURE__ */ o.jsx("span", { "aria-hidden": "true" }),
						" ",
						L("Recording", "در حال ضبط"),
						" ",
						v,
						"/8s"
					]
				}),
				g === "decoding" && /* @__PURE__ */ o.jsx("p", {
					role: "status",
					children: L("Finishing local recording…", "تکمیل ضبط محلی…")
				}),
				g === "loading" && /* @__PURE__ */ o.jsxs("p", {
					role: "status",
					children: [
						L("Preparing local model", "در حال آماده‌سازی مدل محلی"),
						" ",
						/* @__PURE__ */ o.jsx("span", {
							dir: "auto",
							children: b
						})
					]
				}),
				g === "transcribing" && /* @__PURE__ */ o.jsx("p", {
					role: "status",
					children: L("Recognizing locally…", "تشخیص گفتار روی دستگاه…")
				}),
				g === "error" && /* @__PURE__ */ o.jsx("p", {
					role: "alert",
					children: S
				}),
				/* @__PURE__ */ o.jsxs("div", {
					className: "voice-actions",
					children: [
						(g === "intro" || g === "error") && /* @__PURE__ */ o.jsx("button", {
							type: "button",
							className: "voice-primary",
							onClick: J,
							children: L("Start recording", "شروع ضبط")
						}),
						g === "recording" && /* @__PURE__ */ o.jsx("button", {
							type: "button",
							className: "voice-primary",
							onClick: () => q(),
							children: L("Stop", "پایان ضبط")
						}),
						/* @__PURE__ */ o.jsx("button", {
							type: "button",
							className: "voice-secondary",
							onClick: U,
							children: L("Cancel", "انصراف")
						})
					]
				})
			]
		})]
	});
}
// .english-src/mountChapterVoice.tsx
function g(e) {
	let t = i.createRoot(e), n = document.documentElement.lang === "fa";
	return t.render(/* @__PURE__ */ o.jsx(h, {
		rtl: n,
		panelId: "af-chapter-voice-panel",
		onTranscript: (e) => {
			let t = document.getElementById("search");
			t instanceof HTMLInputElement && (t.value = e, t.dispatchEvent(new Event("input", { bubbles: !0 })), t.focus());
		}
	})), () => t.unmount();
}
export { g as mount };
