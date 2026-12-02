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
        <div className="px-gutter pb-10 pt-16 md:pb-14 md:pt-24 xl:pb-[81px] xl:pt-[150px]">
          <Pill>{eyebrow}</Pill>
          <TwoToneHeading
            className="mt-5 xl:mt-[26px] max-w-[896px]"
            lead={CAPABILITIES.title}
            rest={CAPABILITIES.description}
          />
        </div>
        <CapabilitiesTabs />
      </Frame>
    </section>
  );
}
