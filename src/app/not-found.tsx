import type { Metadata } from "next";
import PageShell from "@/components/page/PageShell";
import Button from "@/components/ui/Button";
import Frame from "@/components/ui/Frame";
import TwoToneHeading from "@/components/ui/TwoToneHeading";
import { NOT_FOUND_PAGE } from "@/constants/pages";

export const metadata: Metadata = {
  title: "Page not found",
};

// Root not-found: shown for any URL that doesn't match a route, inside the normal layout.
export default function NotFound() {
  return (
    <PageShell>
      <section className="bg-white">
        <Frame>
          <div className="flex min-h-[60svh] flex-col items-center justify-center px-gutter py-section text-center motion-safe:animate-rise">
            <p className="font-display text-display font-semibold text-line-strong" aria-hidden>
              {NOT_FOUND_PAGE.code}
            </p>
            <TwoToneHeading as="h1" className="mt-4 max-w-[640px]" lead={NOT_FOUND_PAGE.lead} rest={NOT_FOUND_PAGE.rest} />
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              <Button href={NOT_FOUND_PAGE.primary.href}>{NOT_FOUND_PAGE.primary.label}</Button>
              <Button href={NOT_FOUND_PAGE.secondary.href} variant="outline">
                {NOT_FOUND_PAGE.secondary.label}
              </Button>
            </div>
          </div>
        </Frame>
      </section>
    </PageShell>
  );
}
