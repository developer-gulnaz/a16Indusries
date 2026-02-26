export default function LockOnTarget() {
  return (
    <div className="pointer-events-none absolute inset-0">
      <div className="absolute top-4 left-4 h-6 w-6 border-t border-l border-[#21569c]/85" />
      <div className="absolute top-4 right-4 h-6 w-6 border-t border-r border-[#21569c]/85" />
      <div className="absolute bottom-4 left-4 h-6 w-6 border-b border-l border-[#21569c]/85" />
      <div className="absolute right-4 bottom-4 h-6 w-6 border-r border-b border-[#21569c]/85" />
      <div className="absolute top-1/2 left-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#21569c]/70" />
      <div className="absolute top-1/2 left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-[#21569c]/60" />
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.16em] text-zinc-100/90">
        LOCK ACQUIRED
      </div>
    </div>
  );
}
