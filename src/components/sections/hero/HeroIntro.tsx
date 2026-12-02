import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Button from "@/components/ui/Button";
import { HERO } from "@/constants/content";

export default function HeroIntro() {
  return (
    // Load-in: each line rises 8px into place, 80ms apart (CSS only, runs once).
    <div className="flex flex-col items-center px-5 text-center sm:px-6">
      <Link
        href={HERO.eyebrow.href}
        // 30px chip, with an invisible 44px-tall hit area (after:) for touch
        className="relative inline-flex min-h-[30px] items-center justify-center gap-1.5 rounded-[13px] border border-line-soft bg-white px-3 py-1 text-caption text-ink after:absolute after:inset-x-0 after:-inset-y-2 after:content-[''] motion-safe:animate-rise"
      >
        {HERO.eyebrow.label}
        <ChevronRight size={12} aria-hidden />
      </Link>
      <h1 className="mt-6 max-w-[900px] font-display text-display font-semibold sm:mt-[36px] text-ink motion-safe:animate-rise motion-safe:[animation-delay:80ms]">
        {HERO.title}
      </h1>
      <p className="mt-5 max-w-[720px] sm:mt-7 text-body text-slate motion-safe:animate-rise motion-safe:[animation-delay:160ms]">
        {HERO.description}
      </p>
      <div className="mt-6 flex w-full max-w-[320px] flex-col items-stretch gap-2 sm:w-auto sm:max-w-none sm:flex-row sm:items-center motion-safe:animate-rise motion-safe:[animation-delay:240ms]">
        <Button href={HERO.primaryCta.href} variant="outline">{HERO.primaryCta.label}</Button>
        <Button href={HERO.navCta.href}>{HERO.navCta.label}</Button>
      </div>
    </div>
  );
}
