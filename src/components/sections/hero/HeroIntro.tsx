import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Button from "@/components/ui/Button";
import { HERO } from "@/constants/content";

export default function HeroIntro() {
  return (
    <div className="flex flex-col items-center px-5 text-center sm:px-6">
      <Link
        href="/products"
        className="inline-flex min-h-[30px] items-center justify-center gap-1.5 rounded-[13px] border border-[#edeff3] bg-white px-3 py-1 text-[13px]/4 text-ink"
      >
        Next-Gen Telecom Simulation
        <ChevronRight size={12} />
      </Link>
      <h1 className="mt-6 max-w-[900px] font-display text-display font-semibold sm:mt-[36px] text-ink">
        {HERO.title}
      </h1>
      <p className="mt-5 max-w-[720px] sm:mt-7 text-[16px]/[22px] tracking-[-0.16px] text-slate">
        {HERO.description}
      </p>
      <div className="mt-6 flex w-full max-w-[320px] flex-col items-stretch gap-2 sm:w-auto sm:max-w-none sm:flex-row sm:items-center">
        <Button href={HERO.primaryCta.href} variant="outline">{HERO.primaryCta.label}</Button>
        <Button href={HERO.navCta.href}>{HERO.navCta.label}</Button>
      </div>
    </div>
  );
}
