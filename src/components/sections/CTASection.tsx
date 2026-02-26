export default function CTASection() {
  return (
    <section className="w-full bg-[#0a0a0a] py-20">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-10 px-4 sm:px-6 md:flex-row md:items-start md:justify-between lg:px-10">
        <div className="max-w-xl space-y-5">
          <h2 className="text-xs tracking-[0.18em] text-zinc-400">READY</h2>
          <p className="text-2xl leading-tight text-zinc-300 sm:text-3xl">
            Build your integrated air defense architecture with A16.
          </p>
          <p className="text-sm leading-relaxed text-zinc-200/80 sm:text-base">
            Talk to our team for mission planning, deployment strategy, and
            system integration.
          </p>
          <button className="border border-zinc-400/80 px-5 py-2 text-xs tracking-[0.14em] text-zinc-200 transition hover:bg-zinc-200/10">
            CONTACT TEAM
          </button>
        </div>
        <div className="relative h-56 w-full max-w-md rounded-xl border border-zinc-700 bg-zinc-950/70">
          <div className="absolute top-5 left-5 text-[11px] tracking-[0.14em] text-zinc-400">
            EXECUTION FLOW
          </div>
          <div className="absolute top-16 left-10 h-8 w-24 rounded border border-zinc-500" />
          <div className="absolute top-16 left-40 h-8 w-24 rounded border border-zinc-400" />
          <div className="absolute top-16 right-10 h-8 w-24 rounded border border-zinc-500" />
          <div className="absolute top-20 left-[136px] h-px w-16 bg-zinc-500/80" />
          <div className="absolute top-20 left-[264px] h-px w-16 bg-zinc-500/80" />

          <div className="absolute bottom-8 left-10 h-9 w-9 rounded-full border border-zinc-400" />
          <div className="absolute bottom-8 left-1/2 h-9 w-9 -translate-x-1/2 rounded-full border border-zinc-300" />
          <div className="absolute right-10 bottom-8 h-9 w-9 rounded-full border border-zinc-400" />
          <div className="absolute bottom-12 left-[76px] h-px w-[120px] bg-zinc-500/80" />
          <div className="absolute bottom-12 left-[236px] h-px w-[120px] bg-zinc-500/80" />

          <div className="absolute top-[76px] left-[172px] h-2.5 w-2.5 rounded-full bg-zinc-200 animate-pulse" />
          <div className="absolute top-[76px] left-[300px] h-2.5 w-2.5 rounded-full bg-zinc-200 animate-pulse [animation-delay:200ms]" />
          <div className="absolute bottom-[45px] left-[196px] h-2.5 w-2.5 rounded-full bg-zinc-200 animate-pulse [animation-delay:400ms]" />
        </div>
      </div>
    </section>
  );
}
