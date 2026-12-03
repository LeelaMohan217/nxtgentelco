import RevealObserver from "@/components/motion/RevealObserver";
import { SECTIONS } from "@/components/sections";

// Renders every section in registry order (see components/sections/index.ts).
export default function Home() {
  return (
    <main>
      {Object.entries(SECTIONS).map(([key, Section]) => (
        <Section key={key} />
      ))}
      {/* last, so it starts only after every section above has hydrated */}
      <RevealObserver />
    </main>
  );
}
