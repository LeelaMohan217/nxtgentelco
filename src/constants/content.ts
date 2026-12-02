// Copy started from https://nxtgentelco.com (scripts/capture-content.mjs) and was then edited
// for clarity. Conventions, so new copy stays consistent:
//   - Sentence case for headings, buttons and labels. Product names keep their capitals.
//   - US spelling (behavior, signaling), matching the original site copy.
//   - Two-tone headings: a short dark `lead` ending in a full stop, then a grey `rest`.
//   - One label per action: "Book a demo" goes to /contact, "View all products" to /products.
//   - Only claims the site already makes (stats, capabilities, about). No invented customers.
export const BRAND = "NxtGenTelco";

// Shared action labels, so the same destination is always called the same thing.
export const ACTIONS = {
  demo: { label: "Book a demo", href: "/contact" },
  products: { label: "View all products", href: "/products" },
  talk: { label: "Talk to an engineer", href: "/contact" },
};

// Nav order: Solutions (dropdown, see SOLUTIONS) · Products · Pricing · About · Contact.
// "Home" is the logo link.
export const NAV_LINKS = [
  { label: "Products", href: "/products" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const HERO = {
  // chip above the headline: names the four products instead of repeating the headline
  eyebrow: { label: "5G Core · PFCP · SBI · Multi-UE", href: "/products" },
  // Headline = category + both differentiators, in the founder's own words from the About page
  // ("simulation tools that actually behave like real networks — without the enterprise price tag").
  // Description = what you simulate, proof, and how it deploys; every claim is from the Products page.
  // Previous versions: "Next-Gen Telecom Simulation for a Smarter Connected World" (original),
  // "4G/5G core simulators that behave like the real network".
  title: "Realistic 5G core testing, without the enterprise price tag",
  description:
    "Simulate UEs, gNBs and core network functions with production-accurate timing, from 10,000+ UEs to 40Gbps of GTP-U traffic. Container-native tools that deploy in minutes and plug straight into your CI/CD pipeline.",
  primaryCta: { label: "Explore the tools", href: "/products" },
  navCta: ACTIONS.demo,
};

export const STATS = [
  { value: "10K+", label: "Virtual UEs supported" },
  { value: "99.9%", label: "Protocol accuracy" },
  { value: "40Gbps", label: "Data-plane throughput" },
  { value: "24/7", label: "Engineering support" },
];

export const ABOUT = {
  eyebrow: "WHO WE ARE",
  title: "Precision tools, built by telecom engineers.",
  paragraphs: [
    "NxtGenTelco was founded on a singular vision: to democratize advanced telecom testing. We believe that cutting-edge simulation technology shouldn't be locked behind prohibitive costs or bureaucratic enterprise agreements.",
    "Our team brings deep domain expertise across 4G/5G core networks, having spent years working with control-plane signaling, data-plane acceleration, and protocol stack implementations. This hands-on experience translates directly into tools that behave exactly like real network elements.",
  ],
  cta: { label: "Read our story", href: "/about" },
  configFile: "nxtgentelco_core.config",
  config: `{
  "simulation": {
    "core": "5G-SA",
    "interfaces": ["N1", "N2", "N3", "N4"],
    "protocol_stack": {
      "control": ["NAS", "NGAP", "PFCP"],
      "user": ["GTP-U", "UDP", "IP"]
    },
    "performance": {
      "max_ues": 10000,
      "throughput": "40Gbps"
    }
  }
}`,
};

export const CAPABILITIES = {
  eyebrow: "CAPABILITIES",
  title: "Purpose-built tools for modern telecom testing.",
  description:
    "Every component engineered from the ground up for authentic network behavior and uncompromising performance.",
  items: [
    {
      title: "5G Core Simulation Suite",
      description:
        "Complete network function emulation with precise SBA interface modeling and realistic signaling flows.",
    },
    {
      title: "Multi-UE Virtual Generator",
      description:
        "Spawn thousands of virtualized user endpoints with configurable behaviors and traffic patterns.",
    },
    {
      title: "PFCP Session Emulator",
      description:
        "Full-spectrum PFCP session lifecycle testing with granular control over establishment, modification, and teardown.",
    },
    {
      title: "N3 High-Throughput Engine",
      description:
        "Data-plane flow generation engineered for wire-speed performance with DPDK-accelerated packet processing.",
    },
    {
      title: "SBI Traffic Orchestrator",
      description:
        "Coordinate complex service-based interface interactions across NRF, AMF, SMF, and beyond.",
    },
    {
      title: "Container-Native Tooling",
      description:
        "Kubernetes-ready deployments with Helm charts and CI/CD pipeline integrations out of the box.",
    },
  ],
};

// Nav dropdown. Titles come from the site's footer "Solutions" column; subtitles are short one-liners.
export const SOLUTIONS = {
  label: "Solutions",
  heading: "Solutions",
  items: [
    { title: "5G Core Simulator", tag: "5G-SA", description: "Full 5G core emulation", href: "/products" },
    { title: "PFCP Emulator", tag: "PFCP", description: "Test PFCP sessions", href: "/products" },
    { title: "SBI Orchestrator", tag: "SBI", description: "Orchestrate SBI traffic", href: "/products" },
    { title: "Multi-UE Generator", tag: "UE", description: "Simulate virtual UEs", href: "/products" },
  ],
  aside: {
    heading: "Get started",
    links: [
      ACTIONS.products,
      ACTIONS.demo,
    ],
  },
};

// Light "solutions" section below the dark protocol-stack block.
export const SOLUTIONS_SECTION = {
  eyebrow: "Solutions",
  lead: "Four tools, one testing stack.",
  rest: "Start with the part of the network you need to test, and add the rest as you grow.",
};

// Dark "protocol stack" block (CtaConnect)
export const PROTOCOL_STACK = {
  eyebrow: "Protocol stack",
  cta: { label: "Explore the stack", href: "/products" },
};

// ---------------------------------------------------------------------------
// Sections added for the SaaS homepage layout. Copy is built only from claims
// already made elsewhere on the site (hero, stats, about, capabilities, CTA).
// Edit freely.
// ---------------------------------------------------------------------------

// "Built for" strip after About. Audience types, not customer names: swap in a
// real logo strip once there are customers who've agreed to be listed.
export const AUDIENCE = {
  // label cell, two-tone: dark lead + grey rest
  lead: "Built for teams",
  rest: "that build and test mobile networks",
  items: [
    { icon: "radio-tower", label: "Mobile network operators" },
    { icon: "server", label: "Network equipment vendors" },
    { icon: "code", label: "Core & RAN software teams" },
    { icon: "flask", label: "Test & QA labs" },
    { icon: "graduation-cap", label: "Universities & research" },
  ],
} as const;

export const HOW_IT_WORKS = {
  eyebrow: "How it works",
  lead: "From config to results in three steps.",
  rest: "Describe the network, run it at real scale, and wire the results into your pipeline.",
  steps: [
    {
      icon: "file-code",
      title: "Describe your network",
      description:
        "Pick the core, the interfaces (N1–N4) and the protocol stack (NAS, NGAP, PFCP, GTP-U) in a single config file.",
      detail: "One config file",
    },
    {
      icon: "activity",
      title: "Run it at real scale",
      description:
        "Spawn thousands of virtual UEs with realistic signaling flows and push data-plane traffic at wire speed.",
      detail: "10K+ UEs · 40Gbps",
    },
    {
      icon: "git-branch",
      title: "Wire it into your pipeline",
      description:
        "Deploy on Kubernetes with Helm charts and run your test suites from CI/CD, on every change.",
      detail: "Kubernetes · Helm · CI/CD",
    },
  ],
} as const;

// Customer quotes. Leave empty until there are real, approved quotes: the section
// is hidden while this list is empty. Example entry:
// { quote: "…", name: "Full Name", role: "Head of Core Testing", company: "Company" }
export const TESTIMONIALS: {
  eyebrow: string;
  lead: string;
  rest: string;
  items: { quote: string; name: string; role: string; company: string }[];
} = {
  eyebrow: "Customers",
  lead: "Trusted by network teams.",
  rest: "What engineers say after testing with NxtGenTelco.",
  items: [],
};

export const FAQ = {
  eyebrow: "FAQ",
  lead: "Questions, answered.",
  rest: "Can't find what you need? Talk to the engineers who build it.",
  cta: ACTIONS.talk,
  items: [
    {
      q: "What does NxtGenTelco build?",
      a: "Custom-built 4G/5G simulators and emulators engineered for accuracy, scalability and real-world behavior, so you can test networks without enterprise-level complexity or cost.",
    },
    {
      q: "Which networks and interfaces do you cover?",
      a: "4G and 5G networks, including a full 5G standalone core: N1–N4 interfaces, the NAS, NGAP and PFCP control plane, GTP-U on the user plane, and service-based interfaces across NRF, AMF, SMF and more.",
    },
    {
      q: "How far does it scale?",
      a: "Over 10,000 virtual UEs with configurable behaviors, and DPDK-accelerated data-plane traffic at up to 40 Gbps.",
    },
    {
      q: "Can you build tools for our specific network?",
      a: "Yes. Alongside the turnkey suite, we custom-engineer tools around your network architecture and test plan.",
    },
    {
      q: "How is it deployed?",
      a: "It's container-native: deploy on Kubernetes with Helm charts and plug it into your CI/CD pipeline out of the box.",
    },
    {
      q: "What support do you offer?",
      a: "24/7 engineering support from a team with years of hands-on experience in 4G/5G core signaling, data-plane acceleration and protocol stacks.",
    },
  ],
};

export const CTA = {
  title: "Let's build your testing environment.",
  description:
    "Whether you need a turnkey simulation suite or custom-engineered tools tailored to your specific network architecture, we're ready to collaborate.",
  primary: ACTIONS.talk,
  secondary: ACTIONS.products,
};

export const FOOTER = {
  tagline:
    "Pioneering the future of telecom testing with precision-engineered 4G/5G simulation technology.",
  columns: [
    {
      title: "Navigate",
      links: [
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Products", href: "/products" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Solutions",
      links: [
        { label: "5G Core Simulator", href: "/products" },
        { label: "PFCP Emulator", href: "/products" },
        { label: "SBI Orchestrator", href: "/products" },
        { label: "Multi-UE Generator", href: "/products" },
      ],
    },
    {
      title: "Connect",
      links: [
        { label: "Bengaluru, India", href: "#" },
        {
          label: "vinodkumarperikala@gmail.com",
          href: "mailto:vinodkumarperikala@gmail.com",
        },
        { label: "+91 6281508260", href: "tel:+916281508260" },
      ],
    },
  ],
  copyright: "© 2026 NxtGenTelco. Engineered with precision.",
  legal: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
  ],
};
