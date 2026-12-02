import type { ReactNode } from "react";
import { ABOUT } from "@/constants/content";

const TOKEN = /("[^"]*")(\s*:)?|(\b\d+\b)/g;

function highlight(line: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let k = 0;
  for (const m of line.matchAll(TOKEN)) {
    const idx = m.index ?? 0;
    if (idx > last) out.push(line.slice(last, idx));
    const cls = m[3] ? "text-amber-600" : m[2] ? "text-brand" : "text-emerald-600";
    out.push(<span key={k++} className={cls}>{m[1] ?? m[3]}</span>);
    if (m[2]) out.push(m[2]);
    last = idx + m[0].length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
}

export default function ConfigCard() {
  return (
    <div className="relative w-full max-w-[400px] overflow-hidden rounded-xl border border-line bg-white shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
      <div className="flex border-b border-line bg-gray">
        <span className="border-r border-line bg-white px-3 py-2 font-mono text-[12px] text-ink-2">
          {ABOUT.configFile}
        </span>
      </div>
      <pre className="max-h-[300px] overflow-x-auto overflow-y-hidden px-4 py-3 font-mono text-[12px]/[18px] text-slate-2">
        {ABOUT.config.split("\n").map((l, n) => (
          <div key={n} className="whitespace-pre">{highlight(l)}</div>
        ))}
      </pre>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent" />
    </div>
  );
}
