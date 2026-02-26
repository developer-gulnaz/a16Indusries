export default function HomeClearGraphics() {
  return (
    <section className="w-full bg-black py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-xl border border-[#21569c]/25 bg-zinc-950/70 p-6 sm:p-8">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <div>
            <p className="text-xs tracking-[0.18em] text-zinc-100">
              OPERATIONAL VISUALS
            </p>
            <h3 className="mt-2 text-2xl text-zinc-100 sm:text-3xl">
              Real-Time Airspace Picture
            </h3>
          </div>
          <p className="max-w-md text-right text-xs leading-relaxed text-zinc-200/75 sm:text-sm">
            Clean tactical UI elements built for command-room readability and
            decision speed.
          </p>
          </div>

          <div className="flex flex-col gap-4 md:flex-row">
            <div className="relative h-64 flex-1 rounded-lg border border-[#21569c]/35 bg-zinc-950/80">
            <p className="absolute top-3 left-3 text-[11px] tracking-[0.16em] text-zinc-100">
              DRONE VECTOR
            </p>
            <div className="absolute top-1/2 left-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rotate-45 border-2 border-[#21569c]/90" />
            <div className="absolute top-1/2 left-1/2 h-px w-44 -translate-x-1/2 -translate-y-1/2 bg-[#21569c]/55" />
            <div className="absolute top-1/2 left-1/2 h-44 w-px -translate-x-1/2 -translate-y-1/2 bg-[#21569c]/55" />
            <div className="absolute top-[28%] left-[24%] h-2.5 w-2.5 rounded-full bg-[#21569c] animate-[pulse_1.5s_ease-in-out_infinite]" />
            <div className="absolute top-[62%] left-[70%] h-2.5 w-2.5 rounded-full bg-[#21569c] animate-[pulse_1.9s_ease-in-out_infinite]" />
            <div className="absolute top-[40%] left-[68%] h-2.5 w-2.5 rounded-full bg-[#21569c] animate-[pulse_1.7s_ease-in-out_infinite]" />
            </div>

            <div className="flex flex-1 flex-col gap-4">
              <div className="relative h-[122px] rounded-lg border border-[#21569c]/35 bg-zinc-950/80">
              <p className="absolute top-3 left-3 text-[11px] tracking-[0.16em] text-zinc-100">
                TARGET LOCK
              </p>
              <div className="absolute top-1/2 left-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#21569c]/85" />
              <div className="absolute top-1/2 left-1/2 h-px w-24 -translate-x-1/2 -translate-y-1/2 bg-[#21569c]/80" />
              <div className="absolute top-1/2 left-1/2 h-24 w-px -translate-x-1/2 -translate-y-1/2 bg-[#21569c]/80" />
              <div className="absolute top-1/2 left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#21569c] animate-pulse" />
              </div>

              <div className="relative h-[122px] rounded-lg border border-[#21569c]/35 bg-zinc-950/80">
              <p className="absolute top-3 left-3 text-[11px] tracking-[0.16em] text-zinc-100">
                SIGNAL CHANNELS
              </p>
              <div className="absolute right-5 bottom-4 left-5 flex items-end gap-2">
                <span className="h-4 w-2 bg-[#21569c]/70 animate-pulse" />
                <span className="h-7 w-2 bg-[#21569c]/80 animate-pulse [animation-delay:120ms]" />
                <span className="h-10 w-2 bg-[#21569c]/80 animate-pulse [animation-delay:240ms]" />
                <span className="h-6 w-2 bg-[#21569c]/80 animate-pulse [animation-delay:360ms]" />
                <span className="h-11 w-2 bg-[#21569c] animate-pulse [animation-delay:480ms]" />
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
