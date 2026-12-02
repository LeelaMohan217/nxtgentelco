import { MOCKS } from "./mockData";

const SELECTED = 5;
const GRID = "grid px-4 h-9 items-center gap-2 text-[14px]/5 grid-cols-[1.1fr_1fr_1fr] sm:grid-cols-[1.1fr_1fr_0.8fr_1fr]";

export default function CapabilityMock({ index }: { index: number }) {
  const m = MOCKS[index];
  return (
    <div className="relative mx-auto w-full xl:w-[720px]">
      <div className="w-full overflow-hidden xl:w-[600px] rounded-xl border border-line bg-white shadow-[0_8px_32px_rgba(0,0,0,.08)]">
        <div className="flex h-12 items-center gap-2 px-4 text-[14px]/5 text-ink">
          <span className="size-3.5 rounded-[3px] bg-brand" />
          {m.window}
        </div>
        <div className={`${GRID} border-y border-line text-ink`}>
          {m.cols.map((c) => (
            <span key={c} className={`truncate ${c === m.cols[2] ? "hidden sm:block" : ""}`}>{c}</span>
          ))}
        </div>
        {m.rows.map((r, i) => (
          <div
            key={i}
            className={`${GRID} border-b border-line last:border-b-0 ${i === SELECTED ? "bg-brand/5" : ""}`}
          >
            {r.map((c, j) => (
              <span
                key={j}
                className={`truncate ${j === 2 ? "hidden sm:block" : ""} ${
                  j === 3 ? (c === "Active" ? "text-emerald-600" : "text-slate") : j === 0 ? "text-ink" : "text-slate-2"
                }`}
              >
                {c}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-4 w-full max-w-[320px] xl:absolute xl:-top-8 xl:right-0 xl:mt-0 xl:w-[250px] xl:max-w-none rounded-xl border border-line bg-white p-3 shadow-[0_8px_32px_rgba(0,0,0,.08)]">
        <p className="text-[12px]/4 text-slate">{m.card.label}</p>
        <p className="mt-1 text-[16px]/5 text-ink">{m.card.title}</p>
        <dl className="mt-3 space-y-2 rounded-lg border border-line p-3 text-[14px]/5">
          {m.card.facts.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-3">
              <dt className="text-slate">{k}</dt>
              <dd className="text-right text-ink">{v}</dd>
            </div>
          ))}
        </dl>
        <span className="mt-3 inline-flex h-7 items-center rounded-lg bg-brand px-3 text-[14px]/5 text-white">Run</span>
      </div>
    </div>
  );
}
