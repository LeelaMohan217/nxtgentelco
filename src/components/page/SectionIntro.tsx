import { reveal } from "@/components/motion/reveal";
import Pill from "@/components/ui/Pill";
import TwoToneHeading from "@/components/ui/TwoToneHeading";

/** Eyebrow pill + two-tone h2 at the top of a section: the same block every homepage section uses. */
export default function SectionIntro({
  eyebrow,
  lead,
  rest,
  className = "",
}: {
  eyebrow?: string;
  lead: string;
  rest?: string;
  className?: string;
}) {
  return (
    <div {...reveal()} className={`px-gutter pb-section-gap pt-section ${className}`}>
      {eyebrow ? <Pill>{eyebrow}</Pill> : null}
      <TwoToneHeading className={`max-w-[760px] ${eyebrow ? "mt-4" : ""}`} lead={lead} rest={rest} />
    </div>
  );
}
