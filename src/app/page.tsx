import { SECTIONS } from "@/components/sections";

export default function Home() {
  const {
    hero: Hero,
    about: About,
    capabilities: Capabilities,
    cta: Cta,
    solutions: Solutions,
    footer: Footer,
  } = SECTIONS;

  return (
    <main>
      <Hero />
      <About />
      <Capabilities />
      <Cta />
      <Solutions />
      <Footer />
    </main>
  );
}
