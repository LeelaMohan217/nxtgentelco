import type { ReactNode } from "react";

type Props = {
  /** Dark (first) part of the heading */
  lead: ReactNode;
  /** Slate-grey (second) part */
  rest?: ReactNode;
  size?: "lg" | "md";
  tone?: "light" | "night";
  as?: "h1" | "h2" | "h3";
  className?: string;
};

// lg = section heading 40/44/-0.4 · md = card/panel heading 24/27.6/-0.24 (measured from attio.com)
const sizes = {
  lg: "text-h2",
  md: "text-[20px]/6 tracking-[-0.2px] sm:text-[24px]/[27.6px] sm:tracking-[-0.24px]",
};

export default function TwoToneHeading({
  lead,
  rest,
  size = "lg",
  tone = "light",
  as: Tag = "h2",
  className = "",
}: Props) {
  const leadColor = tone === "night" ? "text-night-ink" : "text-ink";
  return (
    <Tag className={`font-display font-medium ${sizes[size]} ${className}`}>
      <span className={leadColor}>{lead}</span>
      {rest ? <> <span className="text-slate">{rest}</span></> : null}
    </Tag>
  );
}
