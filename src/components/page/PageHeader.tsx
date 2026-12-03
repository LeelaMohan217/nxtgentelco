import type { ReactNode } from "react";
import Frame from "@/components/ui/Frame";
import Pill from "@/components/ui/Pill";
import TwoToneHeading from "@/components/ui/TwoToneHeading";

/**
 * Top of an inner page: eyebrow pill + two-tone h1, optional actions underneath.
 * It's on screen at load, so it uses the CSS load-in (like the hero) rather than a scroll reveal.
 */
export default function PageHeader({
  eyebrow,
  lead,
  rest,
  children,
}: {
  eyebrow: string;
  lead: string;
  rest?: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-line bg-white">
      <Frame>
        <div className="px-gutter pb-section-gap pt-section motion-safe:animate-rise">
          <Pill>{eyebrow}</Pill>
          <TwoToneHeading as="h1" className="mt-4 max-w-[880px]" lead={lead} rest={rest} />
          {children ? <div className="mt-8 flex flex-wrap gap-2">{children}</div> : null}
        </div>
      </Frame>
    </section>
  );
}
