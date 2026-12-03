import { Mail } from "lucide-react";
import LinkedInIcon from "@/components/ui/LinkedInIcon";
import { FOOTER } from "@/constants/content";
import { FOUNDER } from "@/constants/pages";

// Social icons left (16px, 32px pitch), copyright + legal right, all 12px #505967 (attio.com)
export default function FooterBottomBar() {
  const mail = FOOTER.columns.flatMap((c) => c.links).find((l) => l.href.startsWith("mailto:"));
  const muted = "text-night-muted transition-colors hover:text-night-ink";
  const icon = "flex size-11 items-center justify-center md:size-auto";
  return (
    <div className="mt-12 flex flex-col gap-4 md:flex-row md:items-center md:justify-between xl:mt-[121px]">
      {/* phones: 44px tap targets, pulled left 14px so the 16px icon sits on the gutter */}
      <div className="-ml-3.5 flex items-center md:ml-0 md:gap-4">
        <a href={FOUNDER.linkedin} aria-label="LinkedIn" className={`${icon} ${muted}`}>
          <LinkedInIcon />
        </a>
        {mail ? (
          <a href={mail.href} aria-label="Email" className={`${icon} ${muted}`}>
            <Mail size={16} />
          </a>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center md:justify-end text-xs font-normal text-night-muted">
        <p className="mr-2 w-full md:w-auto">{FOOTER.copyright}</p>
        <div className="-ml-3 flex flex-wrap md:ml-0">
        {FOOTER.legal.map((l) => (
          <a key={l.label} href={l.href} className={`flex h-11 items-center px-3 md:h-auto md:py-1 ${muted}`}>
            {l.label}
          </a>
        ))}
        </div>
      </div>
    </div>
  );
}
