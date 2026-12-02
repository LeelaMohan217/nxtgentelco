import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  /** primary = dark fill, outline = white w/ border, night = on dark bg, light = white fill on dark bg */
  variant?: "primary" | "outline" | "night" | "light";
  children: ReactNode;
  className?: string;
};

// 44px tall on touch screens (tap-target minimum), 36px from md up; control radius; text-sm.
const variants = {
  primary: "bg-btn border-btn-line text-night-ink hover:bg-black",
  outline: "bg-white border-line-strong text-ink-2 hover:bg-gray",
  night: "bg-night border-night-line text-night-ink hover:bg-night-line",
  light: "bg-white border-white text-ink-2 hover:bg-white/90",
};

export default function Button({
  href,
  variant = "primary",
  children,
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex h-11 items-center justify-center gap-1.5 rounded-control border px-3 text-sm font-medium transition-[color,background-color,border-color,scale] duration-(--duration-fast) ease-out active:scale-[0.98] md:h-9 ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
