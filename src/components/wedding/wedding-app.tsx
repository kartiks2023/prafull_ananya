import { useCallback, useEffect, useState } from "react";
import { Flower2 } from "lucide-react";
import type { Wish } from "@/lib/wishes";
import { PHOTOS } from "@/components/wedding/photos";
import { WelcomeGate } from "@/components/wedding/welcome-gate";
import { Countdown } from "@/components/wedding/countdown";
import { Lightbox, PhotoFrame } from "@/components/wedding/gallery";
import { WishesSection } from "@/components/wedding/wishes-section";
import { ThankYou } from "@/components/wedding/thank-you";

function Mark() {
  return (
    <div className="flex items-center justify-center gap-3 text-rose" aria-hidden>
      <span className="h-px w-10 bg-line" />
      <Flower2 className="size-4" strokeWidth={1.5} />
      <span className="h-px w-10 bg-line" />
    </div>
  );
}

export function WeddingApp({
  initialWishes,
  initialError,
}: {
  initialWishes: Wish[];
  initialError: string | null;
}) {
  const [phase, setPhase] = useState<"gate" | "leaving" | "open">("gate");
  const [photo, setPhoto] = useState<number | null>(null);
  const [thanks, setThanks] = useState(false);

  useEffect(() => {
    if (phase !== "leaving") return;
    const id = window.setTimeout(() => setPhase("open"), 750);
    return () => window.clearTimeout(id);
  }, [phase]);

  function enter() {
    window.scrollTo(0, 0);
    setPhase("leaving");
  }

  const closeThanks = useCallback(() => {
    setThanks(false);
    document.getElementById("wishes")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const closePhoto = useCallback(() => setPhoto(null), []);

  return (
    <>
      {phase !== "gate" ? (
        <div className="rise bg-paper">
          <header className="sticky top-0 z-30 border-b border-line bg-paper">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5">
              <a href="#top" className="py-3 font-display text-2xl text-ink">
                Ananya & Parth
              </a>
              <nav className="flex items-center gap-1 text-sm font-medium" aria-label="Celebration">
                <a className="inline-flex h-11 items-center px-3 text-muted hover:text-ink" href="#details">
                  Details
                </a>
                <a className="inline-flex h-11 items-center px-3 text-muted hover:text-ink" href="#gallery">
                  Gallery
                </a>
                <a className="inline-flex h-11 items-center px-3 text-muted hover:text-ink" href="#wishes">
                  Wishes
                </a>
              </nav>
            </div>
          </header>

          <main id="top">
            <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
              <p className="text-center text-xs font-medium tracking-invitation text-rose-deep uppercase">
                The wedding of
              </p>
              <h1 className="mt-4 text-center font-display text-5xl leading-none font-medium text-ink md:text-7xl">
                <span className="block">Ananya Singh</span>
                <span className="my-3 block text-rose italic">&</span>
                <span className="block">Parth Tripathi</span>
              </h1>
              <p className="mt-5 text-center font-display text-2xl text-rose-deep italic">Together Forever</p>
              <p className="mt-2 text-center text-sm font-medium tracking-wide text-muted">26 December 2026</p>

              <div className="mx-auto mt-10 grid max-w-4xl grid-cols-3 gap-2 sm:gap-4">
                {PHOTOS.map((item, index) => (
                  <PhotoFrame
                    key={item.src}
                    photo={item}
                    onOpen={() => setPhoto(index)}
                    priority={index === 1}
                  />
                ))}
              </div>
            </section>

            <section id="details" className="scroll-mt-24 border-t border-line bg-paper-deep">
              <div className="mx-auto max-w-3xl px-5 py-16 md:py-24">
                <Mark />
                <h2 className="mt-4 text-center font-display text-4xl font-medium text-ink md:text-5xl">
                  Wedding details
                </h2>
                <div className="mt-10 grid gap-8 md:grid-cols-2">
                  <div className="text-center md:text-right">
                    <p className="text-xs font-medium tracking-invitation text-rose-deep uppercase">The bride</p>
                    <p className="mt-2 font-display text-4xl text-ink">Ananya Singh</p>
                  </div>
                  <div className="text-center md:border-l md:border-line md:pl-8 md:text-left">
                    <p className="text-xs font-medium tracking-invitation text-rose-deep uppercase">The groom</p>
                    <p className="mt-2 font-display text-4xl text-ink">Parth Tripathi</p>
                  </div>
                </div>
                <p className="mt-8 text-center text-muted">26 December 2026</p>
                <div className="mt-8">
                  <Countdown />
                </div>
              </div>
            </section>

            <section id="gallery" className="scroll-mt-24">
              <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
                <p className="text-center text-xs font-medium tracking-invitation text-rose-deep uppercase">
                  Moments
                </p>
                <h2 className="mt-3 text-center font-display text-4xl font-medium text-ink md:text-5xl">
                  Photographs
                </h2>
                <div className="mt-10 grid gap-4 sm:grid-cols-3">
                  {PHOTOS.map((item, index) => (
                    <PhotoFrame key={item.src} photo={item} onOpen={() => setPhoto(index)} />
                  ))}
                </div>
              </div>
            </section>

            <WishesSection
              initialWishes={initialWishes}
              initialError={initialError}
              onConfirmed={() => setThanks(true)}
            />

            <footer className="border-t border-line px-5 py-12 text-center">
              <p className="font-display text-3xl text-ink">Ananya & Parth</p>
              <p className="mt-2 text-sm text-muted">Together Forever · 26 December 2026</p>
            </footer>
          </main>
        </div>
      ) : null}

      {phase !== "open" ? <WelcomeGate fading={phase === "leaving"} onEnter={enter} /> : null}
      <Lightbox index={photo} onClose={closePhoto} onIndex={setPhoto} />
      {thanks ? <ThankYou onDone={closeThanks} /> : null}
    </>
  );
}
