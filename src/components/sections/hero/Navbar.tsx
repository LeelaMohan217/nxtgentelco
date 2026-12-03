import Link from "next/link";
import MobileNav from "./MobileNav";
import { NavHeader, NavLinks } from "./NavChrome";
import SolutionsMenu from "./SolutionsMenu";
import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import { BRAND, HERO } from "@/constants/content";

export default function Navbar() {
  return (
    <NavHeader>
      <nav className="mx-auto flex h-[67px] w-full max-w-frame items-center border-x border-transparent px-gutter">
        {/* Same lockup as the footer, sized in em so the ratios hold: icon 0.9em tall x 1em wide,
            0.5em gap. Same 20px size as the footer. */}
        <Link
          href="/"
          className="flex h-11 shrink-0 items-center gap-[0.5em] font-display text-xl font-semibold text-ink"
        >
          <Logo stretch className="h-[0.9em] w-[1em] shrink-0" />
          <span>{BRAND}</span>
        </Link>
        <ul className="relative ml-12 hidden lg:flex items-center gap-1.5">
          <SolutionsMenu />
          <NavLinks />
        </ul>
        <div className="ml-auto hidden lg:block">
          <Button href={HERO.navCta.href}>{HERO.navCta.label}</Button>
        </div>
      <MobileNav />
      </nav>
    </NavHeader>
  );
}
