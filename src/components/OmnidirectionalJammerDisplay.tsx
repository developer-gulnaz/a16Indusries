export default function OmnidirectionalJammerDisplay() {
  return (
    <div className="relative flex h-40 items-center justify-center rounded-lg border border-[#21569c]/35 bg-zinc-950/80 p-4">
      <div className="absolute h-24 w-24 animate-ping rounded-full border border-[#21569c]/30" />
      <div className="absolute h-16 w-16 rounded-full border border-[#21569c]/70" />
      <div className="h-3 w-3 rounded-full bg-[#21569c] shadow-[0_0_14px_rgba(33,86,156,0.75)]" />
      <p className="absolute top-3 left-3 text-[10px] tracking-[0.16em] text-zinc-100">
        OMNI JAMMER
      </p>
      <p className="absolute right-3 bottom-3 text-[10px] tracking-[0.14em] text-zinc-200/80">
        STATIC / PORTABLE
      </p>
    </div>
  );
}
