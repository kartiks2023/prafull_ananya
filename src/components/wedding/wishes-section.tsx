import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { SIDES, listWishes, submitWish, wishSchema, type GuestSide, type Wish } from "@/lib/wishes";
import { clsx } from "clsx";

type FieldErrors = Partial<Record<"guestName" | "message" | "guestSide", string>>;

function readError(err: unknown): string {
  if (err instanceof Error && err.message.trim()) return err.message;
  if (typeof err === "object" && err && "message" in err) {
    const message = (err as { message: unknown }).message;
    if (typeof message === "string" && message.trim()) return message;
  }
  return "Your wish could not be saved. Please try again.";
}

export function WishesSection({
  initialWishes,
  initialError,
  onConfirmed,
}: {
  initialWishes: Wish[];
  initialError: string | null;
  onConfirmed: () => void;
}) {
  const [wishes, setWishes] = useState(initialWishes);
  const [loadError, setLoadError] = useState(initialError);
  const [guestName, setGuestName] = useState("");
  const [message, setMessage] = useState("");
  const [guestSide, setGuestSide] = useState<GuestSide | "">("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const lock = useRef(false);

  const reload = useCallback(async () => {
    const next = await listWishes();
    setWishes(next);
    setLoadError(null);
    return next;
  }, []);

  useEffect(() => {
    let cancelled = false;
    const id = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      void listWishes()
        .then((next) => {
          if (cancelled) return;
          setWishes(next);
          setLoadError(null);
        })
        .catch(() => {
          /* Keep the wishes already on screen. */
        });
    }, 4000);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current) return;

    const parsed = wishSchema.safeParse({ guestName, message, guestSide });
    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "guestName" || key === "message" || key === "guestSide") {
          next[key] ??= issue.message;
        }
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
      void reload().catch(() => undefined);
    } catch (err) {
      setFormError(readError(err));
    } finally {
      lock.current = false;
      setSubmitting(false);
    }
  }

  return (
    <section id="wishes" className="scroll-mt-24 bg-paper-deep">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] md:py-24">
        <div>
          <p className="text-xs font-medium tracking-invitation text-rose-deep uppercase">For the couple</p>
          <h2 className="mt-3 font-display text-4xl font-medium text-balance text-ink md:text-5xl">
            Leave a wish
          </h2>
          <p className="mt-4 text-pretty text-muted">
            Your name and message will appear on this page for other guests. No phone number or email is
            needed.
          </p>

          <form onSubmit={onSubmit} noValidate className="mt-8 rounded-shell bg-card p-6 shadow-soft">
            <div>
              <label htmlFor="guest-name" className="text-sm font-medium text-ink">
                Full Name
              </label>
              <input
                id="guest-name"
                name="guestName"
                value={guestName}
                autoComplete="name"
                maxLength={80}
                disabled={submitting}
                aria-invalid={Boolean(errors.guestName)}
                aria-describedby={errors.guestName ? "guest-name-error" : undefined}
                onChange={(event) => {
                  setGuestName(event.target.value);
                  setErrors((current) => ({ ...current, guestName: undefined }));
                }}
                className="mt-2 h-12 w-full rounded-xl border border-line bg-paper px-4 text-base text-ink outline-none placeholder:text-muted focus:border-rose-deep focus:ring-2 focus:ring-blush"
              />
              {errors.guestName ? (
                <p id="guest-name-error" className="mt-2 text-sm text-rose-deep" role="alert">
                  {errors.guestName}
                </p>
              ) : null}
            </div>

            <div className="mt-5">
              <label htmlFor="guest-message" className="text-sm font-medium text-ink">
                Personal Wish / Message
              </label>
              <textarea
                id="guest-message"
                name="message"
                value={message}
                rows={5}
                maxLength={500}
                disabled={submitting}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "guest-message-error" : undefined}
                onChange={(event) => {
                  setMessage(event.target.value);
                  setErrors((current) => ({ ...current, message: undefined }));
                }}
                className="mt-2 w-full resize-y rounded-xl border border-line bg-paper px-4 py-3 text-base text-ink outline-none placeholder:text-muted focus:border-rose-deep focus:ring-2 focus:ring-blush"
              />
              <div className="mt-2 flex items-start justify-between gap-3">
                {errors.message ? (
                  <p id="guest-message-error" className="text-sm text-rose-deep" role="alert">
                    {errors.message}
                  </p>
                ) : (
                  <span />
                )}
                <p className="text-xs text-muted tabular-nums">{message.trim().length}/500</p>
              </div>
            </div>

            <fieldset className="mt-5" disabled={submitting}>
              <legend className="text-sm font-medium text-ink">Which side are you from?</legend>
              <div className="mt-3 grid gap-2" role="radiogroup" aria-label="Which side are you from?">
                {SIDES.map((side) => {
                  const selected = guestSide === side;
                  return (
                    <label
                      key={side}
                      className={clsx(
                        "flex min-h-12 cursor-pointer items-center justify-center rounded-xl border px-2 text-center text-sm font-medium transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-rose-deep",
                        selected
                          ? "border-rose-deep bg-blush text-ink"
                          : "border-line bg-paper text-ink hover:border-rose",
                      )}
                    >
                      <input
                        type="radio"
                        name="guestSide"
                        value={side}
                        checked={selected}
                        onChange={() => {
                          setGuestSide(side);
                          setErrors((current) => ({ ...current, guestSide: undefined }));
                        }}
                        className="sr-only"
                      />
                      {side}
                    </label>
                  );
                })}
              </div>
              {errors.guestSide ? (
                <p className="mt-2 text-sm text-rose-deep" role="alert">
                  {errors.guestSide}
                </p>
              ) : null}
            </fieldset>

            {formError ? (
              <p className="mt-4 text-sm text-rose-deep" role="alert">
                {formError}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-rose-deep px-6 text-sm font-medium tracking-wide text-paper transition-transform duration-150 ease-out hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-rose-deep active:scale-[0.96] disabled:opacity-60"
            >
              {submitting ? "Saving your wish…" : "Submit Wish"}
            </button>
          </form>
        </div>

        <div>
          <h3 className="font-display text-3xl font-medium text-ink">Wishes</h3>
          {loadError ? (
            <div className="mt-4 rounded-2xl border border-line bg-card px-4 py-4">
              <p className="text-sm text-rose-deep" role="alert">
                {loadError}
              </p>
              <button
                type="button"
                onClick={() => {
                  void reload().catch(() => {
                    setLoadError("The wishes could not be loaded. Please try again.");
                  });
                }}
                className="mt-3 inline-flex h-11 items-center justify-center rounded-full border border-line px-4 text-sm font-medium text-ink hover:border-rose-deep"
              >
                Try again
              </button>
            </div>
          ) : null}

          {wishes.length === 0 && !loadError ? (
            <p className="mt-4 text-pretty text-muted">
              Be the first to leave a wish for Ananya and Parth.
            </p>
          ) : null}

          <ul className="mt-6 space-y-4" aria-live="polite">
            {wishes.map((wish) => (
              <li key={wish.id}>
                <article className="wish-card rounded-shell bg-card p-6 shadow-soft">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h4 className="font-display text-2xl font-medium text-ink">{wish.guestName}</h4>
                    <span className="inline-flex items-center rounded-full bg-blush px-3 py-1 text-xs font-medium text-rose-deep">
                      {wish.guestSide}
                    </span>
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-pretty whitespace-pre-wrap text-ink">
                    {wish.message}
                  </p>
                  <p className="mt-5 font-sans text-base text-rose-deep">~ {wish.guestName}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
