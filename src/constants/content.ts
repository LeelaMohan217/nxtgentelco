// All copy comes from https://nxtgentelco.com (captured via scripts/capture-content.mjs).
export const BRAND = "NxtGenTelco";

// Nav order: Solutions (dropdown, see SOLUTIONS) · Products · Pricing · About · Contact.
// "Home" is the logo link.
export const NAV_LINKS = [
  { label: "Products", href: "/products" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const HERO = {
  title: "Next-Gen Telecom Simulation for a Smarter Connected World",
  description:
    "Custom-built 4G/5G simulators and emulators engineered for accuracy, scalability, and real-world behavior. Experience telecom testing without the enterprise-level complexity or cost.",
  primaryCta: { label: "Explore Our Tools", href: "/products" },
  secondaryCta: { label: "Request Custom Demo", href: "/contact" },
  navCta: { label: "Request Demo", href: "/contact" },
};

export const STATS = [
  { value: "10K+", label: "Virtual UEs Supported" },
  { value: "99.9%", label: "Protocol Accuracy" },
  { value: "40Gbps", label: "Data Throughput" },
  { value: "24/7", label: "Engineering Support" },
];

export const ABOUT = {
  eyebrow: "WHO WE ARE",
  title: "Precision-Engineered Solutions from Telecom Experts",
  paragraphs: [
    "NxtGenTelco was founded on a singular vision: to democratize advanced telecom testing. We believe that cutting-edge simulation technology shouldn't be locked behind prohibitive costs or bureaucratic enterprise agreements.",
    "Our team brings deep domain expertise across 4G/5G core networks, having spent years working with control-plane signaling, data-plane acceleration, and protocol stack implementations. This hands-on experience translates directly into tools that behave exactly like real network elements.",
  ],
  cta: { label: "Discover Our Story", href: "/about" },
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
  title: "Purpose-Built Tools for Modern Telecom Testing",
  description:
    "Every component engineered from the ground up to deliver authentic network behavior and uncompromising performance.",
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
      { label: "View Full Product Suite", href: "/products" },
      { label: "Request Custom Demo", href: "/contact" },
    ],
  },
};

// Light "solutions" section below the dark protocol-stack block. Heading copy is PLACEHOLDER (edit freely).
export const SOLUTIONS_SECTION = {
  eyebrow: "Solutions",
  lead: "Our solutions.",
  rest: "Pick the tool that fits your network.",
};

export const CTA = {
  title: "Let's Build Your Testing Environment",
  description:
    "Whether you need a turnkey simulation suite or custom-engineered tools tailored to your specific network architecture, we're ready to collaborate.",
  primary: { label: "Start the Conversation", href: "/contact" },
  secondary: { label: "View Full Product Suite", href: "/products" },
};

export const FOOTER = {
  tagline:
    "Pioneering the future of telecom testing with precision-engineered 4G/5G simulation technology.",
  columns: [
    {
      title: "Navigate",
      links: [
        { label: "Home", href: "/" },
        { label: "About Us", href: "/about" },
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
