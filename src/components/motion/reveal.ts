import type { CSSProperties } from "react";

/** Gap between items in a staggered group (cards in a row, steps, columns). */
export const STAGGER_MS = 70;

/**
 * Spread onto any element to have it fade up when it first scrolls into view:
 *   <div {...reveal()}>            on its own
 *   <li {...reveal(i)}>            the i-th item of a staggered group
 * Works in Server Components (it's only a data attribute + a CSS variable).
 */
export function reveal(index = 0): { "data-reveal": ""; style?: CSSProperties } {
  if (index === 0) return { "data-reveal": "" };
  return {
    "data-reveal": "",
    style: { "--reveal-delay": `${index * STAGGER_MS}ms` } as CSSProperties,
  };
}
