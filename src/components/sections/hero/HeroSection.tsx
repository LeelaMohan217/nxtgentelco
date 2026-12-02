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
        <div className="relative pt-12 sm:pt-20 xl:pt-24">
          <HeroIntro />
          <div className="mt-10 px-3 pb-12 sm:mt-16 sm:px-6 sm:pb-16 xl:mt-[105px] xl:h-[690px] xl:pb-0 motion-safe:animate-rise motion-safe:[animation-delay:320ms]">
            <AppWindow />
          </div>
        </div>
      </section>
      <StatsGrid />
    </>
  );
}
