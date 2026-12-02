import Button from "@/components/ui/Button";
import TwoToneHeading from "@/components/ui/TwoToneHeading";
import { CTA } from "@/constants/content";
import CtaWireframe from "./CtaWireframe";

export default function CtaBuild() {
  return (
    <div className="relative border-t border-night-line">
      <div className="grid lg:grid-cols-2">
        <div className="px-6 py-14 lg:pl-14">
          <div className="flex min-h-[340px] flex-col justify-center border border-night-line px-8 py-10">
            <TwoToneHeading lead={CTA.title} tone="night" />
            <p className="mt-4 max-w-[520px] text-[16px]/[22px] text-slate">{CTA.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={CTA.primary.href} variant="light">{CTA.primary.label}</Button>
              <Button href={CTA.secondary.href} variant="night">{CTA.secondary.label}</Button>
            </div>
          </div>
        </div>
        <div className="relative min-h-[450px]">
          <CtaWireframe />
        </div>
      </div>
    </div>
  );
}
