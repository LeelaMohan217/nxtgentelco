"use client";

import { useState } from "react";
import TwoToneHeading from "@/components/ui/TwoToneHeading";
import { CAPABILITIES } from "@/constants/content";
import CapabilityMock from "./CapabilityMock";

export default function CapabilitiesTabs() {
  const [active, setActive] = useState(0);
  const item = CAPABILITIES.items[active];
  return (
    <div className="flex flex-col border-t border-line lg:flex-row">
      <div
        role="tablist"
        className="no-scrollbar flex snap-x gap-2 overflow-x-auto border-b border-line px-gutter py-3 [scrollbar-width:none] lg:block lg:w-[338px] lg:shrink-0 lg:snap-none lg:overflow-visible lg:border-b-0 lg:border-r lg:py-0 lg:pr-0 lg:pt-[112px]"
      >
        {CAPABILITIES.items.map((it, i) => (
          <button
            key={it.title}
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`relative block h-11 shrink-0 cursor-pointer snap-start whitespace-nowrap rounded-full border px-4 text-left text-nav transition-colors lg:h-[38px] lg:w-full lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:text-title ${i === active ? "border-ink bg-white text-ink" : "border-line text-slate hover:text-ink"}`}
          >
            {i === active && <span className="absolute hidden lg:block -left-(--gutter) top-0 h-full w-0.5 bg-brand" />}
            {it.title}
          </button>
        ))}
      </div>
      <div className="min-w-0 flex-1">
        {/* key={active} remounts the panel on every tab change, replaying a 250ms fade-in */}
        <div
          key={`copy-${active}`}
          className="px-gutter pb-8 pt-10 md:pt-14 lg:h-[274px] lg:px-14 lg:pb-0 lg:pt-[112px] motion-safe:animate-fade-in"
        >
          <TwoToneHeading
            as="h3"
            size="md"
            lead={`${item.title}.`}
            rest={item.description}
            className="max-w-[560px]"
          />
        </div>
        <div className="border-y border-line bg-sunken px-4 pb-12 pt-10 sm:px-10 md:pb-16 md:pt-16 xl:pb-24 xl:pt-[104px]">
          <div key={`mock-${active}`} className="motion-safe:animate-fade-in">
            <CapabilityMock index={active} />
          </div>
        </div>
      </div>
    </div>
  );
}
