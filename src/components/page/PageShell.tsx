import type { ReactNode } from "react";
import RevealObserver from "@/components/motion/RevealObserver";
import FooterSection from "@/components/sections/footer/FooterSection";
import Navbar from "@/components/sections/hero/Navbar";

/** Navbar + page content + footer: the frame every inner page (Products, About, ...) sits in. */
export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <FooterSection />
      {/* last, so it starts only after everything above has hydrated */}
      <RevealObserver />
    </>
  );
}
