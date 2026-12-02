import Frame from "@/components/ui/Frame";
import CtaBuild from "./CtaBuild";
import CtaConnect from "./CtaConnect";

const grid =
  "repeating-linear-gradient(90deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 6px)";

export default function CtaSection() {
  return (
    <section className="border-b border-night-line bg-night" style={{ backgroundImage: grid }}>
      <Frame tone="night" className="bg-night/60">
        <CtaConnect />
        <CtaBuild />
        <div className="h-[120px] border-t border-night-line" />
      </Frame>
    </section>
  );
}
