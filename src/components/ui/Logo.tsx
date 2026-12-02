// NxtGenTelco mark: a rounded block with a wedge cut from the top-left to the bottom-right.
// Traced from the supplied artwork (scripts/logo-fit.mjs). Colour comes from `currentColor`.
// `stretch` lets the mark take an explicit width/height (narrower than its natural 260:196 ratio).
export default function Logo({ className = "", stretch = false }: { className?: string; stretch?: boolean }) {
  return (
    <svg
      viewBox="0 0 260 196"
      preserveAspectRatio={stretch ? "none" : undefined}
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M28 0H232C245 0 260 16 260 28V186L28 21L113 138L123 153Q129 165 126 177Q123 189 113 194Q109 196 101 196H0V28C0 16 15 0 28 0Z" />
    </svg>
  );
}
