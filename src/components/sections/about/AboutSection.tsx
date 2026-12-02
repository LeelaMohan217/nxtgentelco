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
        <div className="px-[57px] pb-12 pt-[100px]">
          <Pill>{eyebrow}</Pill>
          <TwoToneHeading lead={ABOUT.title} className="mt-4 max-w-[760px]" />
        </div>
        <div className="grid grid-cols-1 border-y border-line md:grid-cols-2">
          <div className="flex min-h-[481px] flex-col px-[57px] pb-7 pt-14 md:border-r md:border-line">
            <CellText text={ABOUT.paragraphs[0]} splitAt=":" />
            <div className="flex flex-1 items-center justify-center py-8">
              <ConfigCard />
            </div>
          </div>
          <div className="flex min-h-[481px] flex-col border-t border-line px-[57px] pb-7 pt-14 md:border-t-0">
            <CellText text={ABOUT.paragraphs[1]} splitAt="," />
            <div className="flex flex-1 items-center justify-center py-8">
              <OrbitCard />
            </div>
          </div>
        </div>
        <div className="px-[57px] py-10">
          <Button href={ABOUT.cta.href} variant="outline">
            {ABOUT.cta.label}
          </Button>
        </div>
      </Frame>
    </section>
  );
}
