import Link from "next/link";
import SolutionsMenu from "./SolutionsMenu";
import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import { BRAND, HERO, NAV_LINKS } from "@/constants/content";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <nav className="flex h-[67px] items-center px-6">
        <Link href="/" className="flex h-10 w-[108px] items-center gap-2 text-ink">
          <Logo className="h-[22px] w-auto shrink-0" />
          <span className="font-display text-[17px] font-semibold tracking-[-0.4px]">{BRAND}</span>
        </Link>
        <ul className="relative ml-12 flex items-center gap-1.5">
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
        <div className="ml-auto">
          <Button href={HERO.navCta.href}>{HERO.navCta.label}</Button>
        </div>
      </nav>
    </header>
  );
}
