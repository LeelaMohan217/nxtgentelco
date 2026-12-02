import Link from "next/link";
import MobileNav from "./MobileNav";
import SolutionsMenu from "./SolutionsMenu";
import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import { BRAND, HERO, NAV_LINKS } from "@/constants/content";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <nav className="mx-auto flex h-[67px] w-full max-w-frame items-center border-x border-transparent px-gutter">
        {/* Same lockup as the footer, sized in em so the ratios hold: icon 0.9em tall x 1em wide,
            0.5em gap, -0.01em tracking. Same 20px size as the footer. */}
        <Link
          href="/"
          className="flex h-10 shrink-0 items-center gap-[0.5em] font-display text-[20px] font-semibold tracking-[-0.01em] text-ink"
        >
          <Logo stretch className="h-[0.9em] w-[1em] shrink-0" />
          <span>{BRAND}</span>
        </Link>
        <ul className="relative ml-12 hidden lg:flex items-center gap-1.5">
          <SolutionsMenu />
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="flex h-9 items-center rounded-[10px] border border-transparent px-3 text-[15px]/[22px] font-medium text-ink-2 transition-colors hover:bg-hover"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="ml-auto hidden lg:block">
          <Button href={HERO.navCta.href}>{HERO.navCta.label}</Button>
        </div>
      <MobileNav />
      </nav>
    </header>
  );
}
