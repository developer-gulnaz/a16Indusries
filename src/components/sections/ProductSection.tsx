export default function ProductSection() {
  return (
    <section className="w-full bg-[#090909] py-20">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-10 px-4 sm:px-6 md:flex-row md:items-start md:justify-between lg:px-10">
        <div className="relative h-56 w-full max-w-md rounded-xl border border-zinc-700 bg-zinc-950/70">
          <div className="absolute top-5 left-5 text-[11px] tracking-[0.14em] text-zinc-400">
            PRODUCT PIPELINE
          </div>
          <div className="absolute top-1/2 left-8 h-7 w-16 -translate-y-1/2 rounded border border-zinc-500" />
          <div className="absolute top-1/2 left-28 h-px w-10 -translate-y-1/2 bg-zinc-500/80" />
          <div className="absolute top-1/2 left-40 h-7 w-16 -translate-y-1/2 rounded border border-zinc-400" />
          <div className="absolute top-1/2 left-60 h-px w-10 -translate-y-1/2 bg-zinc-500/80" />
          <div className="absolute top-1/2 right-8 h-7 w-16 -translate-y-1/2 rounded border border-zinc-500" />

          <div className="absolute top-1/2 left-[110px] h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-zinc-200 animate-pulse" />
          <div className="absolute top-1/2 left-[238px] h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-zinc-200 animate-pulse [animation-delay:220ms]" />
          <div className="absolute top-1/2 left-[364px] h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-zinc-200 animate-pulse [animation-delay:420ms]" />

          <div className="absolute bottom-7 left-8 right-8 flex items-end gap-2">
            <span className="h-3 w-2 bg-zinc-400/70 animate-pulse" />
            <span className="h-6 w-2 bg-zinc-300/80 animate-pulse [animation-delay:120ms]" />
            <span className="h-8 w-2 bg-zinc-200/90 animate-pulse [animation-delay:240ms]" />
            <span className="h-5 w-2 bg-zinc-300/80 animate-pulse [animation-delay:360ms]" />
            <span className="h-9 w-2 bg-zinc-200 animate-pulse [animation-delay:480ms]" />
          </div>
        </div>
        <div className="max-w-xl space-y-4">
          <h2 className="text-xs tracking-[0.18em] text-zinc-400">PRODUCTS</h2>
          <p className="text-2xl leading-tight text-zinc-300 sm:text-3xl">
            Counter-UAS systems designed for reliable field deployment.
          </p>
          <p className="text-sm leading-relaxed text-zinc-200/80 sm:text-base">
            From portable units to vehicle-mounted platforms, our stack
            delivers detection, tracking, and mitigation in a single workflow.
          </p>
        </div>
      </div>
    </section>
  );
}
