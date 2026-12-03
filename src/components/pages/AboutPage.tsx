import { Mail, Phone } from "lucide-react";
import { reveal } from "@/components/motion/reveal";
import { Cell, CellGrid } from "@/components/page/CellGrid";
import PageHeader from "@/components/page/PageHeader";
import PageShell from "@/components/page/PageShell";
import SectionIntro from "@/components/page/SectionIntro";
import Button from "@/components/ui/Button";
import Frame from "@/components/ui/Frame";
import LinkedInIcon from "@/components/ui/LinkedInIcon";
import Pill from "@/components/ui/Pill";
import { ACTIONS } from "@/constants/actions";
import { ABOUT_PAGE, FOUNDER } from "@/constants/pages";

/** Founder card: monogram, name, role and direct contact links (each a 44px tap target). */
export function FounderCard() {
  const links = [
    { href: `mailto:${FOUNDER.email}`, label: FOUNDER.email, icon: <Mail size={16} aria-hidden /> },
    { href: `tel:${FOUNDER.phone.replace(/\s/g, "")}`, label: FOUNDER.phone, icon: <Phone size={16} aria-hidden /> },
    { href: FOUNDER.linkedin, label: "LinkedIn profile", icon: <LinkedInIcon /> },
  ];
  return (
    <div className="w-full max-w-[400px] rounded-xl border border-line bg-white p-6 shadow-card">
      <div className="flex items-center gap-4">
        <span
          aria-hidden
          className="flex size-14 shrink-0 items-center justify-center rounded-full bg-ink font-display text-title font-semibold text-white"
        >
          {FOUNDER.initials}
        </span>
        <div>
          <p className="text-title text-ink">{FOUNDER.name}</p>
          <p className="text-sm text-slate">{FOUNDER.role}</p>
        </div>
      </div>
      <ul className="mt-5 border-t border-line pt-2">
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              className="flex min-h-11 items-center gap-3 break-all text-sm text-ink-2 transition-colors hover:text-brand"
            >
              <span className="shrink-0 text-slate">{l.icon}</span>
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function AboutPage() {
  const { founder, domains, approach, principles } = ABOUT_PAGE;
  return (
    <PageShell>
      <PageHeader eyebrow={ABOUT_PAGE.eyebrow} lead={ABOUT_PAGE.lead} rest={ABOUT_PAGE.rest} />

      {/* ---- founder ---- */}
      <section aria-label={founder.eyebrow} className="bg-gray">
        <Frame>
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div {...reveal()} className="flex justify-center px-gutter pt-section lg:justify-start lg:pb-section">
              <div className="lg:sticky lg:top-[calc(68px+var(--section-gap))] lg:self-start">
                <FounderCard />
              </div>
            </div>
            <div {...reveal(1)} className="px-gutter pb-section pt-(--section-gap) lg:pt-section">
              <Pill>{founder.eyebrow}</Pill>
              <h2 className="mt-4 font-display text-h3 font-medium text-ink">{FOUNDER.name}</h2>
              <div className="mt-4 max-w-[640px] space-y-4 text-body text-slate">
                {founder.bio.map((para) => (
                  <p key={para.slice(0, 24)}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </Frame>
      </section>

      {/* ---- expertise ---- */}
      <section className="border-t border-line bg-white">
        <Frame>
          <SectionIntro eyebrow={domains.eyebrow} lead={domains.lead} rest={domains.rest} />
          <CellGrid className="sm:grid-cols-2 lg:grid-cols-4">
            {domains.items.map((d, i) => (
              <Cell key={d.title} index={i}>
                <h3 className="text-title text-ink">{d.title}</h3>
                <p className="mt-1 text-body text-slate">{d.description}</p>
              </Cell>
            ))}
          </CellGrid>
          <div className="pb-section-gap" />
        </Frame>
      </section>

      {/* ---- approach ---- */}
      <section className="border-t border-line bg-gray">
        <Frame>
          <SectionIntro eyebrow={approach.eyebrow} lead={approach.lead} rest={approach.rest} />
          <div {...reveal()} className="grid grid-cols-1 gap-6 px-gutter pb-section-gap md:grid-cols-2 md:gap-10">
            {approach.paragraphs.map((para) => (
              <p key={para.slice(0, 24)} className="text-body text-slate">
                {para}
              </p>
            ))}
          </div>
          <CellGrid className="sm:grid-cols-2 lg:grid-cols-4">
            {approach.pillars.map((p, i) => (
              <Cell key={p.title} index={i} tone="gray">
                <p className="text-sm font-medium text-slate">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-title text-ink">{p.title}</h3>
                <p className="mt-1 text-body text-slate">{p.description}</p>
              </Cell>
            ))}
          </CellGrid>
          <div className="pb-section-gap" />
        </Frame>
      </section>

      {/* ---- principles ---- */}
      <section className="border-t border-line bg-white">
        <Frame>
          <SectionIntro eyebrow={principles.eyebrow} lead={principles.lead} />
          <CellGrid className="sm:grid-cols-2 lg:grid-cols-4">
            {principles.items.map((p, i) => (
              <Cell key={p.title} index={i}>
                <h3 className="text-title text-ink">{p.title}</h3>
                <p className="mt-1 text-body text-slate">{p.description}</p>
              </Cell>
            ))}
          </CellGrid>
          <div {...reveal()} className="flex flex-wrap gap-2 px-gutter py-(--section-gap)">
            <Button href={ACTIONS.talk.href}>{ACTIONS.talk.label}</Button>
            <Button href={ACTIONS.products.href} variant="outline">
              {ACTIONS.products.label}
            </Button>
          </div>
        </Frame>
      </section>
    </PageShell>
  );
}
