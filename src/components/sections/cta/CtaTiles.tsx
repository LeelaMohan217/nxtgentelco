const GLYPHS = ["N1", "N2", "N3", "N4", "NAS", "NGAP", "PFCP", "GTP-U", "UDP", "IP"];

export default function CtaTiles() {
  return (
    <div
      className="flex justify-center gap-[30px] overflow-hidden"
      style={{
        maskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
        WebkitMaskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
      }}
    >
      {GLYPHS.map((g) => (
        <div
          key={g}
          className="flex size-24 shrink-0 items-center justify-center rounded-[20px] border border-night-line bg-gradient-to-b from-[#1f1f22] to-[#171719] font-mono text-[15px] font-medium text-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_8px_24px_rgba(0,0,0,0.4)]"
        >
          {g}
        </div>
      ))}
    </div>
  );
}
