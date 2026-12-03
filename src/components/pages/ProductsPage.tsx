import Link from "next/link";
import { ArrowRight, Check, Container, Gauge, GitBranch, Scaling, type LucideIcon } from "lucide-react";
import CountUp from "@/components/motion/CountUp";
import { reveal } from "@/components/motion/reveal";
import { Cell, CellGrid } from "@/components/page/CellGrid";
import PageHeader from "@/components/page/PageHeader";
import PageShell from "@/components/page/PageShell";
import SectionIntro from "@/components/page/SectionIntro";
import ConfigCard from "@/components/sections/about/ConfigCard";
import Button from "@/components/ui/Button";
import Frame from "@/components/ui/Frame";
import { ACTIONS } from "@/constants/actions";
import { PRODUCTS, PRODUCTS_PAGE, productHref } from "@/constants/pages";

const DEPLOY_ICONS: Record<(typeof PRODUCTS_PAGE.deployment.items)[number]["icon"], LucideIcon> = {
  container: Container,
  "git-branch": GitBranch,
  gauge: Gauge,
  scaling: Scaling,
};

export default function ProductsPage() {
  const { deployment, performance } = PRODUCTS_PAGE;
  return (
    <PageShell>
      <PageHeader eyebrow={PRODUCTS_PAGE.eyebrow} lead={PRODUCTS_PAGE.lead} rest={PRODUCTS_PAGE.rest}>
        <Button href={ACTIONS.demo.href}>{ACTIONS.demo.label}</Button>
        <Button href="#deployment" variant="outline">
          How it deploys
        </Button>
      </PageHeader>

      {/* ---- the six tools: one row each, anchored for the navbar / footer links ---- */}
      <section aria-label="Products" className="bg-white">
        <Frame>
          {PRODUCTS.map((p, i) => (
            <article
              key={p.id}
              id={p.id}
              // keep the row clear of the sticky navbar when jumped to from a link
              className="grid scroll-mt-[84px] grid-cols-1 border-b border-line lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"
            >
              <div {...reveal()} className="flex flex-col px-gutter py-10 md:py-14 lg:border-r lg:border-line">
                <p className="text-sm font-medium text-slate">
                  {String(i + 1).padStart(2, "0")} · {p.subtitle}
                </p>
                <h2 className="mt-3 font-display text-h3 font-medium text-ink">{p.title}</h2>
                <p className="mt-3 max-w-[620px] text-body text-slate">{p.description}</p>
                <Link
                  href={productHref(p.id)}
                  className="group mt-6 inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-medium text-ink transition-colors hover:text-brand md:min-h-0"
                >
                  Learn more<span className="sr-only"> about the {p.title}</span>
                  <ArrowRight size={14} aria-hidden className="transition-transform duration-(--duration-base) ease-out group-hover:translate-x-0.5" />
                </Link>
              </div>
              <div {...reveal(1)} className="bg-gray px-gutter py-10 md:py-14">
                <h3 className="text-sm font-medium text-slate">Key capabilities</h3>
                <ul className="mt-3">
                  {p.capabilities.map((c) => (
                    <li key={c} className="flex items-start gap-3 border-b border-line py-3 text-body text-ink last:border-b-0">
                      <Check size={18} strokeWidth={2} aria-hidden className="mt-0.5 shrink-0 text-brand" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </Frame>
      </section>

      {/* ---- deployment ---- */}
      <section id="deployment" className="scroll-mt-[68px] bg-gray">
        <Frame>
          <SectionIntro eyebrow={deployment.eyebrow} lead={deployment.lead} rest={deployment.rest} />
          <CellGrid className="sm:grid-cols-2 lg:grid-cols-4">
            {deployment.items.map((d, i) => {
              const Icon = DEPLOY_ICONS[d.icon];
              return (
                <Cell key={d.title} index={i} tone="gray">
                  <Icon size={20} strokeWidth={1.75} aria-hidden className="text-slate" />
                  <h3 className="mt-6 text-title text-ink">{d.title}</h3>
                  <p className="mt-1 text-body text-slate">{d.description}</p>
                </Cell>
              );
            })}
          </CellGrid>
          {/* bottom breathing room, same rhythm as the space under a section heading */}
          <div className="pb-section-gap" />
        </Frame>
      </section>

      {/* ---- performance ---- */}
      <section className="border-t border-line bg-white">
        <Frame>
          <SectionIntro eyebrow={performance.eyebrow} lead={performance.lead} rest={performance.rest} />
          <div className="grid grid-cols-1 border-t border-line lg:grid-cols-2">
            <div className="grid grid-cols-2 gap-px bg-line lg:border-r lg:border-line">
              {performance.stats.map((s, i) => (
                <div key={s.label} className="flex min-h-[150px] flex-col justify-center bg-white px-gutter py-8">
                  <div {...reveal(i)}>
                    <p className="font-display text-stat font-semibold text-ink">
                      <CountUp value={s.value} />
                    </p>
                    <p className="mt-1 text-sm text-slate">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>
            <div {...reveal(1)} className="flex items-center justify-center border-t border-line bg-gray px-gutter py-12 lg:border-t-0">
              <ConfigCard file={performance.configFile} code={performance.config} className="max-w-[440px]" />
            </div>
          </div>
        </Frame>
      </section>
    </PageShell>
  );
}
