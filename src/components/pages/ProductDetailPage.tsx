import Link from "next/link";
import { ArrowUpRight, Check, Container, Gauge, GitBranch, Scaling, type LucideIcon } from "lucide-react";
import { reveal } from "@/components/motion/reveal";
import { Cell, CellGrid } from "@/components/page/CellGrid";
import CoreDiagram from "@/components/page/CoreDiagram";
import PageHeader from "@/components/page/PageHeader";
import PageShell from "@/components/page/PageShell";
import SectionIntro from "@/components/page/SectionIntro";
import Button from "@/components/ui/Button";
import Frame from "@/components/ui/Frame";
import { ACTIONS } from "@/constants/actions";
import { COMMON_SPECS, PRODUCT_DETAILS, PRODUCTS, PRODUCTS_PAGE, productHref, type ProductId } from "@/constants/pages";

const DEPLOY_ICONS: Record<(typeof PRODUCTS_PAGE.deployment.items)[number]["icon"], LucideIcon> = {
  container: Container,
  "git-branch": GitBranch,
  gauge: Gauge,
  scaling: Scaling,
};

/** One template for all six product pages (/products/[slug]). */
export default function ProductDetailPage({ id }: { id: ProductId }) {
  const index = PRODUCTS.findIndex((p) => p.id === id);
  const product = PRODUCTS[index];
  const detail = PRODUCT_DETAILS[id];
  const related = detail.related.map((r) => PRODUCTS.find((p) => p.id === r)!);
  const { deployment } = PRODUCTS_PAGE;

  return (
    <PageShell>
      <PageHeader eyebrow={product.subtitle} lead={`${product.title}.`} rest={product.description}>
        <Button href={ACTIONS.demo.href}>{ACTIONS.demo.label}</Button>
        <Button href="/products" variant="outline">
          All products
        </Button>
      </PageHeader>

      {/* ---- where it fits + specs ---- */}
      <section aria-label="Overview" className="bg-white">
        <Frame>
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <div {...reveal()} className="border-b border-line bg-gray px-gutter py-(--section-gap) lg:border-b-0 lg:border-r">
              <h2 className="text-sm font-medium text-slate">Where it fits</h2>
              <div className="mt-6 rounded-xl border border-line bg-white p-3 sm:p-6">
                <CoreDiagram nodes={detail.highlight.nodes} links={detail.highlight.links} caption={detail.highlight.caption} />
              </div>
            </div>
            <div {...reveal(1)} className="px-gutter py-(--section-gap)">
              <h2 className="text-sm font-medium text-slate">Specifications</h2>
              <dl className="mt-4">
                {[...detail.specs, ...COMMON_SPECS].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 border-b border-line py-3 last:border-b-0">
                    <dt className="text-sm text-slate">{k}</dt>
                    <dd className="text-sm text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Frame>
      </section>

      {/* ---- capabilities ---- */}
      <section className="border-t border-line bg-gray">
        <Frame>
          <SectionIntro eyebrow="Capabilities" lead="What you can test." rest={`Key capabilities of the ${product.title}.`} />
          <ul {...reveal()} className="grid grid-cols-1 gap-x-10 border-t border-line px-gutter py-(--section-gap) sm:grid-cols-2">
            {product.capabilities.map((c) => (
              <li key={c} className="flex items-start gap-3 border-b border-line py-4 text-body text-ink">
                <Check size={18} strokeWidth={2} aria-hidden className="mt-0.5 shrink-0 text-brand" />
                {c}
              </li>
            ))}
          </ul>
        </Frame>
      </section>

      {/* ---- deployment (shared by every tool) ---- */}
      <section className="border-t border-line bg-white">
        <Frame>
          <SectionIntro eyebrow={deployment.eyebrow} lead={deployment.lead} rest={deployment.rest} />
          <CellGrid className="sm:grid-cols-2 lg:grid-cols-4">
            {deployment.items.map((d, i) => {
              const Icon = DEPLOY_ICONS[d.icon];
              return (
                <Cell key={d.title} index={i}>
                  <Icon size={20} strokeWidth={1.75} aria-hidden className="text-slate" />
                  <h3 className="mt-6 text-title text-ink">{d.title}</h3>
                  <p className="mt-1 text-body text-slate">{d.description}</p>
                </Cell>
              );
            })}
          </CellGrid>
          <div className="pb-section-gap" />
        </Frame>
      </section>

      {/* ---- related tools ---- */}
      <section className="border-t border-line bg-gray">
        <Frame>
          <SectionIntro eyebrow="Related" lead="Works well with." rest="Tools that pair with this one for end-to-end testing." />
          <div className="grid grid-cols-1 gap-px border-y border-line bg-line md:grid-cols-3">
            {related.map((r, i) => (
              <Link
                key={r.id}
                href={productHref(r.id)}
                className="group bg-gray px-gutter py-8 transition-colors duration-(--duration-fast) hover:bg-white md:py-10"
              >
                <div {...reveal(i)}>
                  <span className="flex items-center justify-between text-sm font-medium text-slate">
                    {r.subtitle}
                    <ArrowUpRight
                      size={16}
                      aria-hidden
                      className="-translate-x-1 translate-y-1 text-ink opacity-0 transition-[opacity,translate] duration-(--duration-base) ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                    />
                  </span>
                  <p className="mt-3 text-title text-ink">{r.title}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="pb-section-gap" />
        </Frame>
      </section>
    </PageShell>
  );
}
