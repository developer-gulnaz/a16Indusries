export default function AntiDroneGunDisplay() {
  return (
    <div className="relative h-40 rounded-lg border border-[#21569c]/35 bg-zinc-950/80 p-4">
      <div className="absolute top-1/2 left-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#21569c]/70" />
      <div className="absolute top-1/2 left-1/2 h-px w-24 -translate-x-1/2 -translate-y-1/2 bg-[#21569c]/70" />
      <div className="absolute top-1/2 left-1/2 h-24 w-px -translate-x-1/2 -translate-y-1/2 bg-[#21569c]/70" />
      <div className="absolute right-6 bottom-6 h-3 w-20 rounded-sm bg-[#21569c]/80" />
      <p className="absolute top-3 left-3 text-[10px] tracking-[0.16em] text-zinc-100">
        ANTI-DRONE GUN
      </p>
    </div>
  );
}
