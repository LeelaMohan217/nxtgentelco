import { reveal } from "@/components/motion/reveal";
import { Code, FlaskConical, GraduationCap, RadioTower, Server, type LucideIcon } from "lucide-react";
import Frame from "@/components/ui/Frame";
import { AUDIENCE } from "@/constants/content";

const ICONS: Record<(typeof AUDIENCE.items)[number]["icon"], LucideIcon> = {
  "radio-tower": RadioTower,
  server: Server,
  code: Code,
  flask: FlaskConical,
  "graduation-cap": GraduationCap,
};

// Bordered-cell band (same language as the stats row) placed after About: a label cell, then one
// cell per audience.
// 1 label + 5 audiences = 6 cells, which fills 2 columns (phones), 3 (tablets) and 6 (desktop)
// with no empty cell. The 1px gaps over a bg-line background draw every divider.
export default function AudienceStrip() {
  return (
    <section aria-label="Who it's for" className="border-y border-line bg-white">
      <Frame>
        <ul
          {...reveal()}
          className="grid grid-cols-2 gap-px bg-line md:grid-cols-3 lg:grid-cols-[minmax(0,1.3fr)_repeat(5,minmax(0,1fr))]"
        >
          <li className="flex min-h-24 items-center bg-white py-5 pl-gutter pr-5 text-sm">
            <p className="max-w-[220px]">
              <span className="text-ink">{AUDIENCE.lead}</span>{" "}
              <span className="text-slate">{AUDIENCE.rest}</span>
            </p>
          </li>
          {AUDIENCE.items.map(({ icon, label }) => {
            const Icon = ICONS[icon];
            return (
              <li
                key={label}
                className="flex min-h-24 flex-col items-center justify-center gap-2 bg-white px-4 py-5 text-center"
              >
                <Icon size={20} strokeWidth={1.5} aria-hidden className="text-slate" />
                <span className="text-sm font-medium text-ink-2">{label}</span>
              </li>
            );
          })}
        </ul>
      </Frame>
    </section>
  );
}
