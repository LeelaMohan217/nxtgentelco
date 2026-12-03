import { Clock, MapPin } from "lucide-react";
import { reveal } from "@/components/motion/reveal";
import PageHeader from "@/components/page/PageHeader";
import PageShell from "@/components/page/PageShell";
import FaqSection from "@/components/sections/faq/FaqSection";
import Frame from "@/components/ui/Frame";
import { CONTACT_PAGE, FOUNDER } from "@/constants/pages";
import { FounderCard } from "./AboutPage";
import ContactForm from "./ContactForm";

export default function ContactPage() {
  const { form } = CONTACT_PAGE;
  return (
    <PageShell>
      <PageHeader eyebrow={CONTACT_PAGE.eyebrow} lead={CONTACT_PAGE.lead} rest={CONTACT_PAGE.rest} />

      <section aria-label="Get in touch" className="bg-white">
        <Frame>
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            {/* form */}
            <div {...reveal()} className="px-gutter py-(--section-gap) lg:border-r lg:border-line lg:py-14">
              <h2 className="font-display text-h3 font-medium text-ink">{form.heading}</h2>
              <p className="mb-8 mt-2 max-w-[560px] text-body text-slate">{form.note}</p>
              <ContactForm />
            </div>

            {/* direct contact */}
            <div
              {...reveal(1)}
              className="flex flex-col gap-6 border-t border-line bg-gray px-gutter py-(--section-gap) lg:border-t-0 lg:py-14"
            >
              <FounderCard />
              <dl className="grid max-w-[400px] gap-4 text-sm">
                <div className="flex gap-3">
                  <MapPin size={16} aria-hidden className="mt-0.5 shrink-0 text-slate" />
                  <div>
                    <dt className="font-medium text-ink-2">Headquarters</dt>
                    <dd className="text-slate">{FOUNDER.location.join(", ")}</dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Clock size={16} aria-hidden className="mt-0.5 shrink-0 text-slate" />
                  <div>
                    <dt className="font-medium text-ink-2">Response time</dt>
                    <dd className="text-slate">We typically reply within 24 hours.</dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </Frame>
      </section>

      <div className="border-t border-line">
        <FaqSection data={CONTACT_PAGE.faq} />
      </div>
    </PageShell>
  );
}
