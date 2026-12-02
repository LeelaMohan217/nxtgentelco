import Frame from "@/components/ui/Frame";
import Logo from "@/components/ui/Logo";
import { BRAND, FOOTER } from "@/constants/content";
import FooterBand from "./FooterBand";
import FooterBottomBar from "./FooterBottomBar";
import FooterColumn from "./FooterColumn";

export default function FooterSection() {
  return (
    <footer className="bg-night text-night-text">
      <Frame tone="night">
        <FooterBand />
        <div className="border-t border-night-line">
          <div className="flex justify-between px-[57px] pb-24 pt-[81px]">
            <p className="flex items-center gap-2.5 font-display text-[20px]/7 font-semibold tracking-[-0.2px] text-night-ink">
              <Logo className="h-6 w-auto" />
              {BRAND}
            </p>
            <div className="flex w-[675px] gap-0">
              {FOOTER.columns.map((c) => (
                <FooterColumn key={c.title} title={c.title} links={c.links} />
              ))}
            </div>
          </div>
          <FooterBottomBar />
        </div>
      </Frame>
    </footer>
  );
}
