import { PHOTOS } from "@/components/wedding/photos";

export function WelcomeGate({
  fading,
  onEnter,
}: {
  fading: boolean;
  onEnter: () => void;
}) {
  const portrait = PHOTOS[1];

  return (
    <div
      className={
        "fixed inset-0 z-50 overflow-y-auto bg-paper transition-opacity duration-700 ease-out " +
        (fading ? "pointer-events-none opacity-0" : "opacity-100")
      }
      aria-hidden={fading}
    >
      <div className="flex min-h-dvh flex-col items-center md:flex-row">
        <div className="flex w-full items-center justify-center bg-paper-deep px-6 pt-8 pb-2 md:h-dvh md:w-1/2 md:px-12 md:py-10">
          <figure className="portrait-frame rounded-3xl bg-card p-3 shadow-soft">
            <img
              src={portrait.src}
              alt={portrait.alt}
              width={portrait.width}
              height={portrait.height}
              fetchPriority="high"
              className="aspect-square w-full rounded-xl object-cover"
            />
          </figure>
        </div>

        <div className="flex w-full flex-1 flex-col items-center justify-center px-6 py-10 text-center md:w-1/2 md:px-12">
          <p className="text-xs font-medium tracking-invitation text-rose-deep uppercase">
            You are invited
          </p>
          <h1 className="mt-5 font-display text-6xl leading-none font-medium text-balance text-ink md:text-7xl">
            <span className="block">Ananya</span>
            <span className="my-2 block font-medium text-rose italic">&</span>
            <span className="block">Parth</span>
          </h1>
          <p className="mt-5 font-display text-2xl text-rose-deep italic">Together Forever</p>
          <p className="mt-3 text-sm font-medium tracking-wide text-muted">26 December 2026</p>
          <button
            type="button"
            onClick={onEnter}
            className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-rose-deep px-8 text-sm font-medium tracking-wide text-paper transition-transform duration-150 ease-out hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-rose-deep active:scale-[0.96]"
          >
            Enter Celebration
          </button>
        </div>
      </div>
    </div>
  );
}
