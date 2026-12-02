"use client";

import { useEffect, useRef, useState } from "react";

const DURATION = 1100;
const easeOut = (t: number) => 1 - (1 - t) ** 3;

/**
 * Counts a stat like "10K+", "99.9%" or "40Gbps" up from 0 the first time it scrolls into view.
 * Values that aren't a leading number ("24/7") render as-is. Server HTML always holds the final
 * value; if the stat is already on screen when the page loads, or the visitor prefers reduced
 * motion, it simply stays at that value.
 */
export default function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(value);

  useEffect(() => {
    const m = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
    const el = ref.current;
    if (!m || !el || m[2].startsWith("/")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return; // visible on load: leave it be

    const target = Number(m[1]);
    const decimals = m[1].split(".")[1]?.length ?? 0;
    const suffix = m[2];
    const format = (n: number) => n.toFixed(decimals) + suffix;
    setText(format(0)); // off screen, so this reset is never seen

    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION);
          setText(format(target * easeOut(t)));
          if (t < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {/* screen readers always get the real figure, not the ticking one */}
      <span aria-hidden>{text}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
