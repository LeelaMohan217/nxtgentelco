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
        className="no-scrollbar flex snap-x gap-2 overflow-x-auto border-b border-line px-gutter py-3 [scrollbar-width:none] lg:block lg:w-[338px] lg:shrink-0 lg:snap-none lg:overflow-visible lg:border-b-0 lg:border-r lg:py-0 lg:pl-[57px] lg:pr-0 lg:pt-[112px]"
      >
        {CAPABILITIES.items.map((it, i) => (
          <button
            key={it.title}
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`relative block h-10 shrink-0 cursor-pointer snap-start whitespace-nowrap rounded-full border px-4 text-left text-[15px]/5 transition-colors lg:h-[37.6px] lg:w-full lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:text-[18px]/[21.6px] ${i === active ? "border-ink bg-white text-ink" : "border-line text-slate hover:text-ink lg:text-[#b5bdc9] lg:hover:text-slate"}`}
          >
            {i === active && <span className="absolute hidden lg:block -left-[57px] top-0 h-full w-0.5 bg-brand" />}
            {it.title}
          </button>
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <div className="px-gutter pb-8 pt-10 md:pt-14 lg:h-[274px] lg:px-14 lg:pb-0 lg:pt-[112px]">
          <TwoToneHeading
            as="h3"
            size="md"
            lead={`${item.title}.`}
            rest={item.description}
            className="max-w-[560px]"
          />
        </div>
        <div className="border-y border-line bg-[#f3f4f6] px-4 pb-12 pt-10 sm:px-10 md:pb-16 md:pt-16 xl:pb-24 xl:pt-[104px]">
          <CapabilityMock index={active} />
        </div>
      </div>
    </div>
  );
}
