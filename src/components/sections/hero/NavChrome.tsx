"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore, type ReactNode } from "react";
import { NAV_LINKS } from "@/constants/content";

/**
 * The sticky <header>. Once the page has scrolled, a soft shadow fades in under the bar so it
 * reads as floating above the content; at the very top it sits flat on the page.
 */
const subscribeScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};

export function NavHeader({ children }: { children: ReactNode }) {
  // re-renders only when the boolean flips, not on every scroll event
  const scrolled = useSyncExternalStore(subscribeScroll, () => window.scrollY > 4, () => false);
  return (
    <header
      data-scrolled={scrolled || undefined}
      className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur transition-shadow duration-(--duration-base) ease-out data-scrolled:shadow-[0_8px_24px_-12px_rgb(0_0_0/0.14)]"
    >
      {children}
    </header>
  );
}

/** True when `href` is the page being viewed (exact match, or a sub-page of it). */
export function useIsCurrent() {
  const pathname = usePathname();
  return (href: string) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

/** Desktop nav links; the current page gets a filled pill and aria-current="page". */
export function NavLinks() {
  const isCurrent = useIsCurrent();
  return NAV_LINKS.map((l) => {
    const current = isCurrent(l.href);
    return (
      <li key={l.href}>
        <Link
          href={l.href}
          aria-current={current ? "page" : undefined}
          className={`flex h-9 items-center rounded-control border border-transparent px-3 text-nav font-medium transition-colors hover:bg-hover ${
            current ? "bg-hover text-ink" : "text-ink-2"
          }`}
        >
          {l.label}
        </Link>
      </li>
    );
  });
}
