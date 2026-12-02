import { Radio } from "lucide-react";

const CHIPS = [
  { t: "5G-SA", c: "bg-[#e8f0ff] text-[#245bc2] border-[#cfe0ff]", p: "left-[2%] top-[28%]" },
  { t: "N1", c: "bg-[#fff6c2] text-[#8a6a00] border-[#f6e58d]", p: "right-[2%] top-[12%]" },
  { t: "PFCP", c: "bg-[#e0f8ec] text-[#117a4a] border-[#b9ecd2]", p: "left-[0%] bottom-[10%]" },
  { t: "GTP-U", c: "bg-[#f0eaff] text-[#5b36b5] border-[#dccffa]", p: "right-[4%] bottom-[6%]" },
];

export default function OrbitCard() {
  return (
    <div className="relative aspect-square w-full max-w-[300px]">
      <span className="absolute inset-0 rounded-full border border-line/70" />
      <span className="absolute inset-[16%] rounded-full border border-line" />
      <span className="absolute left-1/2 top-1/2 flex h-[37%] w-[37%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
        <Radio className="h-[30%] w-[30%] text-ink" strokeWidth={1.5} />
      </span>
      {CHIPS.map((c) => (
        <span
          key={c.t}
          className={`absolute rounded-lg border px-2.5 py-1 text-[12px]/5 sm:px-3 sm:text-[13px]/5 ${c.c} ${c.p}`}
        >
          {c.t}
        </span>
      ))}
    </div>
  );
}
