export default function HomeDroneGraphic() {
  return (
    <div className="relative h-56 overflow-hidden rounded-lg border border-[#21569c]/30 bg-zinc-950/75 p-4">
      <p className="text-xs tracking-[0.16em] text-zinc-100">DRONE OPS</p>

      <div className="absolute top-20 left-1/2 h-10 w-10 -translate-x-1/2 rotate-45 border border-[#21569c]/80 bg-[#21569c]/20" />
      <div className="absolute top-16 left-[36%] h-4 w-4 animate-pulse rounded-full border border-[#21569c]/80" />
      <div className="absolute top-16 right-[36%] h-4 w-4 animate-pulse rounded-full border border-[#21569c]/80" />
      <div className="absolute bottom-16 left-[36%] h-4 w-4 animate-pulse rounded-full border border-[#21569c]/80" />
      <div className="absolute right-[36%] bottom-16 h-4 w-4 animate-pulse rounded-full border border-[#21569c]/80" />

      <svg
        viewBox="0 0 260 120"
        className="absolute bottom-4 left-1/2 h-20 w-[92%] -translate-x-1/2"
      >
        <path
          d="M8 100 Q80 30 132 62 T252 22"
          fill="none"
          stroke="rgba(250, 204, 21, 0.7)"
          strokeWidth="2"
          strokeDasharray="5 6"
        />
        <circle cx="252" cy="22" r="5" fill="rgba(250, 204, 21, 0.9)" />
      </svg>
    </div>
  );
}
