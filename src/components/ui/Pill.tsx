import type { ReactNode } from "react";

// Small label chip above section headings ("Platform", "Connectivity" on attio.com)
export default function Pill({
  children,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  tone?: "light" | "night";
  className?: string;
}) {
  const tones = {
    light: "bg-hover text-slate-2",
    night: "bg-night-line text-night-text",
  };
  return (
    <p
      className={`inline-flex h-6 items-center rounded-lg px-1.5 text-[14px]/5 font-medium tracking-[-0.14px] ${tones[tone]} ${className}`}
    >
      {children}
    </p>
  );
}
