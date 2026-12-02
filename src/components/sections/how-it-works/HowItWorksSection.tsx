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
        <div className="px-gutter pb-section-gap pt-section">
          <Pill>{HOW_IT_WORKS.eyebrow}</Pill>
          <TwoToneHeading className="mt-4 max-w-[760px]" lead={HOW_IT_WORKS.lead} rest={HOW_IT_WORKS.rest} />
        </div>
        <ol className="grid grid-cols-1 border-y border-line md:grid-cols-3">
          {HOW_IT_WORKS.steps.map((step, i) => {
            const Icon = ICONS[step.icon];
            return (
              <li
                key={step.title}
                className="flex flex-col border-b border-line px-gutter py-8 last:border-b-0 md:border-b-0 md:border-r md:py-10 md:last:border-r-0 xl:py-12"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-control border border-line bg-gray text-ink">
                    <Icon size={18} strokeWidth={1.75} aria-hidden />
                  </span>
                  <span className="font-mono text-caption text-slate" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 text-title text-ink">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="mb-6 mt-1 max-w-[420px] text-body text-slate">{step.description}</p>
                {/* mt-auto pins the chips to one baseline across the three columns */}
                <p className="mt-auto self-start rounded-md bg-hover px-2 py-1 font-mono text-xs text-slate-2">
                  {step.detail}
                </p>
              </li>
            );
          })}
        </ol>
      </Frame>
    </section>
  );
}
