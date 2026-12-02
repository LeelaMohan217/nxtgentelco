import { reveal } from "@/components/motion/reveal";
import { Activity, FileCode, GitBranch, type LucideIcon } from "lucide-react";
import Frame from "@/components/ui/Frame";
import Pill from "@/components/ui/Pill";
import TwoToneHeading from "@/components/ui/TwoToneHeading";
import { HOW_IT_WORKS } from "@/constants/content";

const ICONS: Record<(typeof HOW_IT_WORKS.steps)[number]["icon"], LucideIcon> = {
  "file-code": FileCode,
  activity: Activity,
  "git-branch": GitBranch,
};

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-white">
      <Frame>
        <div {...reveal()} className="px-gutter pb-section-gap pt-section">
          <Pill>{HOW_IT_WORKS.eyebrow}</Pill>
          <TwoToneHeading className="mt-4 max-w-[760px]" lead={HOW_IT_WORKS.lead} rest={HOW_IT_WORKS.rest} />
        </div>
        <ol className="grid grid-cols-1 border-y border-line md:grid-cols-3">
          {HOW_IT_WORKS.steps.map((step, i) => {
            const Icon = ICONS[step.icon];
            return (
              <li
                key={step.title}
                {...reveal(i)}
                className="flex flex-col border-b border-line px-gutter py-8 last:border-b-0 md:border-b-0 md:border-r md:py-10 md:last:border-r-0 xl:py-12"
              >
                {/* step label: inline icon + text, same treatment as the "Built for" strip */}
                <p className="flex items-center gap-2 text-sm font-medium text-slate">
                  <Icon size={16} strokeWidth={1.75} aria-hidden className="shrink-0" />
                  Step {i + 1}
                </p>
                <h3 className="mt-3 text-title text-ink">{step.title}</h3>
                <p className="mb-6 mt-1 max-w-[420px] text-body text-slate">{step.description}</p>
                {/* the site's standard pill; mt-auto lines the pills up across the three columns */}
                <Pill className="mt-auto self-start">{step.detail}</Pill>
              </li>
            );
          })}
        </ol>
      </Frame>
    </section>
  );
}
