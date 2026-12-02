import { Settings, CircleHelp, Home } from "lucide-react";
import UeTable from "./UeTable";

const MINI = [
  ["Virtual UEs", "10K+"],
  ["Accuracy", "99.9%"],
  ["Throughput", "40Gbps"],
];

export default function WindowMain() {
  return (
    <main className="flex-1 overflow-hidden rounded-tl-lg border-l border-t border-line bg-white">
      <div className="flex h-[42px] items-center justify-between border-b border-line px-3.5 text-[12px] text-ink">
        <span className="flex items-center gap-1.5"><Home size={12} /> Home</span>
        <span className="flex items-center gap-4 text-slate">
          <span className="flex items-center gap-1"><Settings size={12} />Configure</span>
          <span className="flex items-center gap-1"><CircleHelp size={12} />Help</span>
        </span>
      </div>
      <div className="px-[100px] pt-[42px]">
        <h3 className="text-[16px]/5 font-semibold text-ink">Good morning, 5G-SA Core</h3>
        <div className="mt-5 grid grid-cols-3 gap-3">
          {MINI.map(([l, v]) => (
            <div key={l} className="rounded-lg border border-line px-3 py-2">
              <p className="text-[11px] text-slate">{l}</p>
              <p className="font-display text-[18px]/6 font-semibold text-ink">{v}</p>
            </div>
          ))}
        </div>
        <UeTable />
      </div>
    </main>
  );
}
