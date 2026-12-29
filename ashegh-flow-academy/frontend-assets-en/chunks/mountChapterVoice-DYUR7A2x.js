import { a as e, i as t, n, t as r } from "./jsx-runtime-lYcfFNjY.js";
// .english-src/.common-voice/VoiceSearch.tsx
var i = n(), a = /* @__PURE__ */ e(t(), 1), o = r(), s = 8e3;
function c({ rtl: e, onTranscript: t, initialOpen: n = !1, panelId: r = "voice-search-panel" }) {
	let [i, c] = a.useState(n), [l, u] = a.useState("intro"), [d, f] = a.useState(0), [p, m] = a.useState(""), [h, g] = a.useState(""), [_, v] = a.useState(e ? "fa" : "en"), y = a.useRef(null), b = a.useRef([]), x = a.useRef(null), S = a.useRef(null), C = a.useRef(null), w = a.useRef(null), T = a.useRef(null), E = a.useRef(null), D = a.useRef(null), O = a.useRef(null), k = a.useRef(0), A = (t, n) => e ? n : t, j = () => {
		E.current !== null && window.clearTimeout(E.current), D.current !== null && window.clearInterval(D.current), O.current !== null && window.clearTimeout(O.current), E.current = D.current = O.current = null;
	}, M = () => {
		w.current?.getTracks().forEach((e) => e.stop()), w.current = null;
	}, N = (e = !0) => {
		k.current++, j(), y.current !== null && (window.clearTimeout(y.current), y.current = null), b.current = [], C.current && C.current.state !== "inactive" && (C.current.onstop = null, C.current.ondataavailable = null, C.current.stop()), C.current = null, M(), e && (T.current?.terminate(), T.current = null);
	}, P = () => {
		N(), c(!1), u("intro"), m(""), g(""), x.current?.focus();
	}, F = (e) => {
		N(), u("error"), g(e);
	};
	a.useEffect(() => {
		let e = () => {
			document.visibilityState === "hidden" && (N(), c(!1), u("intro"));
		};
		document.addEventListener("visibilitychange", e);
		let t = () => {
			N(), c(!1), u("intro"), m(""), g("");
		};
		return window.addEventListener("pagehide", t), () => {
			N(), document.removeEventListener("visibilitychange", e), window.removeEventListener("pagehide", t);
		};
	}, []), a.useLayoutEffect(() => {
		i && S.current?.focus();
	}, [i]), a.useLayoutEffect(() => {
		if (!i) return;
		let e = S.current, t = document.activeElement;
		e && (t === document.body || t === x.current) && e.focus();
	}, [i, l]);
	let I = async (e) => {
		let t = new AudioContext();
		try {
			let n = await t.decodeAudioData(await e.arrayBuffer()), r = Math.min(Math.ceil(n.duration * 16e3), 128e3), i = new OfflineAudioContext(1, r, 16e3), a = i.createBufferSource();
			a.buffer = n, a.connect(i.destination), a.start();
			let o = await i.startRendering();
			return new Float32Array(o.getChannelData(0));
		} finally {
			await t.close();
		}
	}, L = async (e, n) => {
		try {
			let r = await I(e);
			if (n !== k.current) {
				r.fill(0);
				return;
			}
			if (r.length < 1600 || !r.some((e) => Math.abs(e) > 1e-4)) {
				r.fill(0), F(A("No usable speech was recorded. Try again or type your search.", "صدای قابل استفاده‌ای ثبت نشد. دوباره امتحان کنید یا تایپ کنید."));
				return;
			}
			u("loading"), m(A("Preparing the local model…", "آماده‌سازی مدل محلی…"));
			let i = T.current ?? new Worker(new URL(
				/* @vite-ignore */
				new URL("../assets/voice.worker-Bpgop5N8.js", import.meta.url).href,
				"" + import.meta.url
			), { type: "module" });
			T.current = i, i.onerror = () => F(A("Local recognition could not start. Use text search or retry in a supported browser.", "تشخیص گفتار محلی آغاز نشد. جستجوی متنی همچنان فعال است.")), i.onmessage = (e) => {
				if (n !== k.current) return;
				let r = e.data;
				if (r.type === "progress") {
					let e = String(r.file || "").split("/").pop();
					m(`${e} ${Math.round(Number(r.progress) || 0)}%`);
				} else if (r.type === "transcribing") u("transcribing"), m("");
				else if (r.type === "complete") {
					O.current !== null && window.clearTimeout(O.current), O.current = null;
					let e = String(r.text || "").trim();
					if (!e) {
						F(A("No text was recognized. Try again or type.", "متنی تشخیص داده نشد. دوباره امتحان کنید یا تایپ کنید."));
						return;
					}
					t(e), c(!1), u("intro"), m(""), y.current = window.setTimeout(() => {
						T.current?.terminate(), T.current = null, y.current = null;
					}, 3e4);
				} else r.type === "error" && F(A("Local model could not load or recognize this recording. Text search is available.", "مدل محلی آماده نشد یا صدا را تشخیص نداد. جستجوی متنی فعال است."));
			}, O.current = window.setTimeout(() => F(A("Model preparation timed out. Use text search or retry.", "آماده‌سازی مدل طول کشید. جستجوی متنی را امتحان کنید.")), 18e4), i.postMessage({
				audio: r,
				language: _
			}, [r.buffer]);
		} catch {
			if (n !== k.current) return;
			F(A("The recorded audio could not be decoded.", "رمزگشایی صدای ضبط‌شده ممکن نبود."));
		}
	}, R = () => {
		C.current && C.current.state === "recording" && (j(), C.current.stop(), M());
	};
	return /* @__PURE__ */ o.jsxs("div", {
		className: "voice-control",
		children: [/* @__PURE__ */ o.jsx("button", {
			ref: x,
			type: "button",
			className: "voice-mic",
			"aria-label": A("Voice search", "جستجوی صوتی"),
			"aria-expanded": i,
			"aria-controls": i ? r : void 0,
			onKeyDown: (e) => {
				i && e.key === "Escape" && (e.preventDefault(), P());
			},
			onClick: () => {
				i ? P() : (v(e ? "fa" : "en"), c(!0));
			},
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
			ref: S,
			role: "dialog",
			tabIndex: -1,
			"aria-modal": "false",
			"aria-labelledby": `${r}-title`,
			id: r,
			className: "voice-search-panel",
			onKeyDown: (e) => {
				e.key === "Escape" && (e.preventDefault(), P());
			},
			children: [
				/* @__PURE__ */ o.jsx("h3", {
					id: `${r}-title`,
					children: A("Voice search", "جستجوی صوتی")
				}),
				l === "intro" && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
					/* @__PURE__ */ o.jsx("p", { children: A("Your voice stays on this device. Telegram TinyASR (FA/EN, ≈33 MB first use including runtime) downloads from this site only after you record; cached assets can be reused offline.", "صدا روی دستگاه شما پردازش می‌شود. مدل Telegram TinyASR (فارسی و انگلیسی، حدود ۳۳ مگابایت همراه با موتور اجرا در اولین استفاده) فقط پس از ضبط از همین سایت دریافت می‌شود و در صورت ذخیره مرورگر آفلاین هم قابل استفاده است.") }),
					/* @__PURE__ */ o.jsxs("label", {
						className: "voice-language",
						children: [A("Recognition language", "زبان تشخیص گفتار"), /* @__PURE__ */ o.jsxs("select", {
							value: _,
							onChange: (e) => v(e.target.value),
							children: [/* @__PURE__ */ o.jsx("option", {
								value: "fa",
								children: "فارسی"
							}), /* @__PURE__ */ o.jsx("option", {
								value: "en",
								children: "English"
							})]
						})]
					}),
					/* @__PURE__ */ o.jsx("p", { children: A("Record up to 8 seconds. You can edit the recognized text before opening a result.", "حداکثر ۸ ثانیه ضبط کنید. متن تشخیص‌داده‌شده قابل اصلاح است.") })
				] }),
				l === "permission" && /* @__PURE__ */ o.jsx("p", {
					role: "status",
					children: A("Allow microphone access to continue.", "برای ادامه دسترسی میکروفون را تأیید کنید.")
				}),
				l === "recording" && /* @__PURE__ */ o.jsxs("p", {
					role: "status",
					className: "voice-recording",
					children: [
						/* @__PURE__ */ o.jsx("span", { "aria-hidden": "true" }),
						" ",
						A("Recording", "در حال ضبط"),
						" ",
						d,
						"/8s"
					]
				}),
				l === "loading" && /* @__PURE__ */ o.jsxs("p", {
					role: "status",
					children: [
						A("Loading local model", "در حال آماده‌سازی مدل محلی"),
						" ",
						/* @__PURE__ */ o.jsx("span", {
							dir: "ltr",
							children: p
						})
					]
				}),
				l === "transcribing" && /* @__PURE__ */ o.jsx("p", {
					role: "status",
					children: A("Recognizing locally…", "تشخیص گفتار روی دستگاه…")
				}),
				l === "error" && /* @__PURE__ */ o.jsx("p", {
					role: "alert",
					children: h
				}),
				/* @__PURE__ */ o.jsxs("div", {
					className: "voice-actions",
					children: [
						(l === "intro" || l === "error") && /* @__PURE__ */ o.jsx("button", {
							type: "button",
							className: "voice-primary",
							onClick: async () => {
								if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder > "u" || typeof Worker > "u") {
									F(A("Microphone search requires HTTPS or localhost and a supported browser.", "جستجوی صوتی به HTTPS یا localhost و مرورگر سازگار نیاز دارد."));
									return;
								}
								N(!1);
								let e = k.current;
								g(""), m(""), f(0), u("permission"), O.current = window.setTimeout(() => {
									e === k.current && F(A("Microphone permission timed out. Use text search or retry.", "زمان درخواست مجوز میکروفون پایان یافت. دوباره امتحان کنید."));
								}, 2e4);
								try {
									let t = await navigator.mediaDevices.getUserMedia({
										audio: {
											channelCount: 1,
											echoCancellation: !0,
											noiseSuppression: !0
										},
										video: !1
									});
									if (k.current !== e) {
										t.getTracks().forEach((e) => e.stop());
										return;
									}
									j(), w.current = t;
									let n = new MediaRecorder(t);
									C.current = n, b.current = [], n.ondataavailable = (e) => {
										e.data.size && b.current.push(e.data);
									}, n.onerror = () => F(A("Microphone recording failed.", "ضبط میکروفون ناموفق بود.")), n.onstop = () => {
										M(), C.current = null, j();
										let t = new Blob(b.current, { type: n.mimeType });
										b.current = [], k.current === e && L(t, e);
									}, n.start(), u("recording");
									let r = Date.now();
									D.current = window.setInterval(() => f(Math.min(8, Math.floor((Date.now() - r) / 1e3))), 200), E.current = window.setTimeout(R, s);
								} catch (t) {
									if (k.current !== e) return;
									let n = t instanceof DOMException ? t.name : "";
									F(n === "NotAllowedError" ? A("Microphone permission denied. You can still type.", "اجازه میکروفون داده نشد. می‌توانید تایپ کنید.") : A("No usable microphone was found.", "میکروفون قابل استفاده پیدا نشد."));
								}
							},
							children: A("Start recording", "شروع ضبط")
						}),
						l === "recording" && /* @__PURE__ */ o.jsx("button", {
							type: "button",
							className: "voice-primary",
							onClick: R,
							children: A("Stop", "پایان ضبط")
						}),
						/* @__PURE__ */ o.jsx("button", {
							type: "button",
							className: "voice-secondary",
							onClick: P,
							children: A("Cancel", "انصراف")
						})
					]
				})
			]
		})]
	});
}
// .english-src/mountChapterVoice.tsx
function l(e) {
	let t = i.createRoot(e), n = document.documentElement.lang === "fa";
	return t.render(/* @__PURE__ */ o.jsx(c, {
		rtl: n,
		panelId: "af-chapter-voice-panel",
		onTranscript: (e) => {
			let t = document.getElementById("search");
			t instanceof HTMLInputElement && (t.value = e, t.dispatchEvent(new Event("input", { bubbles: !0 })), t.focus());
		}
	})), () => t.unmount();
}
export { l as mount };
