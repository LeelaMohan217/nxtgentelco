import AboutSection from "./about/AboutSection";
import AudienceStrip from "./audience/AudienceStrip";
import CapabilitiesSection from "./capabilities/CapabilitiesSection";
import CtaSection from "./cta/CtaSection";
import FaqSection from "./faq/FaqSection";
import FooterSection from "./footer/FooterSection";
import HeroSection from "./hero/HeroSection";
import HowItWorksSection from "./how-it-works/HowItWorksSection";
import SolutionsSection from "./solutions/SolutionsSection";
import TestimonialsSection from "./testimonials/TestimonialsSection";

// Order = page order. Keys double as /preview/<key> routes.
// Backgrounds alternate: hero/stats · white · gray · white · gray · night · gray · white · gray · night.
export const SECTIONS = {
  hero: HeroSection,
  audience: AudienceStrip,
  about: AboutSection,
  howItWorks: HowItWorksSection,
  capabilities: CapabilitiesSection,
  cta: CtaSection,
  testimonials: TestimonialsSection, // hidden until real quotes are added
  solutions: SolutionsSection,
  faq: FaqSection,
  footer: FooterSection,
} as const;

export type SectionKey = keyof typeof SECTIONS;
