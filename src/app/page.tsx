import { SECTIONS } from "@/components/sections";

// Renders every section in registry order (see components/sections/index.ts).
export default function Home() {
  return (
    <main>
      {Object.entries(SECTIONS).map(([key, Section]) => (
        <Section key={key} />
      ))}
    </main>
  );
}
