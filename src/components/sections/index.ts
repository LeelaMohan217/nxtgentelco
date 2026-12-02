import AboutSection from "./about/AboutSection";
import CapabilitiesSection from "./capabilities/CapabilitiesSection";
import CtaSection from "./cta/CtaSection";
import FooterSection from "./footer/FooterSection";
import HeroSection from "./hero/HeroSection";
import SolutionsSection from "./solutions/SolutionsSection";

// Order = page order. Keys double as /preview/<key> routes.
export const SECTIONS = {
  hero: HeroSection,
  about: AboutSection,
  capabilities: CapabilitiesSection,
  cta: CtaSection,
  solutions: SolutionsSection,
  footer: FooterSection,
} as const;

export type SectionKey = keyof typeof SECTIONS;
