import { reveal } from "@/components/motion/reveal";
import Frame from "@/components/ui/Frame";
import Pill from "@/components/ui/Pill";
import Button from "@/components/ui/Button";
import TwoToneHeading from "@/components/ui/TwoToneHeading";
import { ABOUT } from "@/constants/content";
import CellText from "./CellText";
import ConfigCard from "./ConfigCard";
import OrbitCard from "./OrbitCard";

const eyebrow = ABOUT.eyebrow.charAt(0) + ABOUT.eyebrow.slice(1).toLowerCase();

export default function AboutSection() {
  return (
    <section id="about" className="bg-gray">
      <Frame className="bg-gray">
        <div {...reveal()} className="px-gutter pb-section-gap pt-section">
          <Pill>{eyebrow}</Pill>
          <TwoToneHeading lead={ABOUT.title} className="mt-4 max-w-[760px]" />
        </div>
        <div className="grid grid-cols-1 border-y border-line md:grid-cols-2">
          <div {...reveal()} className="flex min-h-[400px] flex-col px-gutter pb-5 pt-10 md:min-h-[440px] md:border-r md:border-line md:pb-7 md:pt-14 xl:min-h-[481px]">
            <CellText text={ABOUT.paragraphs[0]} splitAt=":" />
            <div className="flex flex-1 items-center justify-center py-8">
              <ConfigCard />
            </div>
          </div>
          <div {...reveal(1)} className="flex min-h-[400px] flex-col border-t border-line px-gutter pb-5 pt-10 md:min-h-[440px] md:border-t-0 md:pb-7 md:pt-14 xl:min-h-[481px]">
            <CellText text={ABOUT.paragraphs[1]} splitAt="," />
            <div className="flex flex-1 items-center justify-center py-8">
              <OrbitCard />
            </div>
          </div>
        </div>
        <div {...reveal()} className="px-gutter py-8 md:py-10">
          <Button href={ABOUT.cta.href} variant="outline">
            {ABOUT.cta.label}
          </Button>
        </div>
      </Frame>
    </section>
  );
}
