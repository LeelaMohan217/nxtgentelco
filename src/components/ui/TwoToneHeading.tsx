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

// lg = section heading (text-h2, 28->40px) · md = panel heading (text-h3, 20->24px)
const sizes = {
  lg: "text-h2",
  md: "text-h3",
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
  const restColor = tone === "night" ? "text-night-muted" : "text-slate";
  return (
    <Tag className={`font-display font-medium ${sizes[size]} ${className}`}>
      <span className={leadColor}>{lead}</span>
      {rest ? <> <span className={restColor}>{rest}</span></> : null}
    </Tag>
  );
}
