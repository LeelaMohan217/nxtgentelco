import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";

type Props = {
  tag: string;
  title: string;
  description: string;
  href: string;
  /** reveal() props from the parent (data-reveal + stagger delay) */
  style?: CSSProperties;
  "data-reveal"?: "";
};

// One bordered cell (like attio's changelog cells): small tag, title, description.
// Hover: the cell tints and an arrow slides in from the bottom-left of its corner.
export default function SolutionCard({ tag, title, description, href, style, ...rest }: Props) {
  return (
    <Link
      href={href}
      style={style}
      {...rest}
      className="group flex min-h-[180px] flex-col gap-4 border-b border-line px-gutter py-6 transition-colors duration-(--duration-fast) last:border-b-0 hover:bg-gray sm:min-h-[220px] sm:border-r sm:even:border-r-0 sm:[&:nth-last-child(2)]:border-b-0 sm:py-7 lg:border-b-0 lg:even:border-r lg:last:border-r-0 xl:min-h-[260px]"
    >
      <span className="flex items-center justify-between">
        <span className="font-mono text-caption text-slate">{tag}</span>
        <ArrowUpRight
          size={16}
          aria-hidden
          className="-translate-x-1 translate-y-1 text-ink opacity-0 transition-[opacity,translate] duration-(--duration-base) ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
        />
      </span>
      <div>
        <p className="text-title text-ink">{title}</p>
        <p className="mt-1 text-body text-slate">{description}</p>
      </div>
    </Link>
  );
}
