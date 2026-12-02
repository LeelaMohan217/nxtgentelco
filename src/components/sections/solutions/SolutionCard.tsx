import Link from "next/link";

type Props = { tag: string; title: string; description: string; href: string };

// One bordered cell (like attio's changelog cells): small tag, title, description.
export default function SolutionCard({ tag, title, description, href }: Props) {
  return (
    <Link
      href={href}
      className="group flex min-h-[180px] flex-col gap-4 border-b border-line px-gutter py-6 transition-colors duration-[50ms] last:border-b-0 hover:bg-gray sm:min-h-[220px] sm:border-r sm:px-6 sm:even:border-r-0 sm:[&:nth-last-child(2)]:border-b-0 sm:py-7 lg:border-b-0 lg:even:border-r lg:last:border-r-0 xl:min-h-[260px] xl:px-[57px]"
    >
      <span className="font-mono text-[13px]/4 tracking-[-0.13px] text-slate">{tag}</span>
      <div>
        <p className="text-[18px]/[22px] tracking-[-0.18px] text-ink">{title}</p>
        <p className="mt-1 text-[16px]/[22px] tracking-[-0.16px] text-[#8f99a8]">{description}</p>
      </div>
    </Link>
  );
}
