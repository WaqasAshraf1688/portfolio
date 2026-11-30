"use client";
import { useCallback, useEffect, useRef, useState } from "react";

const Star = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M12 2 14.6 7.3l5.9.9-4.3 4.1 1 5.8L12 15.4 6.8 18.1l1-5.8L3.5 8.2l5.9-.9L12 2Z" />
  </svg>
);

export default function ReviewSlider({ reviews }) {
  const track = useRef(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = reviews.length;

  const go = useCallback(
    (i) => {
      const el = track.current;
      if (!el) return;
      const idx = (i + count) % count;
      el.scrollTo({ left: el.children[idx].offsetLeft - el.offsetLeft, behavior: "smooth" });
    },
    [count]
  );

  // keep the active dot in sync with manual swipes
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const i = Math.round(el.scrollLeft / el.clientWidth);
      setActive(Math.min(i, count - 1));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [count]);

  // gentle auto-advance (skipped for reduced-motion users)
  useEffect(() => {
    if (count < 2 || paused) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => go(active + 1), 6000);
    return () => clearInterval(t);
  }, [active, paused, count, go]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Client reviews from Upwork"
    >
      <div
        ref={track}
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((r, i) => (
          <figure
            key={r.author + i}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            className="w-full shrink-0 snap-start rounded-2xl border border-line bg-ink/70 p-6 sm:p-8"
          >
            <div className="flex items-center gap-2">
              <div className="flex text-amber-400" aria-label={`${r.rating.toFixed(1)} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="h-4 w-4" />
                ))}
              </div>
              <span className="text-sm font-semibold">{r.rating.toFixed(1)}</span>
            </div>
            <blockquote className="mt-4 min-h-[7.5rem] text-lg leading-relaxed text-white/90">“{r.quote}”</blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#14a800]/20 font-semibold text-[#14a800]">
                {r.author[0]}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold">{r.author}</span>
                <span className="block truncate text-xs text-mute">
                  {r.project} · {r.date}
                </span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {count > 1 && (
        <div className="mt-5 flex items-center justify-between">
          <div className="flex gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                aria-label={`Show review ${i + 1}`}
                aria-current={i === active}
                className={`h-2 rounded-full transition-all ${i === active ? "w-6 bg-[#14a800]" : "w-2 bg-white/20 hover:bg-white/40"}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => go(active - 1)}
              aria-label="Previous review"
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-mute transition hover:border-white/30 hover:text-white"
            >
              ←
            </button>
            <button
              onClick={() => go(active + 1)}
              aria-label="Next review"
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-mute transition hover:border-white/30 hover:text-white"
            >
              →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
