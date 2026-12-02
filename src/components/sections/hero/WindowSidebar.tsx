import { ChevronDown, Search, Home, Layers, Smartphone, Network, Radio, PanelLeft, Command } from "lucide-react";
import { BRAND } from "@/constants/content";

const NAV = [
  { icon: Home, label: "Overview", active: true },
  { icon: Layers, label: "Sessions" },
  { icon: Smartphone, label: "UEs" },
  { icon: Network, label: "Interfaces" },
];
const IFACES = ["N1", "N2", "N3", "N4"];

export default function WindowSidebar() {
  return (
    <aside className="hidden w-[246px] shrink-0 lg:block px-2 pt-2 text-[13px]/4 text-ink">
      <div className="flex h-[34px] items-center justify-between px-2">
        <span className="flex items-center gap-2 text-[14px] font-semibold">
          <span className="flex size-[22px] items-center justify-center rounded-md bg-ink text-white"><Radio size={12} /></span>
          {BRAND}<ChevronDown size={12} />
        </span>
        <PanelLeft size={14} className="text-slate" />
      </div>
      <div className="mt-3 flex gap-1.5">
        <div className="flex h-7 flex-1 items-center gap-1.5 rounded-lg border border-line bg-white px-2 text-[12px]">
          <Command size={12} /> Quick Actions
        </div>
        <div className="flex size-7 items-center justify-center rounded-lg border border-line bg-white"><Search size={12} /></div>
      </div>
      <ul className="mt-3 space-y-0.5">
        {NAV.map(({ icon: I, label, active }) => (
          <li key={label} className={`flex h-[26px] items-center gap-2 rounded-lg px-2.5 text-[12px] ${active ? "bg-[#e9ebef]" : ""}`}>
            <I size={13} className="text-slate-2" /> {label}
          </li>
        ))}
      </ul>
      <p className="mt-4 flex items-center gap-1 px-2.5 text-[11px] text-slate"><ChevronDown size={10} /> Interfaces</p>
      <ul className="mt-1 space-y-0.5">
        {IFACES.map((n) => (
          <li key={n} className="flex h-[26px] items-center gap-2 px-2.5 text-[12px]">
            <span className="flex size-4 items-center justify-center rounded bg-white text-[8px] font-semibold text-brand ring-1 ring-line">{n}</span>
            {n} interface
          </li>
        ))}
      </ul>
    </aside>
  );
}
