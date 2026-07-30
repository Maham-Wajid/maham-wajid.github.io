export function ArchitectureDiagram({
  steps,
  caption = "Simplified conceptual diagram — not a proprietary architecture.",
}: {
  steps: readonly string[];
  caption?: string;
}) {
  return (
    <figure className="overflow-x-auto">
      <svg
        viewBox={`0 0 ${Math.max(720, steps.length * 110)} 160`}
        className="min-w-[640px] w-full"
        role="img"
        aria-label={steps.join(" to ")}
      >
        {steps.map((step, index) => {
          const x = 20 + index * 110;
          return (
            <g key={step}>
              <rect
                x={x}
                y={48}
                width={96}
                height={56}
                rx={16}
                fill="rgba(255,255,255,0.7)"
                stroke="rgba(88,241,255,0.45)"
              />
              <text
                x={x + 48}
                y={80}
                textAnchor="middle"
                fontSize="10"
                fill="#102538"
                fontFamily="sans-serif"
              >
                {step.length > 16 ? `${step.slice(0, 14)}…` : step}
              </text>
              {index < steps.length - 1 ? (
                <path
                  d={`M${x + 96} 76h14`}
                  stroke="#9DB9CB"
                  strokeWidth="2"
                  markerEnd="url(#arrow)"
                />
              ) : null}
            </g>
          );
        })}
        <defs>
          <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#9DB9CB" />
          </marker>
        </defs>
      </svg>
      <figcaption className="mt-2 text-xs text-ink-700">{caption}</figcaption>
    </figure>
  );
}
