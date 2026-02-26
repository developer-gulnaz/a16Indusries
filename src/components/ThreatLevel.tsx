export default function ThreatLevel() {
  return (
    <div className="rounded-lg border border-[#21569c]/40 bg-[#21569c]/30 p-5 shadow-[0_0_28px_rgba(248,113,113,0.32)]">
      <p className="text-xs tracking-[0.2em] text-zinc-100/85">STATUS</p>
      <p className="mt-2 animate-pulse text-lg font-bold tracking-[0.16em] text-zinc-100">
        THREAT LEVEL: HIGH
      </p>
    </div>
  );
}
