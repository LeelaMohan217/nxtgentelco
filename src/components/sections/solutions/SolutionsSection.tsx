import { reveal } from "@/components/motion/reveal";
import Button from "@/components/ui/Button";
import Frame from "@/components/ui/Frame";
import Pill from "@/components/ui/Pill";
import TwoToneHeading from "@/components/ui/TwoToneHeading";
import { CTA, SOLUTIONS, SOLUTIONS_SECTION } from "@/constants/content";
import SolutionCard from "./SolutionCard";

// Fine vertical-line texture band under the cards (as under attio's changelog row)
const hatch =
  "repeating-linear-gradient(90deg, #e4e7ec 0 1px, transparent 1px 9px)";

export default function SolutionsSection() {
  return (
    <section id="solutions" className="bg-white">
      <Frame>
        <div {...reveal()} className="px-gutter pb-section-gap pt-section">
          <Pill>{SOLUTIONS_SECTION.eyebrow}</Pill>
          <TwoToneHeading
            className="mt-4 max-w-[760px]"
            lead={SOLUTIONS_SECTION.lead}
            rest={SOLUTIONS_SECTION.rest}
          />
          <div className="mt-6">
            <Button href={CTA.secondary.href} variant="outline">
              {CTA.secondary.label}
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-1 border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {SOLUTIONS.items.map((item, i) => (
            <SolutionCard key={item.title} {...item} {...reveal(i)} />
          ))}
        </div>
        <div className="h-10 border-t border-line" style={{ backgroundImage: hatch }} />
      </Frame>
    </section>
  );
}
