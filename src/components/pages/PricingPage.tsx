import { Check } from "lucide-react";
import { reveal } from "@/components/motion/reveal";
import { Cell, CellGrid } from "@/components/page/CellGrid";
import PageHeader from "@/components/page/PageHeader";
import PageShell from "@/components/page/PageShell";
import SectionIntro from "@/components/page/SectionIntro";
import Button from "@/components/ui/Button";
import Frame from "@/components/ui/Frame";
import Pill from "@/components/ui/Pill";
import { PRICING_PAGE } from "@/constants/pages";

function CheckItem({ children }: { children: string }) {
  return (
    <li className="flex items-start gap-3 text-body text-ink">
      <Check size={18} strokeWidth={2} aria-hidden className="mt-0.5 shrink-0 text-brand" />
      {children}
    </li>
  );
}

export default function PricingPage() {
  const { plans, included, factors } = PRICING_PAGE;
  return (
    <PageShell>
      <PageHeader eyebrow={PRICING_PAGE.eyebrow} lead={PRICING_PAGE.lead} rest={PRICING_PAGE.rest} />

      {/* ---- plans: three engagement types, all quote-based (no published prices) ---- */}
      <section aria-label="Plans" className="bg-gray">
        <Frame>
          <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-3">
            {plans.map((plan, i) => (
              <div key={plan.name} className={`px-gutter py-10 md:py-12 ${plan.featured ? "bg-white" : "bg-gray"}`}>
                {/* the card stays opaque; only its content fades (the grid's line colour must not show through) */}
                <div {...reveal(i)} className="flex h-full flex-col">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-h3 font-medium text-ink">{plan.name}</h2>
                  {plan.featured ? <Pill>Most complete</Pill> : null}
                </div>
                <p className="mt-1 text-sm text-slate">Custom quote</p>
                <p className="mt-4 text-body text-slate">{plan.summary}</p>
                <ul className="mb-8 mt-6 space-y-3">
                  {plan.points.map((pt) => (
                    <CheckItem key={pt}>{pt}</CheckItem>
                  ))}
                </ul>
                <Button
                  href={plan.cta.href}
                  variant={plan.featured ? "primary" : "outline"}
                  className="mt-auto w-full sm:w-auto sm:self-start"
                >
                  {plan.cta.label}
                </Button>
                </div>
              </div>
            ))}
          </div>

          {/* included in every plan */}
          <div {...reveal()} className="border-t border-line px-gutter py-10 md:py-12">
            <h2 className="text-title text-ink">{included.lead}</h2>
            <ul className="mt-5 grid grid-cols-1 gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {included.items.map((it) => (
                <CheckItem key={it}>{it}</CheckItem>
              ))}
            </ul>
          </div>
        </Frame>
      </section>

      {/* ---- what shapes a quote ---- */}
      <section className="border-t border-line bg-white">
        <Frame>
          <SectionIntro eyebrow={factors.eyebrow} lead={factors.lead} rest={factors.rest} />
          <CellGrid className="sm:grid-cols-2 lg:grid-cols-4">
            {factors.items.map((f, i) => (
              <Cell key={f.title} index={i}>
                <h3 className="text-title text-ink">{f.title}</h3>
                <p className="mt-1 text-body text-slate">{f.description}</p>
              </Cell>
            ))}
          </CellGrid>
          <div className="pb-section-gap" />
        </Frame>
      </section>
    </PageShell>
  );
}
