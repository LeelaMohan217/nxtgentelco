import { reveal } from "@/components/motion/reveal";
import Button from "@/components/ui/Button";
import TwoToneHeading from "@/components/ui/TwoToneHeading";
import { BRAND, FOOTER, HERO } from "@/constants/content";

export default function FooterBand() {
  return (
    <div {...reveal()} className="flex min-h-[300px] flex-col items-center justify-center px-gutter py-16 text-center sm:py-20 xl:h-[417px] xl:py-0">
      <TwoToneHeading
        tone="night"
        lead={BRAND}
        rest={FOOTER.tagline}
        className="w-full max-w-[820px]"
      />
      <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
        <Button href={HERO.primaryCta.href} variant="night">
          {HERO.primaryCta.label}
        </Button>
        <Button href={HERO.navCta.href} variant="light">
          {HERO.navCta.label}
        </Button>
      </div>
    </div>
  );
}
