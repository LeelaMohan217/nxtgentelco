// Copy for the inner pages (Products, About, Pricing, Contact, 404).
// Facts come from the live nxtgentelco.com Products, About and Contact pages, edited to the
// conventions at the top of content.ts (sentence case, US spelling, one label per action).
// The Pricing page states no prices: the live site has none, so it explains quote-based pricing.

import { ACTIONS } from "./actions";

export const FOUNDER = {
  initials: "PVK",
  name: "Perikala Vinod Kumar",
  role: "Founder & chief engineer",
  email: "vinodkumarperikala@gmail.com",
  phone: "+91 6281508260",
  linkedin: "https://www.linkedin.com/in/vinod-kumar-508b8618b",
  location: ["Bengaluru, Karnataka", "India"],
};

// ---- Products ---------------------------------------------------------------
// `id` is the #anchor used by the navbar dropdown and footer links.
export const PRODUCTS = [
  {
    id: "5g-core",
    title: "5G Core Simulation Suite",
    subtitle: "Complete network function emulation",
    description:
      "A comprehensive simulation environment that faithfully replicates 5G SA core network behavior. Deploy virtual network functions that respond with production-accurate timing and protocol compliance.",
    capabilities: [
      "Full 5G SA architecture modeling",
      "NRF service discovery simulation",
      "AMF registration and mobility flows",
      "SMF session management lifecycle",
      "UPF data-plane integration points",
    ],
  },
  {
    id: "multi-ue",
    title: "Multi-UE Virtual Generator",
    subtitle: "Scalable device endpoint emulation",
    description:
      "Spawn thousands of virtualized user equipment instances with configurable behaviors, traffic patterns and mobility scenarios. Each UE runs independently with realistic state-machine transitions.",
    capabilities: [
      "Up to 10,000+ concurrent UE instances",
      "Configurable UE profiles and behaviors",
      "Realistic NAS signaling sequences",
      "Mobility and handover simulation",
      "Traffic pattern customization",
    ],
  },
  {
    id: "pfcp",
    title: "PFCP Session Emulator",
    subtitle: "Granular session lifecycle control",
    description:
      "Full-spectrum PFCP protocol emulation for testing user-plane function integrations. Control every step of session establishment, modification and deletion, with precise timing and error injection.",
    capabilities: [
      "Complete PFCP message set support",
      "Session establishment flows",
      "FAR, PDR, QER and URR configuration",
      "Error injection and edge-case testing",
      "Real-time session state monitoring",
    ],
  },
  {
    id: "sbi",
    title: "SBI Traffic Orchestrator",
    subtitle: "Service-based interface coordination",
    description:
      "Coordinate complex multi-NF interactions across service-based interfaces. Generate authentic HTTP/2 traffic patterns for thorough 5G core signaling validation.",
    capabilities: [
      "Native HTTP/2 implementation",
      "OpenAPI-compliant messaging",
      "Multi-NF scenario scripting",
      "Request/response correlation",
      "Traffic recording and replay",
    ],
  },
  {
    id: "n3",
    title: "N3 High-Throughput Engine",
    subtitle: "Wire-speed data-plane generation",
    description:
      "DPDK-accelerated data-plane traffic generation built for maximum throughput. Stress-test your user-plane implementations with realistic GTP-U encapsulated traffic at line rate.",
    capabilities: [
      "DPDK-based packet processing",
      "40Gbps+ sustained throughput",
      "GTP-U tunnel management",
      "Traffic shaping and QoS marking",
      "Latency and jitter measurement",
    ],
  },
  {
    id: "gnb-ue",
    title: "gNB & UE Behavior Modeler",
    subtitle: "Realistic RAN element simulation",
    description:
      "Model authentic gNodeB and UE behavior, including NGAP signaling, RRC state transitions and realistic radio conditions. Built for end-to-end testing scenarios.",
    capabilities: [
      "NGAP protocol implementation",
      "RRC state machine modeling",
      "Realistic mobility patterns",
      "Radio condition simulation",
      "Paging and connection management",
    ],
  },
] as const;

export type ProductId = (typeof PRODUCTS)[number]["id"];

// ---- Per-product pages (/products/[slug]) ----------------------------------------
// Diagram ids for the "where it fits" 5G core diagram (components/page/CoreDiagram.tsx).
export type CoreNode = "ue" | "gnb" | "amf" | "smf" | "upf" | "nrf";
export type CoreLink = "uu" | "n1" | "n2" | "n3" | "n4" | "sbi";

type ProductDetail = {
  slug: string;
  /** what the tool stands in for, shown highlighted on the diagram */
  highlight: { nodes: CoreNode[]; links: CoreLink[]; caption: string };
  /** spec rows: interfaces, protocols and standards are 3GPP facts; scale is from the live site */
  specs: [label: string, value: string][];
  related: ProductId[];
};

export const PRODUCT_DETAILS: Record<ProductId, ProductDetail> = {
  "5g-core": {
    slug: "5g-core-simulation-suite",
    highlight: {
      nodes: ["nrf", "amf", "smf", "upf"],
      links: ["sbi", "n4"],
      caption: "Emulates the core network functions: NRF, AMF, SMF and UPF, and the interfaces between them.",
    },
    specs: [
      ["Network functions", "NRF, AMF, SMF, UPF"],
      ["Interfaces", "SBI, N1, N2, N4"],
      ["Architecture", "5G standalone (SA)"],
      ["Standard", "3GPP Release 16"],
    ],
    related: ["sbi", "pfcp", "multi-ue"],
  },
  "multi-ue": {
    slug: "multi-ue-virtual-generator",
    highlight: {
      nodes: ["ue"],
      links: ["uu", "n1"],
      caption: "Stands in for the user equipment: thousands of UEs registering, moving and sending traffic.",
    },
    specs: [
      ["Emulates", "UEs (user equipment)"],
      ["Signaling", "NAS over N1 (3GPP TS 24.501)"],
      ["Scale", "10,000+ concurrent UEs"],
      ["Scenarios", "Registration, mobility, handover"],
    ],
    related: ["gnb-ue", "5g-core", "n3"],
  },
  pfcp: {
    slug: "pfcp-session-emulator",
    highlight: {
      nodes: ["smf", "upf"],
      links: ["n4"],
      caption: "Works on N4, the PFCP interface between the SMF and the UPF.",
    },
    specs: [
      ["Interface", "N4 (SMF ↔ UPF)"],
      ["Protocol", "PFCP (3GPP TS 29.244)"],
      ["Session rules", "FAR, PDR, QER, URR"],
      ["Testing", "Error injection, edge cases"],
    ],
    related: ["n3", "5g-core", "sbi"],
  },
  sbi: {
    slug: "sbi-traffic-orchestrator",
    highlight: {
      nodes: ["nrf", "amf", "smf"],
      links: ["sbi"],
      caption: "Drives the service-based interface that connects NRF, AMF, SMF and the other core functions.",
    },
    specs: [
      ["Interface", "Service-based interface (SBI)"],
      ["Transport", "HTTP/2"],
      ["API definitions", "OpenAPI (3GPP TS 29.500 series)"],
      ["Network functions", "NRF, AMF, SMF and more"],
    ],
    related: ["5g-core", "pfcp", "multi-ue"],
  },
  n3: {
    slug: "n3-high-throughput-engine",
    highlight: {
      nodes: ["gnb", "upf"],
      links: ["n3"],
      caption: "Generates user-plane traffic on N3, the GTP-U tunnel between the gNB and the UPF.",
    },
    specs: [
      ["Interface", "N3 (gNB ↔ UPF)"],
      ["Encapsulation", "GTP-U (3GPP TS 29.281)"],
      ["Throughput", "40Gbps+ sustained"],
      ["Acceleration", "DPDK"],
    ],
    related: ["pfcp", "gnb-ue", "5g-core"],
  },
  "gnb-ue": {
    slug: "gnb-ue-behavior-modeler",
    highlight: {
      nodes: ["gnb", "ue"],
      links: ["uu", "n2"],
      caption: "Models the RAN side: gNBs and UEs, and the N2 signaling between the gNB and the AMF.",
    },
    specs: [
      ["Emulates", "gNBs and UEs"],
      ["Interface", "N2 (gNB ↔ AMF)"],
      ["Protocols", "NGAP (TS 38.413), RRC (TS 38.331)"],
      ["Scenarios", "Mobility, paging, radio conditions"],
    ],
    related: ["multi-ue", "n3", "5g-core"],
  },
};

// Rows shared by every product's spec table (from the live Products page "Deployment" section)
export const COMMON_SPECS: [string, string][] = [
  ["Deployment", "Kubernetes (Helm), bare metal or VMs"],
  ["Automation", "REST API and CLI for CI/CD"],
];

export const productHref = (id: ProductId) => `/products/${PRODUCT_DETAILS[id].slug}`;
export const productBySlug = (slug: string) =>
  PRODUCTS.find((p) => PRODUCT_DETAILS[p.id].slug === slug);

export const PRODUCTS_PAGE = {
  title: "Products",
  description: "Six purpose-built tools for 4G/5G core testing.",
  eyebrow: "Product suite",
  lead: "Tools engineered for precision testing.",
  rest: "Six purpose-built tools for 4G/5G core testing, each designed for authentic network behavior and uncompromising performance.",
  deployment: {
    eyebrow: "Deployment",
    lead: "Built for modern DevOps workflows.",
    rest: "Our tools fit into your existing infrastructure and development pipelines.",
    items: [
      { icon: "container", title: "Container-native", description: "Kubernetes-ready deployments with Helm charts for seamless orchestration." },
      { icon: "git-branch", title: "CI/CD integration", description: "REST APIs and CLI tools designed for automated testing pipelines." },
      { icon: "gauge", title: "Dashboard control", description: "Intuitive web interfaces for configuration and real-time monitoring." },
      { icon: "scaling", title: "Scalable architecture", description: "Horizontal scaling for enterprise-grade testing environments." },
    ],
  },
  performance: {
    eyebrow: "Performance",
    lead: "Performance without compromise.",
    rest: "Production-grade metrics, so your testing reflects real-world network conditions.",
    stats: [
      { value: "10,000+", label: "Concurrent UE sessions" },
      { value: "40Gbps", label: "Data-plane throughput" },
      { value: "<1ms", label: "Control-plane latency" },
      { value: "99.99%", label: "Protocol compliance" },
    ],
    configFile: "performance_config.yaml",
    config: `performance:
  control_plane:
    max_sessions: 10000
    latency_target: "1ms"
    protocol_version: "5G-R16"
  user_plane:
    throughput: "40Gbps"
    acceleration: "dpdk"
    cores_allocated: 8
  monitoring:
    metrics_export: true
    prometheus_endpoint: ":9090"
    trace_sampling: 0.1`,
  },
};

// ---- About ------------------------------------------------------------------
export const ABOUT_PAGE = {
  title: "About",
  description: "Built by engineers, for engineers: the story behind NxtGenTelco.",
  eyebrow: "Our story",
  lead: "Built by engineers, for engineers.",
  rest: "NxtGenTelco grew out of a simple frustration: telecom testing tools were either prohibitively expensive or woefully inadequate. We set out to change that.",
  founder: {
    eyebrow: "Meet the founder",
    bio: [
      "With years of hands-on experience in the telecom domain, Vinod Kumar has worked across the full span of 4G/5G core network engineering, from initial architecture design to live network troubleshooting.",
      "His work has gone deep into the protocol stacks behind mobile connectivity: dissecting SBI interface flows, optimizing PFCP session management and keeping GTP-U tunnels reliable, across the complete control and user plane.",
      "That extends into performance-critical data-plane acceleration. His work with DPDK-based packet processing, VPP integration and user-plane optimization shaped the high-throughput capabilities in every NxtGenTelco tool.",
      "Frustrated by the gap between what engineers needed and what the market offered, he founded NxtGenTelco with a clear mission: simulation tools that actually behave like real networks, without the enterprise price tag.",
    ],
  },
  domains: {
    eyebrow: "Expertise",
    lead: "Core technical domains.",
    rest: "The experience every tool is built on.",
    items: [
      { title: "4G/5G core architecture", description: "Deep understanding of LTE EPC and 5G SA/NSA core architectures, from design to deployment." },
      { title: "Protocol stacks", description: "Extensive hands-on work with SBI, PFCP, GTP-U, NAS, NGAP and HTTP/2-based service interfaces." },
      { title: "Data-plane acceleration", description: "Production expertise with DPDK, VPP and kernel-bypass techniques for line-rate packet processing." },
      { title: "Testing infrastructure", description: "Scalable test systems that handle thousands of concurrent sessions with real-world traffic patterns." },
    ],
  },
  approach: {
    eyebrow: "Our approach",
    lead: "Redefining telecom simulation.",
    rest: "Testing infrastructure designed for authenticity, performance and operational simplicity.",
    paragraphs: [
      "We don't build simulators that merely satisfy checkbox compliance. We engineer tools that capture the real-world intricacies of network behavior: the timing variations, the edge-case responses, the subtle protocol interactions that separate lab testing from production reality.",
      "Where others offer complex enterprise platforms that need a team to operate, we deliver focused tools with intuitive dashboards and straightforward automation APIs. Container-native architecture means deployment takes minutes, not weeks.",
    ],
    pillars: [
      { title: "Control-plane precision", description: "Authentic SBI interface modeling with complete NRF, AMF, SMF and UPF behavior emulation. Every signaling flow mirrors real network timing." },
      { title: "Session lifecycle mastery", description: "PFCP session management with granular control over establishment, modification and deletion. Test the edge cases that break production code." },
      { title: "High-speed data plane", description: "N3 traffic generation engineered for wire speed. DPDK-accelerated packet flows that stress-test your user-plane implementations." },
      { title: "Operational simplicity", description: "Dashboard-driven configuration, REST API automation and Helm chart deployments. Professional testing without professional-services engagements." },
    ],
  },
  principles: {
    eyebrow: "Principles",
    lead: "The values that drive us.",
    items: [
      { title: "Engineering excellence", description: "Every line of code reflects our commitment to precision. We engineer solutions that work exactly as expected." },
      { title: "Accessible innovation", description: "Advanced telecom testing shouldn't need million-dollar budgets. Enterprise-grade tools with startup-friendly accessibility." },
      { title: "Real-world accuracy", description: "Our simulators don't just pass compliance tests; they replicate the nuanced behavior of actual network equipment." },
      { title: "Collaborative growth", description: "We partner with our clients, learning from their challenges to keep refining and expanding our tooling." },
    ],
  },
};

// ---- Pricing ----------------------------------------------------------------
export const PRICING_PAGE = {
  title: "Pricing",
  description: "Quote-based pricing for 4G/5G core testing tools, sized to the tools and scale you need.",
  eyebrow: "Pricing",
  lead: "Priced for engineering teams, not enterprise budgets.",
  rest: "Every engagement is quoted to the tools and scale you actually need. No million-dollar platforms, no professional-services contracts.",
  plans: [
    {
      name: "Single tool",
      summary: "Start with the one tool your test plan needs, such as the PFCP Session Emulator or the Multi-UE Virtual Generator.",
      points: ["Any one of the six tools", "Scaled to your sessions and throughput", "Add more tools as you grow"],
      cta: ACTIONS.demo,
      featured: false,
    },
    {
      name: "Full suite",
      summary: "All six tools working together for end-to-end 4G/5G core testing, from UEs and gNBs to the user plane.",
      points: ["All six tools: 5G core, UE, PFCP, SBI, N3 and gNB", "End-to-end scenarios, from UEs to the user plane", "Horizontal scaling across your test teams"],
      cta: ACTIONS.demo,
      featured: true,
    },
    {
      name: "Custom engineering",
      summary: "If our tools don't match your requirements exactly, we build new simulators or adapt ours to your scenarios.",
      points: ["Built around your architecture", "Your test scenarios and edge cases", "Delivered as container-native tools"],
      cta: ACTIONS.talk,
      featured: false,
    },
  ],
  included: {
    lead: "Included with every plan.",
    items: [
      "Container images and Helm charts for Kubernetes",
      "Runs standalone on bare metal or VMs",
      "REST APIs and CLI for CI/CD pipelines",
      "Web dashboard for configuration and monitoring",
      "Technical support by email and video call",
    ],
  },
  factors: {
    eyebrow: "Your quote",
    lead: "What shapes your quote.",
    rest: "Tell us about these and we'll put together a proposal. We typically reply within 24 hours.",
    items: [
      { title: "Tools", description: "Which of the six tools you need, or whether you need something custom." },
      { title: "Scale", description: "Concurrent UEs and sessions, and the data-plane throughput you need to drive." },
      { title: "Environment", description: "Kubernetes, bare metal or VMs, and how it fits your CI/CD pipeline." },
      { title: "Support", description: "Standard support, or dedicated engineering support with a custom SLA." },
    ],
  },
};

// ---- Contact ----------------------------------------------------------------
export const CONTACT_PAGE = {
  title: "Contact",
  description: "Book a demo or talk to the engineers behind NxtGenTelco.",
  eyebrow: "Contact",
  lead: "Start the conversation.",
  rest: "Whether you're exploring our simulation tools, need custom development, or want to see how NxtGenTelco fits your testing workflow, we're here to help.",
  form: {
    heading: "Send us a message",
    note: "We typically reply within 24 hours. For anything urgent, pick “Technical support” and say so in your message.",
    topics: ["Request a demo", "Product inquiry", "Custom development", "Partnership opportunity", "Technical support", "General question"],
    submit: "Send message",
    hint: "Opens your email app with the message ready to send.",
  },
  faq: {
    eyebrow: "FAQ",
    lead: "Common questions.",
    rest: "Quick answers before you get in touch.",
    cta: ACTIONS.talk,
    items: [
      { q: "Who do you work with?", a: "Telecom operators, OEMs, chip vendors, research institutions, startups, and any organization developing or testing 4G/5G network elements." },
      { q: "Do you offer custom development?", a: "Yes. If our existing tools don't match your requirements exactly, we can build custom simulators or adapt our tools to your specific test scenarios." },
      { q: "How are your tools deployed?", a: "They're container-native and ship with Helm charts for Kubernetes. They can also run standalone on bare metal or VMs for simpler environments." },
      { q: "What support do you provide?", a: "Technical support by email and video call. Enterprise customers can get dedicated engineering support and custom SLAs." },
    ],
  },
};

// ---- 404 ----------------------------------------------------------------------
export const NOT_FOUND_PAGE = {
  code: "404",
  lead: "This page isn't on the network.",
  rest: "The link may be broken, or the page may have moved.",
  primary: { label: "Back to home", href: "/" },
  secondary: ACTIONS.products,
};
