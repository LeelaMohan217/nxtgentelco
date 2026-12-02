import CountUp from "@/components/motion/CountUp";
import Frame from "@/components/ui/Frame";
import { STATS } from "@/constants/content";

export default function StatsGrid() {
  return (
    <section className="border-y border-line bg-gray">
      <Frame>
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`flex h-[120px] flex-col items-center justify-center ${i % 2 === 1 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""} ${i > 0 ? "lg:border-l lg:border-line" : ""}`}
            >
              <p className="font-display text-stat font-semibold text-ink">
                <CountUp value={s.value} />
              </p>
              <p className="text-sm text-slate">{s.label}</p>
            </div>
          ))}
        </div>
      </Frame>
    </section>
  );
}
