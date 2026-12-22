import { useEffect, useState } from "react";

const WEDDING_AT = new Date("2026-12-26T00:00:00+05:30").getTime();

type Parts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
};

function partsFrom(now: number): Parts {
  const diff = WEDDING_AT - now;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  }
  const total = Math.floor(diff / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    done: false,
  };
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const parts = now == null ? null : partsFrom(now);

  if (parts?.done) {
    return (
      <p className="text-center font-display text-3xl text-ink italic md:text-4xl">
        The wedding day is here.
      </p>
    );
  }

  const cells = [
    { label: "Days", value: parts ? String(parts.days) : "—" },
    { label: "Hours", value: parts ? pad(parts.hours) : "—" },
    { label: "Minutes", value: parts ? pad(parts.minutes) : "—" },
    { label: "Seconds", value: parts ? pad(parts.seconds) : "—" },
  ];

  return (
    <div>
      <p className="text-center text-sm text-muted">
        Counting down to the start of 26 December 2026, India time.
      </p>
      <div className="mt-5 grid grid-cols-4 gap-2 sm:gap-4">
        {cells.map((cell) => (
          <div key={cell.label} className="rounded-2xl bg-card px-1 py-4 text-center shadow-soft">
            <div className="font-sans text-3xl font-medium text-ink tabular-nums lining-nums sm:text-4xl">
              {cell.value}
            </div>
            <div className="mt-1 text-xs text-muted">{cell.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
