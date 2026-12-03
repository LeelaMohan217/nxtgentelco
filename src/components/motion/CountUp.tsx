"use client";

import { useEffect, useRef, useState } from "react";

const DURATION = 1100;
const easeOut = (t: number) => 1 - (1 - t) ** 3;

/**
 * Counts a stat like "10K+", "10,000+", "99.99%" or "40Gbps" up from 0 the first time it scrolls
 * into view. Values that aren't a leading number ("24/7", "<1ms") render as-is. Server HTML always holds the final
 * value; if the stat is already on screen when the page loads, or the visitor prefers reduced
 * motion, it simply stays at that value.
 */
export default function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(value);

  useEffect(() => {
    // leading number, optionally with thousands separators ("10,000+") and decimals ("99.99%")
    const m = value.match(/^(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?(.*)$/);
    const el = ref.current;
    if (!m || !el || m[3].startsWith("/")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return; // visible on load: leave it be

    const grouped = m[1].includes(",");
    const target = Number(m[1].replace(/,/g, "") + (m[2] ?? ""));
    const decimals = m[2] ? m[2].length - 1 : 0;
    const suffix = m[3];
    const format = (n: number) =>
      (grouped
        ? n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
        : n.toFixed(decimals)) + suffix;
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
