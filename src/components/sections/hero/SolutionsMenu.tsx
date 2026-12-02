"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { SOLUTIONS } from "@/constants/content";

// Hover row (measured on attio.com): 12px radius, #f1f2f4 bg in 50ms; arrow fades in over 300ms.
const ROW =
  "group relative rounded-xl transition-colors duration-[50ms] ease-[cubic-bezier(0.2,0,0,1)] hover:bg-hover";

function HoverArrow({ centered = false }: { centered?: boolean }) {
  return (
    <ArrowRight
      size={12}
      aria-hidden
      className={`absolute right-2.5 -translate-x-px -rotate-45 text-ink opacity-0 transition-[opacity,translate] duration-[50ms] ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0 group-hover:opacity-100 group-hover:duration-300 ${centered ? "top-1/2 -mt-1.5" : "top-3"}`}
    />
  );
}

// Mega-menu like attio.com's "Platform" dropdown: hover/click to open, Esc or outside click to close.
export default function SolutionsMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Freeze the page behind the dropdown while it's open.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add("menu-open");
    return () => root.classList.remove("menu-open");
  }, [open]);

  return (
    <li
      ref={ref}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className={`flex h-9 cursor-pointer items-center gap-1.5 rounded-[10px] border border-transparent pl-3 pr-2 text-[15px]/[22px] font-medium text-ink-2 transition-colors hover:bg-hover ${open ? "bg-hover" : ""}`}
      >
        {SOLUTIONS.label}
        <ChevronDown size={18} />
      </button>

      <div
        className={`absolute left-0 top-[43px] z-50 w-[540px] origin-top rounded-[20px] border border-line bg-white p-2 shadow-[0_16px_48px_rgba(0,0,0,0.12)] transition duration-150 before:absolute before:inset-x-0 before:-top-3 before:h-3 before:content-[''] ${open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"}`}
      >
        <div className="grid grid-cols-[1fr_255px] gap-2">
          <div className="px-[11px] pb-2 pt-[14px]">
            <p className="text-[12px]/[18px] font-medium text-slate">{SOLUTIONS.heading}</p>
            <ul className="-mx-2 mt-[7px]">
              {SOLUTIONS.items.map((item) => (
                <li key={item.title}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`${ROW} block p-2`}
                  >
                    <span className="block text-[14px]/5 tracking-[-0.07px] text-ink">{item.title}</span>
                    <span className="mt-0.5 block truncate text-[14px]/5 font-normal tracking-[-0.07px] text-slate">
                      {item.description}
                    </span>
                    <HoverArrow />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-gray px-[9px] pb-3 pt-[14px]">
            <p className="px-2.5 text-[12px]/[18px] font-medium text-slate">{SOLUTIONS.aside.heading}</p>
            <ul className="mt-[5px] flex flex-col gap-0.5">
              {SOLUTIONS.aside.links.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`${ROW} block px-2.5 py-1.5 text-[14px]/5 tracking-[-0.07px] text-ink-2`}
                  >
                    {l.label}
                    <HoverArrow centered />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </li>
  );
}
