import type { ReactNode } from "react";

// The 1352px page frame with 1px vertical rails that runs through every section on attio.com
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
