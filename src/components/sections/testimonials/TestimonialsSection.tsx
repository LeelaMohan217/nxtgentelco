import { reveal } from "@/components/motion/reveal";
import Frame from "@/components/ui/Frame";
import Pill from "@/components/ui/Pill";
import TwoToneHeading from "@/components/ui/TwoToneHeading";
import { TESTIMONIALS } from "@/constants/content";

// Renders nothing until TESTIMONIALS.items has real, approved quotes (see content.ts).
export default function TestimonialsSection() {
  const { items } = TESTIMONIALS;
  if (items.length === 0) return null;
  return (
    <section id="customers" className="bg-gray">
      <Frame>
        <div {...reveal()} className="px-gutter pb-section-gap pt-section">
          <Pill>{TESTIMONIALS.eyebrow}</Pill>
          <TwoToneHeading className="mt-4 max-w-[760px]" lead={TESTIMONIALS.lead} rest={TESTIMONIALS.rest} />
        </div>
        <div className="grid grid-cols-1 border-y border-line md:grid-cols-2 lg:grid-cols-3">
          {items.map((t, i) => (
            <figure
              key={t.name}
              {...reveal(i)}
              className="flex flex-col justify-between gap-8 border-b border-line px-gutter py-8 last:border-b-0 md:py-10 md:odd:border-r lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <blockquote className="text-title text-ink">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="text-sm">
                <span className="block text-ink">{t.name}</span>
                <span className="block text-slate">
                  {t.role}, {t.company}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Frame>
    </section>
  );
}
