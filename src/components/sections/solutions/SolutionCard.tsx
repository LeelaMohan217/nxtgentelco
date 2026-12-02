import Link from "next/link";

type Props = { tag: string; title: string; description: string; href: string };

// One bordered cell (like attio's changelog cells): small tag, title, description.
export default function SolutionCard({ tag, title, description, href }: Props) {
  return (
    <Link
      href={href}
      className="group flex min-h-[260px] flex-col gap-4 border-line px-[57px] py-7 transition-colors duration-[50ms] hover:bg-gray md:border-r md:last:border-r-0"
    >
      <span className="font-mono text-[13px]/4 tracking-[-0.13px] text-slate">{tag}</span>
      <div>
        <p className="text-[18px]/[22px] tracking-[-0.18px] text-ink">{title}</p>
        <p className="mt-1 text-[16px]/[22px] tracking-[-0.16px] text-[#8f99a8]">{description}</p>
      </div>
    </Link>
  );
}
