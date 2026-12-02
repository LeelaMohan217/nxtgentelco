import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Button from "@/components/ui/Button";
import { HERO } from "@/constants/content";

export default function HeroIntro() {
  return (
    <div className="flex flex-col items-center px-6 text-center">
      <Link
        href="/products"
        className="inline-flex h-[30px] items-center gap-1.5 rounded-[13px] border border-[#edeff3] bg-white px-3 text-[13px]/4 text-ink"
      >
        Next-Gen Telecom Simulation
        <ChevronRight size={12} />
      </Link>
      <h1 className="mt-[36px] max-w-[900px] font-display text-[64px]/[60.8px] font-semibold tracking-[-1.28px] text-ink">
        {HERO.title}
      </h1>
      <p className="mt-7 max-w-[720px] text-[16px]/[22px] font-normal tracking-[-0.16px] text-slate">
        {HERO.description}
      </p>
      <div className="mt-6 flex items-center gap-2">
        <Button href={HERO.primaryCta.href} variant="outline">{HERO.primaryCta.label}</Button>
        <Button href={HERO.navCta.href}>{HERO.navCta.label}</Button>
      </div>
    </div>
  );
}
