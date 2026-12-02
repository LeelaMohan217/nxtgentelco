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

// Sits where a customer-logo strip usually goes: who the product is for, in muted "logo" styling.
export default function AudienceStrip() {
  return (
    <section aria-label="Who it's for" className="border-b border-line bg-white">
      <Frame>
        <div className="flex flex-col items-center gap-5 px-gutter py-8 md:py-10">
          <p className="text-center text-sm text-slate">{AUDIENCE.label}</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 xl:gap-x-12">
            {AUDIENCE.items.map(({ icon, label }) => {
              const Icon = ICONS[icon];
              return (
                <li key={label} className="flex items-center gap-2 text-nav text-slate-2">
                  <Icon size={18} strokeWidth={1.75} aria-hidden className="shrink-0 text-slate" />
                  {label}
                </li>
              );
            })}
          </ul>
        </div>
      </Frame>
    </section>
  );
}
