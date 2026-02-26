export default function HeroBackground() {
  return (
    <svg
      viewBox="0 0 500 500"
      className="absolute right-0 top-1/2 w-[360px] -translate-y-1/2 opacity-95 md:w-[420px] lg:w-[480px]"
      fill="none"
    >
      {/* ================= OUTER ORBIT ================= */}
      <circle
        cx="250"
        cy="250"
        r="180"
        stroke="rgba(33,86,156,0.14)"
        strokeWidth="1"
      />

      {/* ================= CENTER CORE (1) ================= */}
      <circle cx="250" cy="250" r="36" className="core" />

      {/* ================= EDGE NODES (8) ================= */}
      <g className="orbit slow">
        <circle cx="250" cy="60"  r="20" className="node" />
        <circle cx="390" cy="110" r="18" className="node subtle" />
        <circle cx="440" cy="250" r="20" className="node" />
        <circle cx="390" cy="390" r="18" className="node subtle" />
        <circle cx="250" cy="440" r="20" className="node" />
        <circle cx="110" cy="390" r="18" className="node subtle" />
        <circle cx="60"  cy="250" r="20" className="node" />
        <circle cx="110" cy="110" r="18" className="node subtle" />
      </g>

      {/* ================= CONNECTION LINES ================= */}
      <g className="links">
        <line x1="250" y1="250" x2="250" y2="60" />
        <line x1="250" y1="250" x2="390" y2="110" />
        <line x1="250" y1="250" x2="440" y2="250" />
        <line x1="250" y1="250" x2="390" y2="390" />
        <line x1="250" y1="250" x2="250" y2="440" />
        <line x1="250" y1="250" x2="110" y2="390" />
        <line x1="250" y1="250" x2="60"  y2="250" />
        <line x1="250" y1="250" x2="110" y2="110" />
      </g>
    </svg>
  );
}
