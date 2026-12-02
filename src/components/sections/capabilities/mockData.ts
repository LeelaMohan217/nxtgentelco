// Simulated rows for the app-window mock, one set per capability (same order as CAPABILITIES.items).
type Row = [string, string, string, string];

export type MockSet = {
  window: string;
  cols: Row;
  rows: Row[];
  card: { label: string; title: string; facts: [string, string][] };
};

const ues = (proto: string, iface: string): Row[] =>
  Array.from({ length: 8 }, (_, i) => [
    `UE-${1001 + i}`,
    proto,
    iface,
    i % 5 === 4 ? "Idle" : "Active",
  ]);

const sbi = (names: [string, string][]): Row[] =>
  names.map(([a, b], i) => [a, b, "SBI", i > 5 ? "Idle" : "Active"]);

export const MOCKS: MockSet[] = [
  {
    window: "Network functions",
    cols: ["Function", "Protocol", "Interface", "State"],
    rows: [
      ["AMF", "NGAP", "N2", "Active"],
      ["SMF", "PFCP", "N4", "Active"],
      ["UPF", "GTP-U", "N3", "Active"],
      ["NRF", "HTTP/2", "SBI", "Active"],
      ["AUSF", "HTTP/2", "SBI", "Active"],
      ["UDM", "HTTP/2", "SBI", "Active"],
      ["PCF", "HTTP/2", "SBI", "Idle"],
      ["NSSF", "HTTP/2", "SBI", "Idle"],
    ],
    card: {
      label: "5G-SA",
      title: "Network function emulation",
      facts: [["Interface", "SBA"], ["Modeling", "Precise"], ["Flows", "Realistic signaling"]],
    },
  },
  {
    window: "Virtual UEs",
    cols: ["UE", "Protocol", "Interface", "State"],
    rows: ues("NAS", "N1"),
    card: {
      label: "Multi-UE",
      title: "Virtualized user endpoints",
      facts: [["Endpoints", "Thousands"], ["Behaviors", "Configurable"], ["Traffic", "Patterns"]],
    },
  },
  {
    window: "PFCP sessions",
    cols: ["Session", "Message", "Interface", "State"],
    rows: [
      ["SEID-0x01", "Establishment", "N4", "Active"],
      ["SEID-0x02", "Establishment", "N4", "Active"],
      ["SEID-0x03", "Modification", "N4", "Active"],
      ["SEID-0x04", "Modification", "N4", "Active"],
      ["SEID-0x05", "Modification", "N4", "Active"],
      ["SEID-0x06", "Teardown", "N4", "Idle"],
      ["SEID-0x07", "Establishment", "N4", "Active"],
      ["SEID-0x08", "Teardown", "N4", "Idle"],
    ],
    card: {
      label: "PFCP",
      title: "Session lifecycle",
      facts: [["Phases", "Establish, modify, teardown"], ["Control", "Granular"]],
    },
  },
  {
    window: "Data-plane flows",
    cols: ["Flow", "Protocol", "Interface", "State"],
    rows: ues("GTP-U", "N3"),
    card: {
      label: "N3",
      title: "High-throughput engine",
      facts: [["Performance", "Wire-speed"], ["Packets", "DPDK-accelerated"], ["Plane", "Data"]],
    },
  },
  {
    window: "SBI interactions",
    cols: ["Consumer", "Producer", "Interface", "State"],
    rows: sbi([
      ["AMF", "NRF"], ["SMF", "NRF"], ["AMF", "SMF"], ["SMF", "PCF"],
      ["AMF", "AUSF"], ["AUSF", "UDM"], ["AMF", "NSSF"], ["SMF", "UDM"],
    ]),
    card: {
      label: "SBI",
      title: "Traffic orchestrator",
      facts: [["Services", "NRF, AMF, SMF"], ["Interactions", "Coordinated"]],
    },
  },
  {
    window: "Deployments",
    cols: ["Release", "Chart", "Target", "State"],
    rows: [
      ["amf", "Helm", "Kubernetes", "Active"],
      ["smf", "Helm", "Kubernetes", "Active"],
      ["upf", "Helm", "Kubernetes", "Active"],
      ["ue-gen", "Helm", "Kubernetes", "Active"],
      ["nrf", "Helm", "Kubernetes", "Active"],
      ["pipeline", "CI/CD", "Integration", "Active"],
      ["pfcp-sim", "Helm", "Kubernetes", "Idle"],
      ["sbi-orch", "Helm", "Kubernetes", "Idle"],
    ],
    card: {
      label: "Container-native",
      title: "Kubernetes-ready",
      facts: [["Packaging", "Helm charts"], ["Pipelines", "CI/CD"], ["Setup", "Out of the box"]],
    },
  },
];
