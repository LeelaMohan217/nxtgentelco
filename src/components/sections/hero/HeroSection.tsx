import Navbar from "./Navbar";
import HeroIntro from "./HeroIntro";
import AppWindow from "./AppWindow";
import StatsGrid from "./StatsGrid";

export default function HeroSection() {
  return (
    <>
      <Navbar />
      <section className="relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute inset-x-0 top-[330px] bottom-0 bg-[linear-gradient(to_bottom,#fff_0,#ecf0fe_260px,#ecf0fe_calc(100%-140px),#fff_100%)]" />
        <div className="relative pt-24">
          <HeroIntro />
          <div className="mt-[105px] h-[690px] px-6">
            <AppWindow />
          </div>
        </div>
      </section>
      <StatsGrid />
    </>
  );
}
