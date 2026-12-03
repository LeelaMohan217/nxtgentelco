import type { ReactNode } from "react";
import CopyButton from "@/components/ui/CopyButton";
import { ABOUT } from "@/constants/content";

// "string" (+ optional ":" = JSON key) | number | bare YAML key before ":"
const TOKEN = /("[^"]*")(\s*:)?|(\b\d+(?:\.\d+)?\b)|(^\s*[A-Za-z_]+(?=:))/g;

function highlight(line: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let k = 0;
  for (const m of line.matchAll(TOKEN)) {
    const idx = m.index ?? 0;
    if (idx > last) out.push(line.slice(last, idx));
    const cls = m[3] ? "text-amber-700" : m[2] || m[4] ? "text-brand" : "text-emerald-700";
    out.push(<span key={k++} className={cls}>{m[1] ?? m[3] ?? m[4]}</span>);
    if (m[2]) out.push(m[2]);
    last = idx + m[0].length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
}

/** A small editor-style card showing a config file. Defaults to the About section's JSON. */
export default function ConfigCard({
  file = ABOUT.configFile,
  code = ABOUT.config,
  className = "max-w-[400px]",
}: {
  file?: string;
  code?: string;
  className?: string;
}) {
  return (
    <div className={`relative w-full overflow-hidden rounded-xl border border-line bg-white shadow-card ${className}`}>
      <div className="flex items-center justify-between border-b border-line bg-gray pr-1.5">
        <span className="border-r border-line bg-white px-3 py-2 font-mono text-xs text-ink-2">{file}</span>
        <CopyButton text={code} className="h-6" />
      </div>
      <pre className="max-h-[300px] overflow-x-auto overflow-y-hidden px-4 py-3 font-mono text-xs text-slate-2">
        {code.split("\n").map((l, n) => (
          <div key={n} className="whitespace-pre">
            {highlight(l)}
          </div>
        ))}
      </pre>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent" />
    </div>
  );
}
