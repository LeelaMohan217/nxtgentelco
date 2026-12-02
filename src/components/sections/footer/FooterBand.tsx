import Button from "@/components/ui/Button";
import TwoToneHeading from "@/components/ui/TwoToneHeading";
import { BRAND, FOOTER, HERO } from "@/constants/content";

export default function FooterBand() {
  return (
    <div className="flex h-[417px] flex-col items-center justify-center px-[57px] text-center">
      <TwoToneHeading
        tone="night"
        lead={BRAND}
        rest={FOOTER.tagline}
        className="max-w-[820px]"
      />
      <div className="mt-8 flex items-center gap-3">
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
