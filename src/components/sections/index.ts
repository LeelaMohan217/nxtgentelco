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
// Backgrounds alternate: hero/stats · gray (about) · white band (audience) · white · gray · night ·
// gray · white · gray · night. The audience strip sits after About ("who we are" -> "who it's for"),
// not under the stats, so the two bordered-cell grids are never stacked.
export const SECTIONS = {
  hero: HeroSection,
  about: AboutSection,
  audience: AudienceStrip,
  howItWorks: HowItWorksSection,
  capabilities: CapabilitiesSection,
  cta: CtaSection,
  testimonials: TestimonialsSection, // hidden until real quotes are added
  solutions: SolutionsSection,
  faq: FaqSection,
  footer: FooterSection,
} as const;

export type SectionKey = keyof typeof SECTIONS;
