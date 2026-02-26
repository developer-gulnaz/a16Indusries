export default function SignalWave() {
  return (
    <div className="flex items-end gap-1">
      <span className="h-2 w-1 animate-pulse bg-[#21569c]/70 [animation-delay:0ms]" />
      <span className="h-3 w-1 animate-pulse bg-[#21569c]/80 [animation-delay:120ms]" />
      <span className="h-4 w-1 animate-pulse bg-[#21569c]/90 [animation-delay:240ms]" />
      <span className="h-5 w-1 animate-pulse bg-[#21569c] [animation-delay:360ms]" />
    </div>
  );
}
