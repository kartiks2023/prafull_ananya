import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

export const THANK_YOU_MESSAGE = "Thank You for your Pleasant Wish";

export function ThankYou({ onDone }: { onDone: () => void }) {
  const [closing, setClosing] = useState(false);

  useEffect(() => {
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

  return (
    <div
      className={
        "fixed inset-0 z-50 flex items-center justify-center bg-veil px-6 transition-opacity duration-300 " +
        (closing ? "opacity-0" : "opacity-100")
      }
      role="status"
      aria-live="assertive"
    >
      <div className="thanks-in flex max-w-xl flex-col items-center text-center text-gold">
        <div className="relative mb-6 size-16">
          <span className="sparkle top-0 left-1" style={{ animationDelay: "0ms" }} />
          <span className="sparkle top-3 -left-3" style={{ animationDelay: "200ms" }} />
          <span className="sparkle top-1 right-0" style={{ animationDelay: "400ms" }} />
          <span className="sparkle -right-3 bottom-4" style={{ animationDelay: "700ms" }} />
          <span className="sparkle bottom-0 left-3" style={{ animationDelay: "900ms" }} />
          <Heart className="heart-beat absolute inset-0 size-16 fill-current" strokeWidth={1.25} aria-hidden />
        </div>
        <p className="font-display text-4xl leading-tight font-medium text-balance md:text-5xl">
          {THANK_YOU_MESSAGE}
        </p>
      </div>
    </div>
  );
}
