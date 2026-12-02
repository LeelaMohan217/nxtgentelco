import Frame from "@/components/ui/Frame";
import Logo from "@/components/ui/Logo";
import { BRAND, FOOTER } from "@/constants/content";
import FooterBand from "./FooterBand";
import FooterBottomBar from "./FooterBottomBar";
import FooterColumn from "./FooterColumn";

// Layout measured from attio.com's footer (1400px): full-width 1px top line, 25px side padding,
// logo block = 1/3, four 225px link columns = 2/3, social + legal bar underneath.
export default function FooterSection() {
  return (
    <footer className="bg-night text-night-text">
      <Frame tone="night">
        <FooterBand />
      </Frame>
      <div className="border-t border-night-line">
        <div className="mx-auto w-full max-w-frame border-x border-transparent px-gutter pb-8 pt-12 sm:pt-16 xl:pb-[41px] xl:pt-[80px]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_2fr] lg:gap-0">
            {/* brand lockup: icon 0.9em x 1em, 0.5em gap (same ratios as the navbar) */}
            <p className="flex h-7 items-center gap-[0.5em] font-display text-[20px]/7 font-semibold tracking-[-0.01em] text-night-ink">
              <Logo stretch className="h-[0.9em] w-[1em] shrink-0" />
              {BRAND}
            </p>
            <div className="grid grid-cols-2 gap-y-6 md:grid-cols-4 md:gap-y-0">
              {FOOTER.columns.map((c) => (
                <FooterColumn key={c.title} title={c.title} links={c.links} />
              ))}
            </div>
          </div>
          <FooterBottomBar />
        </div>
      </div>
    </footer>
  );
}
