export default function NoFlyZoneGrid() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-lg">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(16,185,129,0.11)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,185,129,0.11)_1px,transparent_1px)] bg-[size:28px_28px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(33,86,156,0.06)_0%,rgba(0,0,0,0.92)_80%)]" />
      <div className="absolute top-3 left-3 border border-[#21569c]/35 bg-[#21569c]/40 px-2 py-1 text-[10px] tracking-[0.16em] text-zinc-100">
        NO FLY ZONE
      </div>
    </div>
  );
}
