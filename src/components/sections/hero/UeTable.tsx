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
    <div className="mt-5 text-[12px]/4">
      <p className="mb-2 text-[12px] text-slate">Simulated UEs</p>
      <div className="overflow-x-auto"><div className="min-w-[380px]">
      <div className="grid grid-cols-4 border-b border-line pb-1.5 text-[11px] text-slate">
        {COLS.map((c) => <span key={c}>{c}</span>)}
      </div>
      {ROWS.map(([ue, s, i, st]) => (
        <div key={ue} className="grid h-8 grid-cols-4 items-center border-b border-line text-ink">
          <span>{ue}</span><span>{s}</span><span>{i}</span>
          <span className="flex items-center gap-1.5">
            <i className={`size-1.5 rounded-full ${st === "Active" ? "bg-[#12b76a]" : "bg-[#c9ced6]"}`} />{st}
          </span>
        </div>
      ))}
      </div></div>
    </div>
  );
}
