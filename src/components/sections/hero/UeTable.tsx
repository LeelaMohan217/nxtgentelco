const ROWS = [
  ["UE-0001", "N1 / NAS", "N1", "Active"],
  ["UE-0002", "N2 / NGAP", "N2", "Active"],
  ["UE-0003", "N4 / PFCP", "N4", "Idle"],
  ["UE-0004", "N3 / GTP-U", "N3", "Active"],
  ["UE-0005", "N2 / NGAP", "N2", "Idle"],
  ["UE-0006", "N4 / PFCP", "N4", "Active"],
];
const COLS = ["UE", "Session", "Interface", "Status"];

export default function UeTable() {
  return (
    <div className="mt-5 text-xs/4">
      <p className="mb-2 text-xs text-slate">Simulated UEs</p>
      <div className="overflow-x-auto"><div className="min-w-[380px]">
      <div className="grid grid-cols-4 border-b border-line pb-1.5 text-2xs text-slate">
        {COLS.map((c) => <span key={c}>{c}</span>)}
      </div>
      {ROWS.map(([ue, s, i, st], n) => (
        <div key={ue} className="grid h-8 grid-cols-4 items-center border-b border-line text-ink">
          <span>{ue}</span><span>{s}</span><span>{i}</span>
          <span className="flex items-center gap-1.5">
            {/* Active dots send out a soft ring now and then, out of step, so the table feels live */}
            <i
              className={`size-1.5 rounded-full ${st === "Active" ? "bg-[#12b76a] text-[#12b76a] motion-safe:animate-pulse-dot" : "bg-[#c9ced6]"}`}
              style={st === "Active" ? { animationDelay: `${n * 0.55}s` } : undefined}
            />
            {st}
          </span>
        </div>
      ))}
      </div></div>
    </div>
  );
}
