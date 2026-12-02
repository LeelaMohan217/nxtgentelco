import { Mail } from "lucide-react";
import { FOOTER } from "@/constants/content";

function LinkedIn({ size = 16 }: { size?: number }) {
  // lucide-react dropped brand icons in newer versions; inline mark matches lucide stroke style
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function FooterBottomBar() {
  const mail = FOOTER.columns.flatMap((c) => c.links).find((l) => l.href.startsWith("mailto:"));
  const cls = "text-slate transition-colors hover:text-white";
  return (
    <div className="flex h-[64px] items-center justify-between border-t border-night-line px-[57px] text-[12px]/[18px] font-normal text-slate">
      <p>{FOOTER.copyright}</p>
      <div className="flex items-center gap-6">
        {FOOTER.legal.map((l) => (
          <a key={l.label} href={l.href} className={cls}>{l.label}</a>
        ))}
        <a href="https://www.linkedin.com/in/vinod-kumar-508b8618b" aria-label="LinkedIn" className={cls}><LinkedIn /></a>
        {mail ? <a href={mail.href} aria-label="Email" className={cls}><Mail size={16} /></a> : null}
      </div>
    </div>
  );
}
