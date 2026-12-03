"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import Button from "@/components/ui/Button";
import { HERO, NAV_LINKS, SOLUTIONS } from "@/constants/content";
import { useIsCurrent } from "./NavChrome";

// Navbar height incl. its 1px bottom border: the panel starts right below it.
const BAR = 68;
const noopSubscribe = () => () => {};

/**
 * Below `lg`: a hamburger that opens a full-screen menu under the navbar.
 * - Fades in with a slight slide; Solutions is a collapsed row that expands in place.
 * - "Book a demo" is pinned to the bottom (above the iOS home indicator).
 * - Rendered into <body> through a portal: the navbar's backdrop-blur would otherwise make
 *   `position: fixed` relative to the 68px header instead of the viewport.
 * - Esc closes and returns focus to the toggle; the page behind can't scroll while open.
 */
export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  // false while rendering on the server, true in the browser: the portal needs document.body
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const solutionsId = useId();
  const isCurrent = useIsCurrent();

  const close = () => {
    setOpen(false);
    setSolutionsOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add("menu-open");
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      toggleRef.current?.focus();
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && close();
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    // move focus into the menu so keyboard and screen-reader users land in it
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus({ preventScroll: true });
    return () => {
      root.classList.remove("menu-open");
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const row =
    "flex min-h-14 w-full items-center justify-between border-b border-line text-left text-title font-medium text-ink";

  const panel = (
    <div
      id="mobile-menu"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      inert={!open}
      style={{ top: BAR }}
      className={`fixed inset-x-0 bottom-0 z-30 flex flex-col bg-white transition-[opacity,translate] duration-(--duration-base) ease-out lg:hidden ${
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
      }`}
    >
      <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain px-gutter pt-2">
        <ul>
          <li>
            <button
              type="button"
              aria-expanded={solutionsOpen}
              aria-controls={solutionsId}
              onClick={() => setSolutionsOpen((o) => !o)}
              className={row}
            >
              {SOLUTIONS.label}
              <ChevronDown
                size={20}
                aria-hidden
                className={`shrink-0 text-slate transition-transform duration-(--duration-base) ease-out ${solutionsOpen ? "rotate-180" : ""}`}
              />
            </button>
            {/* 0fr -> 1fr grid rows animates to the content's natural height */}
            <div
              id={solutionsId}
              inert={!solutionsOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-(--duration-base) ease-out ${
                solutionsOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <ul className="min-h-0 overflow-hidden [&>li:first-child]:pt-2">
                {SOLUTIONS.items.map((item) => (
                  <li key={item.title}>
                    <Link
                      href={item.href}
                      onClick={close}
                      className="-mx-3 block rounded-xl px-3 py-2.5 hover:bg-hover"
                    >
                      <span className="block text-nav text-ink">{item.title}</span>
                      <span className="block text-sm font-normal text-slate">{item.description}</span>
                    </Link>
                  </li>
                ))}
                <li aria-hidden className="h-3 border-b border-line" />
              </ul>
            </div>
          </li>
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={close}
                aria-current={isCurrent(l.href) ? "page" : undefined}
                className={row}
              >
                {l.label}
                {/* current page: a small brand dot at the end of the row */}
                {isCurrent(l.href) ? <span aria-hidden className="size-1.5 rounded-full bg-brand" /> : null}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="border-t border-line px-gutter pt-4 pb-[max(16px,env(safe-area-inset-bottom))]">
        <Button href={HERO.navCta.href} className="w-full">
          {HERO.navCta.label}
        </Button>
      </div>
    </div>
  );

  return (
    <div className="ml-auto lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => (open ? close() : setOpen(true))}
        className="-mr-2 flex size-11 items-center justify-center rounded-control text-ink hover:bg-hover"
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      {mounted && createPortal(panel, document.body)}
    </div>
  );
}
