export default function ContactBackground() {
  return (
    <svg
      viewBox="0 0 720 520"
      className="absolute right-[-4%] top-1/2 w-[620px] -translate-y-1/2 opacity-95 md:w-[680px] lg:w-[760px]"
      fill="none"
    >
      <g className="cb-drift-slow">
        <ellipse cx="430" cy="270" rx="250" ry="170" fill="rgba(33,86,156,0.08)" />
        <ellipse cx="430" cy="270" rx="180" ry="120" fill="rgba(33,86,156,0.06)" />
      </g>

      <g className="cb-drift-mid">
        <polygon points="210,314 420,206 580,276 370,384" fill="#171717" />
        <polygon points="210,314 420,206 420,224 210,332" fill="#222222" />
      </g>

      <g className="cb-drift-slow">
        <polygon points="300,194 430,128 560,194 430,258" fill="#d5d5d5" />
        <polygon points="300,194 430,258 430,332 300,268" fill="#9a9a9a" />
        <polygon points="430,258 560,194 560,268 430,332" fill="#7b7b7b" />
      </g>

      <g className="cb-drift-fast">
        <polygon points="570,222 616,196 662,222 616,248" fill="#202020" />
        <rect x="594" y="248" width="44" height="98" fill="#2a2a2a" />
        <circle cx="618" cy="178" r="22" fill="#dfdfdf" />
      </g>

      <g className="cb-orbit">
        <circle cx="432" cy="308" r="18" fill="#21569c" />
      </g>
      <circle cx="432" cy="308" r="8" fill="#8fb5e2" className="cb-pulse" />

      <g className="cb-line-dash">
        <line x1="432" y1="308" x2="618" y2="178" className="cb-link" />
        <line x1="432" y1="308" x2="300" y2="366" className="cb-link" />
        <line x1="432" y1="308" x2="432" y2="128" className="cb-link" />
      </g>
    </svg>
  );
}
