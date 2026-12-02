import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Pill from "@/components/ui/Pill";
import { CAPABILITIES } from "@/constants/content";
import CtaTiles from "./CtaTiles";

export default function CtaConnect() {
  const item = CAPABILITIES.items[4];
  return (
    <div className="flex flex-col items-center px-gutter pb-14 pt-20 sm:pb-20 sm:pt-28 xl:pb-[100px] xl:pt-[148px] text-center">
      <Pill tone="night">Protocol stack</Pill>
      <h2 className="mt-5 font-display text-[28px]/9 sm:text-[34px]/10 xl:text-[40px]/11 font-medium tracking-[-0.4px] text-night-ink">
        {item.title}
      </h2>
      <p className="mt-3 max-w-[340px] text-[15px]/[22px] sm:text-[16px]/[22px] text-slate">{item.description}</p>
      <Button href="/products" variant="night" className="mt-8 text-[13px]">
        Explore the stack <ArrowRight size={13} />
      </Button>
      <div className="mt-14 w-full sm:mt-[72px] xl:mt-[92px]">
        <CtaTiles />
      </div>
    </div>
  );
}
