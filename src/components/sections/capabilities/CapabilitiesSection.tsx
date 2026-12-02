import { reveal } from "@/components/motion/reveal";
import Frame from "@/components/ui/Frame";
import Pill from "@/components/ui/Pill";
import TwoToneHeading from "@/components/ui/TwoToneHeading";
import { CAPABILITIES } from "@/constants/content";
import CapabilitiesTabs from "./CapabilitiesTabs";

export default function CapabilitiesSection() {
  const eyebrow = CAPABILITIES.eyebrow.charAt(0) + CAPABILITIES.eyebrow.slice(1).toLowerCase();
  return (
    <section id="capabilities" className="bg-gray">
      <Frame>
        <div {...reveal()} className="px-gutter pb-section-gap pt-section">
          <Pill>{eyebrow}</Pill>
          <TwoToneHeading
            className="mt-4 max-w-[896px]"
            lead={CAPABILITIES.title}
            rest={CAPABILITIES.description}
          />
        </div>
        <div {...reveal()}>
          <CapabilitiesTabs />
        </div>
      </Frame>
    </section>
  );
}
