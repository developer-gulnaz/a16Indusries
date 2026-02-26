export default function SectionBackground() {
  return (
    <svg
      viewBox="0 0 400 600"
      className="absolute right-0 top-1/2 w-[360px] -translate-y-1/2 opacity-95 md:w-[420px]"
      fill="none"
    >
      {/* ================= CORE PLATFORM ================= */}
      <polygon
        points="120,420 200,380 280,420 200,460"
        fill="#141414"
        stroke="#2a2a2a"
      />

      <rect
        x="170"
        y="170"
        width="60"
        height="220"
        rx="4"
        fill="#1b1b1b"
        stroke="#333"
      />

      <rect
        x="192"
        y="190"
        width="16"
        height="180"
        fill="#0c0c0c"
      />

      {/* ================= SYSTEM CORE ================= */}
      <circle cx="200" cy="150" r="26" fill="#1f1f1f" />
      <circle cx="200" cy="150" r="10" className="core-glow" />

      {/* ================= ENERGY STACK ================= */}
      <g className="stack s1">
        <polygon points="150,310 200,285 250,310 200,335" />
      </g>
      <g className="stack s2">
        <polygon points="160,280 200,260 240,280 200,300" />
      </g>
      <g className="stack s3">
        <polygon points="170,250 200,235 230,250 200,265" />
      </g>
      <g className="stack s4">
        <polygon points="180,225 200,215 220,225 200,235" />
      </g>

      {/* ================= RADIAL SYSTEM RINGS ================= */}
      <circle cx="200" cy="150" r="70" className="ring slow" />
      <circle cx="200" cy="150" r="100" className="ring fast" />

      {/* ================= DIRECTIONAL LINKS ================= */}
      <line x1="200" y1="150" x2="120" y2="90" className="link" />
      <line x1="200" y1="150" x2="280" y2="90" className="link" />
      <line x1="200" y1="150" x2="200" y2="40" className="link" />
    </svg>
  );
}