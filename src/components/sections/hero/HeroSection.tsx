import Navbar from "./Navbar";
import HeroIntro from "./HeroIntro";
import StatsGrid from "./StatsGrid";

// Headline-only hero for now (the app-window mock-up was removed: it wasn't the real product UI).
// A product visual, e.g. an animated 5G core diagram, can slot in under <HeroIntro /> later.
export default function HeroSection() {
  return (
    <>
      <Navbar />
      <section className="bg-white">
        {/* Fills the screen below the 68px navbar with the copy centred vertically. The padding is
            a minimum, so on short screens the text never touches the edges. svh = small viewport
            height, so mobile browser toolbars don't push the copy off-centre. */}
        <div className="flex min-h-[calc(100svh-68px)] flex-col justify-center py-12">
          <HeroIntro />
        </div>
      </section>
      <StatsGrid />
    </>
  );
}
