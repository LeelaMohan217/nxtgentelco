// Shared action labels, so the same destination is always called the same thing.
// Lives in its own module so content.ts and pages.ts can both import it without a cycle.
export const ACTIONS = {
  demo: { label: "Book a demo", href: "/contact" },
  products: { label: "View all products", href: "/products" },
  talk: { label: "Talk to an engineer", href: "/contact" },
};
