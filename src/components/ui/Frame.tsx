import type { ReactNode } from "react";

// The page frame (now full width, see --container-frame) with 1px vertical rails at its edges
export default function Frame({
  children,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  tone?: "light" | "night";
  className?: string;
}) {
  const rail = tone === "night" ? "border-night-line" : "border-line";
  return (
    <div
      className={`mx-auto w-full max-w-frame border-x ${rail} ${className}`}
    >
      {children}
    </div>
  );
}
