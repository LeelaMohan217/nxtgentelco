import { reveal } from "@/components/motion/reveal";
import { Plus } from "lucide-react";
import Button from "@/components/ui/Button";
import Frame from "@/components/ui/Frame";
import Pill from "@/components/ui/Pill";
import TwoToneHeading from "@/components/ui/TwoToneHeading";
import { FAQ } from "@/constants/content";

// Heading on the left (sticky on desktop), questions on the right. Native <details>:
// keyboard and screen-reader friendly, works without JavaScript.
type FaqData = {
  eyebrow: string;
  lead: string;
  rest: string;
  cta: { label: string; href: string };
  items: readonly { q: string; a: string }[];
};

// Defaults to the homepage FAQ; inner pages (Contact) pass their own questions.
export default function FaqSection({ data = FAQ }: { data?: FaqData }) {
  return (
    <section id="faq" className="bg-gray">
      <Frame>
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div {...reveal()} className="px-gutter pb-section-gap pt-section lg:pb-section">
            <div className="lg:sticky lg:top-[calc(68px+var(--section-gap))]">
              <Pill>{data.eyebrow}</Pill>
              <TwoToneHeading className="mt-4 max-w-[480px]" lead={data.lead} rest={data.rest} />
              <Button href={data.cta.href} variant="outline" className="mt-6">
                {data.cta.label}
              </Button>
            </div>
          </div>
          <div className="border-t border-line px-gutter pb-section lg:border-l lg:border-t-0 lg:pt-section">
            <div {...reveal(1)}>
            {data.items.map((item) => (
              <details key={item.q} className="group border-b border-line lg:first:border-t">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-title text-ink [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <Plus
                    size={18}
                    aria-hidden
                    className="shrink-0 text-slate transition-transform duration-200 group-open:rotate-45"
                  />
                </summary>
                <p className="max-w-[640px] pb-5 pr-8 text-body text-slate">{item.a}</p>
              </details>
            ))}
            </div>
          </div>
        </div>
      </Frame>
    </section>
  );
}
