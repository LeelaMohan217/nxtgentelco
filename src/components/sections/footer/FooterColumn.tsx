type Link = { label: string; href: string };

// Heading box 28px, links 20px high on a 28px pitch (measured from attio.com).
export default function FooterColumn({ title, links }: { title: string; links: Link[] }) {
  return (
    <div>
      <h3 className="flex h-7 items-center text-sm font-medium text-night-muted">
        {title}
      </h3>
      <ul className="mt-1 flex flex-col md:gap-2">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              className="flex h-11 items-center text-sm font-normal text-night-soft transition-colors hover:text-white md:block md:h-5"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
