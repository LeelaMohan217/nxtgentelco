import Link from "next/link";
import MobileNav from "./MobileNav";
import SolutionsMenu from "./SolutionsMenu";
import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import { BRAND, HERO, NAV_LINKS } from "@/constants/content";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <nav className="flex h-[67px] items-center px-5 sm:px-6">
        <Link href="/" className="flex h-10 w-[108px] shrink-0 items-center gap-2 text-ink">
          <Logo stretch className="h-[18px] w-[20px] shrink-0" />
          <span className="font-display text-[15px] font-semibold tracking-[-0.3px]">{BRAND}</span>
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
