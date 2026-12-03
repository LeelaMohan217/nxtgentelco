"use client";

import { useLayoutEffect } from "react";

/**
 * One observer for the whole site: every element marked `data-reveal` (see reveal.ts) fades up
 * the first time it scrolls into view. Mounted as the last child of each page (home page and
 * PageShell), so it starts only after that page's content has hydrated.
 *
 * - Nothing is hidden until this runs, so the page is complete without JavaScript.
 * - Elements already on screen when it starts are shown straight away (no blink on load).
 * - New elements (client-side navigation) are picked up by a MutationObserver.
 * - Skipped entirely for prefers-reduced-motion.
 * - State lives in data attributes (data-reveal-ready on <html>, data-revealed on elements), not
 *   in className: React owns className, so editing it would trip hydration checks and be wiped
 *   on the next re-render.
 */
export default function RevealObserver() {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-revealed", "animate");
          io.unobserve(e.target);
        }
      },
      // reveal a little before the element is fully in view, so it never feels late
      { rootMargin: "0px 0px -6% 0px", threshold: 0.01 },
    );

    const seen = new WeakSet<Element>();
    const track = (el: Element) => {
      if (seen.has(el)) return;
      seen.add(el);
      if (!root.hasAttribute("data-reveal-ready")) {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          el.setAttribute("data-revealed", ""); // on screen at load: show, don't animate
          return;
        }
      }
      io.observe(el);
    };
    const scan = (node: ParentNode) => node.querySelectorAll("[data-reveal]").forEach(track);

    scan(document);
    root.setAttribute("data-reveal-ready", "");

    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          if (n.matches("[data-reveal]")) track(n);
          scan(n);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      root.removeAttribute("data-reveal-ready");
    };
  }, []);

  return null;
}
