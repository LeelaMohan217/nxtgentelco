type Link = { label: string; href: string };

export default function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: Link[];
}) {
  return (
    <div className="w-[225px]">
      <h3 className="py-1 text-[14px]/5 font-medium tracking-[-0.07px] text-slate">
        {title}
      </h3>
      <ul>
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              className="block py-1 text-[14px]/5 font-normal tracking-[-0.07px] text-[#b5bdc9] transition-colors hover:text-white"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
