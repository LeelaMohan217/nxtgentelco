import { reveal } from "@/components/motion/reveal";
import Button from "@/components/ui/Button";
import TwoToneHeading from "@/components/ui/TwoToneHeading";
import { CTA } from "@/constants/content";
import CtaWireframe from "./CtaWireframe";

export default function CtaBuild() {
  return (
    <div className="relative border-t border-night-line">
      <div className="grid lg:grid-cols-2">
        <div className="px-gutter py-10 lg:py-14 lg:pr-6">
          <div {...reveal()} className="flex min-h-[300px] flex-col justify-center border border-night-line px-5 py-8 sm:px-8 sm:py-10 lg:min-h-[340px]">
            <TwoToneHeading lead={CTA.title} tone="night" />
            <p className="mt-4 max-w-[520px] text-body text-night-muted">{CTA.description}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap *:w-full sm:*:w-auto">
              <Button href={CTA.primary.href} variant="light">{CTA.primary.label}</Button>
              <Button href={CTA.secondary.href} variant="night">{CTA.secondary.label}</Button>
            </div>
          </div>
        </div>
        <div className="relative hidden min-h-[450px] lg:block">
          <CtaWireframe />
        </div>
      </div>
    </div>
  );
}
