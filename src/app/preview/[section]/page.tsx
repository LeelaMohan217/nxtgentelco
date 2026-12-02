import { notFound } from "next/navigation";
import { SECTIONS, type SectionKey } from "@/components/sections";

// Isolated render of one section for self-verification (dev tool).
export function generateStaticParams() {
  return Object.keys(SECTIONS).map((section) => ({ section }));
}

export default async function PreviewPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (!(section in SECTIONS)) notFound();
  const Section = SECTIONS[section as SectionKey];
  return <Section />;
}
