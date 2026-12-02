"use client";

import { useState } from "react";
import TwoToneHeading from "@/components/ui/TwoToneHeading";
import { CAPABILITIES } from "@/constants/content";
import CapabilityMock from "./CapabilityMock";

export default function CapabilitiesTabs() {
  const [active, setActive] = useState(0);
  const item = CAPABILITIES.items[active];
  return (
    <div className="flex border-t border-line">
      <div
        role="tablist"
        aria-orientation="vertical"
        className="w-[338px] shrink-0 border-r border-line pl-[57px] pt-[112px]"
      >
        {CAPABILITIES.items.map((it, i) => (
          <button
            key={it.title}
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`relative block h-[37.6px] w-full cursor-pointer text-left text-[18px]/[21.6px] transition-colors ${i === active ? "text-ink" : "text-[#b5bdc9] hover:text-slate"}`}
          >
            {i === active && <span className="absolute -left-[57px] top-0 h-full w-0.5 bg-brand" />}
            {it.title}
          </button>
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <div className="h-[274px] px-14 pt-[112px]">
          <TwoToneHeading
            as="h3"
            size="md"
            lead={`${item.title}.`}
            rest={item.description}
            className="max-w-[560px]"
          />
        </div>
        <div className="border-y border-line bg-[#f3f4f6] px-10 pb-24 pt-[104px]">
          <CapabilityMock index={active} />
        </div>
      </div>
    </div>
  );
}
