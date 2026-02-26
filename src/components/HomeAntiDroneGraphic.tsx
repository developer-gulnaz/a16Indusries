export default function HomeAntiDroneGraphic() {
  return (
    <div className="relative h-56 overflow-hidden rounded-lg border border-[#21569c]/35 bg-zinc-950/75 p-4">
      <p className="text-xs tracking-[0.16em] text-zinc-100">ANTI-DRONE GRID</p>

      <div className="absolute top-1/2 left-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full border border-[#21569c]/35" />
      <div className="absolute top-1/2 left-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#21569c]/70" />
      <div className="absolute top-1/2 left-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#21569c]/80" />
      <div className="absolute top-1/2 left-1/2 h-px w-32 -translate-x-1/2 -translate-y-1/2 bg-[#21569c]/60" />
      <div className="absolute top-1/2 left-1/2 h-32 w-px -translate-x-1/2 -translate-y-1/2 bg-[#21569c]/60" />

      <div className="absolute top-6 right-6 h-8 w-8 rotate-45 border border-[#21569c]/70" />
      <div className="absolute bottom-6 left-6 h-6 w-10 border border-[#21569c]/70" />
    </div>
  );
}
