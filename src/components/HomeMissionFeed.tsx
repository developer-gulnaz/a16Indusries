const events = [
  "PATROL ROUTE LOCKED",
  "THREAT CLASSIFIED: LOW RCS",
  "JAMMER CHANNEL READY",
  "ENGAGEMENT WINDOW OPEN",
];

export default function HomeMissionFeed() {
  return (
    <div className="relative h-56 overflow-hidden rounded-lg border border-[#21569c]/30 bg-zinc-950/75 p-4 text-left">
      <p className="mb-3 text-xs tracking-[0.16em] text-zinc-100">
        MISSION FEED
      </p>

      <div className="space-y-2 text-xs text-zinc-200/85">
        {events.map((event, idx) => (
          <div
            key={event}
            className="flex items-center gap-2 rounded border border-[#21569c]/15 bg-black/30 px-2 py-1"
          >
            <span
              className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#21569c]"
              style={{ animationDelay: `${idx * 180}ms` }}
            />
            <span>{event}</span>
          </div>
        ))}
      </div>

      <div className="absolute right-4 bottom-4 left-4 flex items-end gap-1">
        <span className="h-3 w-2 animate-pulse bg-[#21569c]/60" />
        <span className="h-6 w-2 animate-pulse bg-[#21569c]/70 [animation-delay:120ms]" />
        <span className="h-8 w-2 animate-pulse bg-[#21569c]/80 [animation-delay:240ms]" />
        <span className="h-5 w-2 animate-pulse bg-[#21569c]/70 [animation-delay:360ms]" />
        <span className="h-10 w-2 animate-pulse bg-[#21569c] [animation-delay:480ms]" />
      </div>
    </div>
  );
}
