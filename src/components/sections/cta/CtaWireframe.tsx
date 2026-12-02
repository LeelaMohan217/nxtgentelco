const dots: [number, number][] = [
  [288, 56], [385, 56], [376, 78], [426, 150], [125, 298], [228, 298],
  [189, 393], [287, 393], [336, 342], [416, 202], [474, 224], [549, 298],
  [474, 372], [425, 298], [484, 202],
];

export default function CtaWireframe() {
  const hatch = Array.from({ length: 13 }, (_, i) => 304 + i * 7);
  return (
    <svg
      aria-hidden
      viewBox="0 0 675 450"
      className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
      fill="none"
      stroke="rgba(255,255,255,0.32)"
      strokeWidth="1"
    >
      <g stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4">
        <path d="M0 98L130 298M675 98L545 298M300 0L0 450M375 0L675 450" />
      </g>
      <path d="M288 56H385L426 150L287 393H189L125 298L288 56Z" />
      <path d="M228 298L376 78M336 342L426 150" />
      {hatch.map((y) => (
        <path key={y} d={`M${125 + (y - 298) * 0.674} ${y}H${228 + (y - 298) * 0.62}`} stroke="rgba(255,255,255,0.12)" />
      ))}
      <path d="M474 224L549 298L474 372L425 298Z M425 298L484 202L549 298" />
      {dots.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x - 2.5} y={y - 2.5} width="5" height="5" fill="#101010" stroke="rgba(255,255,255,0.4)" />
      ))}
    </svg>
  );
}
