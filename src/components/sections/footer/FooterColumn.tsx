type Link = { label: string; href: string };

// Heading box 28px, links 20px high on a 28px pitch (measured from attio.com).
export default function FooterColumn({ title, links }: { title: string; links: Link[] }) {
  return (
    <div>
      <h3 className="flex h-7 items-center text-[14px]/5 font-medium tracking-[-0.07px] text-slate-2">
        {title}
      </h3>
      <ul className="mt-1 flex flex-col md:gap-2">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              className="flex h-10 items-center md:block md:h-5 text-[14px]/5 font-normal tracking-[-0.07px] text-[#b5bdc9] transition-colors hover:text-white"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
