import type { ReactNode } from "react";
import { reveal } from "@/components/motion/reveal";

/**
 * Bordered grid of equal cells (the site's "stats row" look). The 1px gaps over a line-coloured
 * background draw every divider, whatever the column count.
 */
export function CellGrid({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`grid gap-px border-y border-line bg-line ${className}`}>{children}</div>;
}

/**
 * One cell. The cell itself stays opaque and only its content fades up (staggered by `index`):
 * fading the whole cell would let the line-coloured grid background flash through it.
 */
export function Cell({
  index = 0,
  tone = "white",
  className = "",
  children,
}: {
  index?: number;
  tone?: "white" | "gray";
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`px-gutter py-8 md:py-10 ${tone === "gray" ? "bg-gray" : "bg-white"} ${className}`}>
      <div {...reveal(index)} className="flex h-full flex-col">
        {children}
      </div>
    </div>
  );
}
