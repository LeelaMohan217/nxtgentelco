const GLYPHS = ["N1", "N2", "N3", "N4", "NAS", "NGAP", "PFCP", "GTP-U", "UDP", "IP"];

const MASK = "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)";
const KEYFRAMES = "@keyframes cta-marquee{to{transform:translateX(-50%)}}";

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className={`flex shrink-0 gap-4 pr-4 sm:gap-6 sm:pr-6 xl:gap-[30px] xl:pr-0 ${hidden ? "xl:hidden" : ""}`}
    >
      {GLYPHS.map((g) => (
        <div
          key={g}
          className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-night-line bg-gradient-to-b from-[#1f1f22] to-[#171719] font-mono text-[12px] font-medium text-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_8px_24px_rgba(0,0,0,0.4)] sm:size-20 sm:text-[14px] xl:size-24 xl:rounded-[20px] xl:text-[15px]"
        >
          {g}
        </div>
      ))}
    </div>
  );
}

export default function CtaTiles() {
  return (
    <div className="overflow-hidden" style={{ maskImage: MASK, WebkitMaskImage: MASK }}>
      <style>{KEYFRAMES}</style>
      <div className="flex w-max motion-safe:animate-[cta-marquee_40s_linear_infinite] xl:w-full xl:justify-center xl:animate-none">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
