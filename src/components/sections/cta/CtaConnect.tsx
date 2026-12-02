import { reveal } from "@/components/motion/reveal";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Pill from "@/components/ui/Pill";
import { CAPABILITIES, PROTOCOL_STACK } from "@/constants/content";
import CtaTiles from "./CtaTiles";

export default function CtaConnect() {
  const item = CAPABILITIES.items[4];
  return (
    <div className="flex flex-col items-center px-gutter pb-section pt-section text-center">
      <div {...reveal()} className="flex flex-col items-center">
      <Pill tone="night">{PROTOCOL_STACK.eyebrow}</Pill>
      <h2 className="mt-4 font-display text-h2 font-medium text-night-ink">
        {item.title}
      </h2>
      <p className="mt-3 max-w-[340px] text-body text-night-muted">{item.description}</p>
      <Button href={PROTOCOL_STACK.cta.href} variant="night" className="mt-8">
        {PROTOCOL_STACK.cta.label} <ArrowRight size={13} aria-hidden />
      </Button>
      </div>
      <div {...reveal(2)} className="mt-14 w-full sm:mt-[72px] xl:mt-[92px]">
        <CtaTiles />
      </div>
    </div>
  );
}
