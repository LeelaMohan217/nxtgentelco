"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Button from "@/components/ui/Button";
import { HERO, NAV_LINKS, SOLUTIONS } from "@/constants/content";

// Hamburger + full-width panel under the 67px bar. Only used below `lg`.
export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    const root = document.documentElement;
    root.classList.add("menu-open");
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      root.classList.remove("menu-open");
    };
  }, [open]);

  return (
    <div ref={ref} className="ml-auto lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="-mr-2 flex size-11 items-center justify-center rounded-[10px] text-ink hover:bg-hover"
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-67px)] overflow-y-auto border-b border-line bg-white shadow-[0_16px_32px_rgba(0,0,0,0.08)]"
        >
          {/* rows keep a 12px hover inset; -mx-3 puts their text on the page gutter */}
          <div className="mx-auto w-full max-w-frame border-x border-transparent px-gutter pb-6 pt-3">
          <p className="pb-1 pt-2 text-[12px]/[18px] font-medium text-slate">{SOLUTIONS.label}</p>
          <ul className="-mx-3">
            {SOLUTIONS.items.map((item) => (
              <li key={item.title}>
                <Link href={item.href} onClick={close} className="block rounded-xl px-3 py-2.5 hover:bg-hover">
                  <span className="block text-[15px]/5 text-ink">{item.title}</span>
                  <span className="block text-[14px]/5 font-normal text-slate">{item.description}</span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="-mx-3 mt-2 border-t border-line pt-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={close}
                  className="flex min-h-12 items-center rounded-xl px-3 text-[18px] font-medium text-ink hover:bg-hover"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex">
            <Button href={HERO.navCta.href} className="w-full">{HERO.navCta.label}</Button>
          </div>
          </div>
        </div>
      )}
    </div>
  );
}
