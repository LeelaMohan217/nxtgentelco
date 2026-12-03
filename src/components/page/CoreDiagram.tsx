import type { CoreLink, CoreNode } from "@/constants/pages";

/**
 * Simplified 5G standalone architecture, drawn as one SVG. The nodes and links a product stands
 * in for are highlighted (pill colours, 5.5:1); the rest stay grey for context (3:1, the WCAG
 * minimum for graphics).
 *
 *            ┌──────── SBI bus ────────┐
 *          [AMF]       [SMF]       [NRF]
 *      N1 ╱  │ N2        │ N4
 *   [UE] ─Uu─ [gNB] ─N3─ [UPF]
 */
const NODE_W = 80;
const NODE_H = 44;

const NODES: Record<CoreNode, { x: number; y: number; label: string }> = {
  amf: { x: 170, y: 80, label: "AMF" },
  smf: { x: 300, y: 80, label: "SMF" },
  nrf: { x: 430, y: 80, label: "NRF" },
  ue: { x: 50, y: 200, label: "UE" },
  gnb: { x: 170, y: 200, label: "gNB" },
  upf: { x: 300, y: 200, label: "UPF" },
};

const LINKS: Record<CoreLink, { d: string; label: string; lx: number; ly: number; anchor?: "start" | "middle"; dashed?: boolean }> = {
  sbi: { d: "M170 58V24H430V58M300 24V58", label: "SBI", lx: 365, ly: 16 },
  n1: { d: "M74 178L142 102", label: "N1", lx: 94, ly: 134, anchor: "middle", dashed: true },
  n2: { d: "M170 178V102", label: "N2", lx: 180, ly: 145, anchor: "start" },
  n4: { d: "M300 102V178", label: "N4", lx: 310, ly: 145, anchor: "start" },
  uu: { d: "M90 200H130", label: "Uu", lx: 110, ly: 190, dashed: true },
  n3: { d: "M210 200H260", label: "N3", lx: 235, ly: 190 },
};

export default function CoreDiagram({
  nodes,
  links,
  caption,
}: {
  nodes: readonly CoreNode[];
  links: readonly CoreLink[];
  caption: string;
}) {
  const on = new Set<string>([...nodes, ...links]);
  return (
    <figure className="w-full">
      <svg
        viewBox="0 0 480 240"
        role="img"
        aria-label={`5G core diagram. ${caption}`}
        className="h-auto w-full font-sans"
      >
        {/* links first, so nodes sit on top of their ends */}
        {(Object.keys(LINKS) as CoreLink[]).map((id) => {
          const l = LINKS[id];
          const hot = on.has(id);
          return (
            <g key={id}>
              <path
                d={l.d}
                fill="none"
                strokeWidth={hot ? 2 : 1.25}
                strokeDasharray={l.dashed ? "4 4" : undefined}
                className={hot ? "stroke-brand" : "stroke-night-muted"}
              />
              <text
                x={l.lx}
                y={l.ly}
                textAnchor={l.anchor ?? "middle"}
                fontWeight={hot ? 600 : 500}
                // CSS font-size beats the SVG attribute: bigger labels on phones, where the whole
                // diagram scales down to ~300px wide
                className={`text-[12px] max-sm:text-[17px] ${hot ? "fill-pill-text" : "fill-slate"}`}
              >
                {l.label}
              </text>
            </g>
          );
        })}
        {(Object.keys(NODES) as CoreNode[]).map((id) => {
          const n = NODES[id];
          const hot = on.has(id);
          return (
            <g key={id}>
              <rect
                x={n.x - NODE_W / 2}
                y={n.y - NODE_H / 2}
                width={NODE_W}
                height={NODE_H}
                rx="10"
                strokeWidth={hot ? 1.5 : 1}
                className={hot ? "fill-pill stroke-brand" : "fill-white stroke-night-muted"}
              />
              <text
                x={n.x}
                y={n.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontWeight="600"
                className={`text-[14px] max-sm:text-[19px] ${hot ? "fill-pill-text" : "fill-ink-2"}`}
              >
                {n.label}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-4 flex items-start gap-2 text-sm text-slate">
        <span aria-hidden className="mt-1.5 size-2 shrink-0 rounded-sm bg-brand" />
        {caption}
      </figcaption>
    </figure>
  );
}
