import { o as __toESM } from "../_runtime.mjs";
import { Gt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as ChevronRight, i as Flower2, o as ChevronLeft, r as Heart, t as X } from "../_libs/lucide-react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { a as submitWish, i as listWishes, n as Route, o as wishSchema, r as SIDES } from "./router-C8Z9W3Mi.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-IQD4hDXu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PHOTOS = [
	{
		src: "/photos/couple-1.png",
		alt: "Ananya and Parth, a close portrait",
		width: 650,
		height: 620
	},
	{
		src: "/photos/couple-2.png",
		alt: "Ananya and Parth seated together",
		width: 714,
		height: 619
	},
	{
		src: "/photos/couple-3.png",
		alt: "Ananya and Parth standing together",
		width: 585,
		height: 619
	}
];
function WelcomeGate({ fading, onEnter }) {
	const portrait = PHOTOS[1];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 overflow-y-auto bg-paper transition-opacity duration-700 ease-out " + (fading ? "pointer-events-none opacity-0" : "opacity-100"),
		"aria-hidden": fading,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-h-dvh flex-col items-center md:flex-row",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex w-full items-center justify-center bg-paper-deep px-6 pt-8 pb-2 md:h-dvh md:w-1/2 md:px-12 md:py-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
					className: "portrait-frame rounded-3xl bg-card p-3 shadow-soft",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: portrait.src,
						alt: portrait.alt,
						width: portrait.width,
						height: portrait.height,
						fetchPriority: "high",
						className: "aspect-square w-full rounded-xl object-cover"
					})
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex w-full flex-1 flex-col items-center justify-center px-6 py-10 text-center md:w-1/2 md:px-12",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-invitation text-rose-deep uppercase",
						children: "You are invited"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "mt-5 font-display text-6xl leading-none font-medium text-balance text-ink md:text-7xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block",
								children: "Ananya"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "my-2 block font-medium text-rose italic",
								children: "&"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block",
								children: "Parth"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 font-display text-2xl text-rose-deep italic",
						children: "Together Forever"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm font-medium tracking-wide text-muted",
						children: "26 December 2026"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onEnter,
						className: "mt-8 inline-flex h-12 items-center justify-center rounded-full bg-rose-deep px-8 text-sm font-medium tracking-wide text-paper transition-transform duration-150 ease-out hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-rose-deep active:scale-[0.96]",
						children: "Enter Celebration"
					})
				]
			})]
		})
	});
}
var WEDDING_AT = (/* @__PURE__ */ new Date("2026-12-26T00:00:00+05:30")).getTime();
function partsFrom(now) {
	const diff = WEDDING_AT - now;
	if (diff <= 0) return {
		days: 0,
		hours: 0,
		minutes: 0,
		seconds: 0,
		done: true
	};
	const total = Math.floor(diff / 1e3);
	return {
		days: Math.floor(total / 86400),
		hours: Math.floor(total % 86400 / 3600),
		minutes: Math.floor(total % 3600 / 60),
		seconds: total % 60,
		done: false
	};
}
function pad(value) {
	return String(value).padStart(2, "0");
}
function Countdown() {
	const [now, setNow] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const tick = () => setNow(Date.now());
		tick();
		const id = window.setInterval(tick, 1e3);
		return () => window.clearInterval(id);
	}, []);
	const parts = now == null ? null : partsFrom(now);
	if (parts?.done) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-center font-display text-3xl text-ink italic md:text-4xl",
		children: "The wedding day is here."
	});
	const cells = [
		{
			label: "Days",
			value: parts ? String(parts.days) : "—"
		},
		{
			label: "Hours",
			value: parts ? pad(parts.hours) : "—"
		},
		{
			label: "Minutes",
			value: parts ? pad(parts.minutes) : "—"
		},
		{
			label: "Seconds",
			value: parts ? pad(parts.seconds) : "—"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-center text-sm text-muted",
		children: "Counting down to the start of 26 December 2026, India time."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-5 grid grid-cols-4 gap-2 sm:gap-4",
		children: cells.map((cell) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-2xl bg-card px-1 py-4 text-center shadow-soft",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "font-display text-3xl text-ink tabular-nums sm:text-5xl",
				children: cell.value
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-1 text-xs text-muted",
				children: cell.label
			})]
		}, cell.label))
	})] });
}
function PhotoFrame({ photo, onOpen, className, priority = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
		className: clsx("rounded-3xl bg-card p-3 shadow-soft", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: onOpen,
			className: "photo-frame block w-full overflow-hidden rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep",
			"aria-label": `View photograph: ${photo.alt}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: photo.src,
				alt: photo.alt,
				width: photo.width,
				height: photo.height,
				loading: priority ? "eager" : "lazy",
				className: "aspect-square w-full object-cover"
			})
		})
	});
}
function Lightbox({ index, onClose, onIndex }) {
	const closeRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (index == null) return;
		closeRef.current?.focus();
		const onKey = (event) => {
			if (event.key === "Escape") onClose();
			if (event.key === "ArrowRight") onIndex((index + 1) % PHOTOS.length);
			if (event.key === "ArrowLeft") onIndex((index - 1 + PHOTOS.length) % PHOTOS.length);
		};
		const previous = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		window.addEventListener("keydown", onKey);
		return () => {
			document.body.style.overflow = previous;
			window.removeEventListener("keydown", onKey);
		};
	}, [
		index,
		onClose,
		onIndex
	]);
	if (index == null) return null;
	const photo = PHOTOS[index];
	if (!photo) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-40 flex items-center justify-center bg-shade p-4",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Photograph",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative flex max-h-full max-w-full flex-col items-center",
			onClick: (event) => event.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: photo.src,
					alt: photo.alt,
					width: photo.width,
					height: photo.height,
					className: "lightbox-photo rounded-xl bg-card"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-paper",
					children: [
						index + 1,
						" / ",
						PHOTOS.length
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					ref: closeRef,
					type: "button",
					onClick: onClose,
					className: "absolute -top-1 right-0 inline-flex size-11 items-center justify-center rounded-full bg-card text-ink shadow-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper sm:-right-2 sm:-top-2",
					"aria-label": "Close photograph",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
						className: "size-5",
						"aria-hidden": true
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => onIndex((index - 1 + PHOTOS.length) % PHOTOS.length),
					className: "absolute top-1/2 left-0 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-card text-ink shadow-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper sm:-left-4",
					"aria-label": "Previous photograph",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
						className: "size-5",
						"aria-hidden": true
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => onIndex((index + 1) % PHOTOS.length),
					className: "absolute top-1/2 right-0 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-card text-ink shadow-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper sm:-right-4",
					"aria-label": "Next photograph",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
						className: "size-5",
						"aria-hidden": true
					})
				})
			]
		})
	});
}
function readError(err) {
	if (err instanceof Error && err.message.trim()) return err.message;
	if (typeof err === "object" && err && "message" in err) {
		const message = err.message;
		if (typeof message === "string" && message.trim()) return message;
	}
	return "Your wish could not be saved. Please try again.";
}
function WishesSection({ initialWishes, initialError, onConfirmed }) {
	const [wishes, setWishes] = (0, import_react.useState)(initialWishes);
	const [loadError, setLoadError] = (0, import_react.useState)(initialError);
	const [guestName, setGuestName] = (0, import_react.useState)("");
	const [message, setMessage] = (0, import_react.useState)("");
	const [guestSide, setGuestSide] = (0, import_react.useState)("");
	const [errors, setErrors] = (0, import_react.useState)({});
	const [formError, setFormError] = (0, import_react.useState)(null);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const lock = (0, import_react.useRef)(false);
	const reload = (0, import_react.useCallback)(async () => {
		const next = await listWishes();
		setWishes(next);
		setLoadError(null);
		return next;
	}, []);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		const id = window.setInterval(() => {
			if (document.visibilityState !== "visible") return;
			listWishes().then((next) => {
				if (cancelled) return;
				setWishes(next);
				setLoadError(null);
			}).catch(() => {});
		}, 4e3);
		return () => {
			cancelled = true;
			window.clearInterval(id);
		};
	}, []);
	async function onSubmit(event) {
		event.preventDefault();
		if (lock.current) return;
		const parsed = wishSchema.safeParse({
			guestName,
			message,
			guestSide
		});
		if (!parsed.success) {
			const next = {};
			for (const issue of parsed.error.issues) {
				const key = issue.path[0];
				if (key === "guestName" || key === "message" || key === "guestSide") next[key] ??= issue.message;
			}
			setErrors(next);
			setFormError(null);
			return;
		}
		lock.current = true;
		setSubmitting(true);
		setErrors({});
		setFormError(null);
		try {
			const saved = await submitWish({ data: parsed.data });
			setWishes((current) => [saved, ...current.filter((wish) => wish.id !== saved.id)]);
			setGuestName("");
			setMessage("");
			setGuestSide("");
			onConfirmed();
			reload().catch(() => void 0);
		} catch (err) {
			setFormError(readError(err));
		} finally {
			lock.current = false;
			setSubmitting(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "wishes",
		className: "scroll-mt-24 bg-paper-deep",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] md:py-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-invitation text-rose-deep uppercase",
					children: "For the couple"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 font-display text-4xl font-medium text-balance text-ink md:text-5xl",
					children: "Leave a wish"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-pretty text-muted",
					children: "Your name and message will appear on this page for other guests. No phone number or email is needed."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit,
					noValidate: true,
					className: "mt-8 rounded-shell bg-card p-6 shadow-soft",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "guest-name",
								className: "text-sm font-medium text-ink",
								children: "Full Name"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "guest-name",
								name: "guestName",
								value: guestName,
								autoComplete: "name",
								maxLength: 80,
								disabled: submitting,
								"aria-invalid": Boolean(errors.guestName),
								"aria-describedby": errors.guestName ? "guest-name-error" : void 0,
								onChange: (event) => {
									setGuestName(event.target.value);
									setErrors((current) => ({
										...current,
										guestName: void 0
									}));
								},
								className: "mt-2 h-12 w-full rounded-xl border border-line bg-paper px-4 text-base text-ink outline-none placeholder:text-muted focus:border-rose-deep focus:ring-2 focus:ring-blush"
							}),
							errors.guestName ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								id: "guest-name-error",
								className: "mt-2 text-sm text-rose-deep",
								role: "alert",
								children: errors.guestName
							}) : null
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "guest-message",
									className: "text-sm font-medium text-ink",
									children: "Personal Wish / Message"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									id: "guest-message",
									name: "message",
									value: message,
									rows: 5,
									maxLength: 500,
									disabled: submitting,
									"aria-invalid": Boolean(errors.message),
									"aria-describedby": errors.message ? "guest-message-error" : void 0,
									onChange: (event) => {
										setMessage(event.target.value);
										setErrors((current) => ({
											...current,
											message: void 0
										}));
									},
									className: "mt-2 w-full resize-y rounded-xl border border-line bg-paper px-4 py-3 text-base text-ink outline-none placeholder:text-muted focus:border-rose-deep focus:ring-2 focus:ring-blush"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 flex items-start justify-between gap-3",
									children: [errors.message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										id: "guest-message-error",
										className: "text-sm text-rose-deep",
										role: "alert",
										children: errors.message
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted tabular-nums",
										children: [message.trim().length, "/500"]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
							className: "mt-5",
							disabled: submitting,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
									className: "text-sm font-medium text-ink",
									children: "Which side are you from?"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 grid gap-2 sm:grid-cols-3",
									role: "radiogroup",
									"aria-label": "Which side are you from?",
									children: SIDES.map((side) => {
										const selected = guestSide === side;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: clsx("flex min-h-12 cursor-pointer items-center justify-center rounded-xl border px-2 text-center text-sm font-medium transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-rose-deep", selected ? "border-rose-deep bg-blush text-ink" : "border-line bg-paper text-ink hover:border-rose"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "radio",
												name: "guestSide",
												value: side,
												checked: selected,
												onChange: () => {
													setGuestSide(side);
													setErrors((current) => ({
														...current,
														guestSide: void 0
													}));
												},
												className: "sr-only"
											}), side]
										}, side);
									})
								}),
								errors.guestSide ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-rose-deep",
									role: "alert",
									children: errors.guestSide
								}) : null
							]
						}),
						formError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm text-rose-deep",
							role: "alert",
							children: formError
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: submitting,
							className: "mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-rose-deep px-6 text-sm font-medium tracking-wide text-paper transition-transform duration-150 ease-out hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-rose-deep active:scale-[0.96] disabled:opacity-60",
							children: submitting ? "Saving your wish…" : "Submit Wish"
						})
					]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-3xl font-medium text-ink",
					children: "Wishes"
				}),
				loadError ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 rounded-2xl border border-line bg-card px-4 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-rose-deep",
						role: "alert",
						children: loadError
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							reload().catch(() => {
								setLoadError("The wishes could not be loaded. Please try again.");
							});
						},
						className: "mt-3 inline-flex h-11 items-center justify-center rounded-full border border-line px-4 text-sm font-medium text-ink hover:border-rose-deep",
						children: "Try again"
					})]
				}) : null,
				wishes.length === 0 && !loadError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-pretty text-muted",
					children: "Be the first to leave a wish for Ananya and Parth."
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-6 space-y-4",
					"aria-live": "polite",
					children: wishes.map((wish) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "wish-card rounded-shell bg-card p-6 shadow-soft",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-display text-2xl font-medium text-ink",
									children: wish.guestName
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-flex items-center rounded-full bg-blush px-3 py-1 text-xs font-medium text-rose-deep",
									children: wish.guestSide
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-base leading-relaxed text-pretty whitespace-pre-wrap text-ink",
								children: wish.message
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-5 font-display text-lg text-rose-deep italic",
								children: ["~ ", wish.guestName]
							})
						]
					}) }, wish.id))
				})
			] })]
		})
	});
}
var THANK_YOU_MESSAGE = "Thank You for your Pleasant Wish";
function ThankYou({ onDone }) {
	const [closing, setClosing] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const previous = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		const fade = window.setTimeout(() => setClosing(true), 2400);
		const done = window.setTimeout(onDone, 2800);
		return () => {
			document.body.style.overflow = previous;
			window.clearTimeout(fade);
			window.clearTimeout(done);
		};
	}, [onDone]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-veil px-6 transition-opacity duration-300 " + (closing ? "opacity-0" : "opacity-100"),
		role: "status",
		"aria-live": "assertive",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "thanks-in flex max-w-xl flex-col items-center text-center text-gold",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mb-6 size-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sparkle top-0 left-1",
						style: { animationDelay: "0ms" }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sparkle top-3 -left-3",
						style: { animationDelay: "200ms" }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sparkle top-1 right-0",
						style: { animationDelay: "400ms" }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sparkle -right-3 bottom-4",
						style: { animationDelay: "700ms" }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sparkle bottom-0 left-3",
						style: { animationDelay: "900ms" }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
						className: "heart-beat absolute inset-0 size-16 fill-current",
						strokeWidth: 1.25,
						"aria-hidden": true
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-4xl leading-tight font-medium text-balance md:text-5xl",
				children: THANK_YOU_MESSAGE
			})]
		})
	});
}
function Mark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-center gap-3 text-rose",
		"aria-hidden": true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px w-10 bg-line" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flower2, {
				className: "size-4",
				strokeWidth: 1.5
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px w-10 bg-line" })
		]
	});
}
function WeddingApp({ initialWishes, initialError }) {
	const [phase, setPhase] = (0, import_react.useState)("gate");
	const [photo, setPhoto] = (0, import_react.useState)(null);
	const [thanks, setThanks] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (phase !== "leaving") return;
		const id = window.setTimeout(() => setPhase("open"), 750);
		return () => window.clearTimeout(id);
	}, [phase]);
	function enter() {
		window.scrollTo(0, 0);
		setPhase("leaving");
	}
	const closeThanks = (0, import_react.useCallback)(() => {
		setThanks(false);
		document.getElementById("wishes")?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
	}, []);
	const closePhoto = (0, import_react.useCallback)(() => setPhoto(null), []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		phase !== "gate" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rise bg-paper",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-30 border-b border-line bg-paper",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#top",
						className: "py-3 font-display text-2xl text-ink",
						children: "Ananya & Parth"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "flex items-center gap-1 text-sm font-medium",
						"aria-label": "Celebration",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "inline-flex h-11 items-center px-3 text-muted hover:text-ink",
								href: "#details",
								children: "Details"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "inline-flex h-11 items-center px-3 text-muted hover:text-ink",
								href: "#gallery",
								children: "Gallery"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "inline-flex h-11 items-center px-3 text-muted hover:text-ink",
								href: "#wishes",
								children: "Wishes"
							})
						]
					})]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "top",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mx-auto max-w-6xl px-5 py-14 md:py-20",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-center text-xs font-medium tracking-invitation text-rose-deep uppercase",
								children: "The wedding of"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "mt-4 text-center font-display text-5xl leading-none font-medium text-ink md:text-7xl",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block",
										children: "Ananya Singh"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "my-3 block text-rose italic",
										children: "&"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block",
										children: "Parth Tripathi"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 text-center font-display text-2xl text-rose-deep italic",
								children: "Together Forever"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-center text-sm font-medium tracking-wide text-muted",
								children: "26 December 2026"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:items-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoFrame, {
										photo: PHOTOS[1],
										onOpen: () => setPhoto(1),
										priority: true,
										className: "col-span-2 md:col-span-2 md:col-start-2"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoFrame, {
										photo: PHOTOS[0],
										onOpen: () => setPhoto(0),
										className: "md:col-start-1 md:row-start-1"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoFrame, {
										photo: PHOTOS[2],
										onOpen: () => setPhoto(2),
										className: "md:col-start-4 md:row-start-1"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "details",
						className: "scroll-mt-24 border-t border-line bg-paper-deep",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-3xl px-5 py-16 md:py-24",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-4 text-center font-display text-4xl font-medium text-ink md:text-5xl",
									children: "Wedding details"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-10 grid gap-8 md:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-center md:text-right",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-medium tracking-invitation text-rose-deep uppercase",
											children: "The bride"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 font-display text-4xl text-ink",
											children: "Ananya Singh"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-center md:border-l md:border-line md:pl-8 md:text-left",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-medium tracking-invitation text-rose-deep uppercase",
											children: "The groom"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 font-display text-4xl text-ink",
											children: "Parth Tripathi"
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-8 text-center text-muted",
									children: "26 December 2026"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-8",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Countdown, {})
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "gallery",
						className: "scroll-mt-24",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-6xl px-5 py-16 md:py-24",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-center text-xs font-medium tracking-invitation text-rose-deep uppercase",
									children: "Moments"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-3 text-center font-display text-4xl font-medium text-ink md:text-5xl",
									children: "Photographs"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-10 grid gap-4 sm:grid-cols-3",
									children: PHOTOS.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoFrame, {
										photo: item,
										onOpen: () => setPhoto(index)
									}, item.src))
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WishesSection, {
						initialWishes,
						initialError,
						onConfirmed: () => setThanks(true)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
						className: "border-t border-line px-5 py-12 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-3xl text-ink",
							children: "Ananya & Parth"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: "Together Forever · 26 December 2026"
						})]
					})
				]
			})]
		}) : null,
		phase !== "open" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WelcomeGate, {
			fading: phase === "leaving",
			onEnter: enter
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbox, {
			index: photo,
			onClose: closePhoto,
			onIndex: setPhoto
		}),
		thanks ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThankYou, { onDone: closeThanks }) : null
	] });
}
function Home() {
	const data = Route.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WeddingApp, {
		initialWishes: data.wishes,
		initialError: data.loadError
	});
}
export { Home as component };
