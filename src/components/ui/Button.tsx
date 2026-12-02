import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  /** primary = dark fill, outline = white w/ border, night = on dark bg, light = white fill on dark bg */
  variant?: "primary" | "outline" | "night" | "light";
  children: ReactNode;
  className?: string;
};

// Measured from attio.com: 36px tall, 10px radius, 14px/20px, -0.07px tracking
const variants = {
  primary: "bg-btn border-btn-line text-[#f3f4f6] hover:bg-black",
  outline: "bg-white border-[#cad0d9] text-ink-2 hover:bg-gray",
  night: "bg-night border-night-line text-[#edeff3] hover:bg-night-line",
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
      className={`inline-flex h-10 items-center md:h-9 justify-center gap-1.5 rounded-[10px] border px-3 text-[14px]/5 font-medium tracking-[-0.07px] transition-colors ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
