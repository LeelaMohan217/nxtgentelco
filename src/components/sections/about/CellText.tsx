// Attio's cell text: a dark 18px title on its own line, then a lighter 16px description below.
// The paragraph is split at `splitAt` — text before it is the title, text after it the description.
export default function CellText({ text, splitAt }: { text: string; splitAt: string }) {
  const i = text.indexOf(splitAt);
  const title = i < 0 ? text : text.slice(0, i);
  const rest = i < 0 ? "" : text.slice(i + 1).trim();
  const description = rest.charAt(0).toUpperCase() + rest.slice(1);
  return (
    <div>
      <p className="text-[18px]/[22px] tracking-[-0.18px] text-ink">{title}</p>
      {description && (
        <p className="mt-1 max-w-[440px] text-[16px]/[22px] tracking-[-0.16px] text-[#8f99a8]">
          {description}
        </p>
      )}
    </div>
  );
}
