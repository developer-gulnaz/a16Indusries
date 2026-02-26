export default function VisionSection() {
  return (
    <section className="w-full bg-[#080808] py-20">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-10 px-4 sm:px-6 md:flex-row md:items-start md:justify-between lg:px-10">
        <div className="max-w-xl space-y-4">
          <h2 className="text-xs tracking-[0.18em] text-zinc-400">VISION</h2>
          <p className="text-2xl leading-tight text-zinc-300 sm:text-3xl">
            Defend strategic airspace with calm, continuous intelligence.
          </p>
          <p className="text-sm leading-relaxed text-zinc-200/80 sm:text-base">
            We build autonomous security layers that detect, classify, and
            respond to modern aerial threats before they escalate.
          </p>
        </div>
        <div className="relative h-56 w-full max-w-md rounded-xl border border-zinc-700 bg-zinc-950/70">
          <div className="absolute top-5 left-5 text-[11px] tracking-[0.14em] text-zinc-400">
            SENSOR FLOW
          </div>
          <div className="absolute top-20 left-8 h-9 w-20 rounded border border-zinc-500/70" />
          <div className="absolute top-20 left-36 h-9 w-20 rounded border border-zinc-400/80" />
          <div className="absolute top-20 right-8 h-9 w-20 rounded border border-zinc-500/70" />
          <div className="absolute top-[94px] left-[108px] h-px w-28 bg-zinc-500/80" />
          <div className="absolute top-[94px] left-[236px] h-px w-28 bg-zinc-500/80" />

          <div className="absolute bottom-10 left-1/2 h-10 w-10 -translate-x-1/2 rounded-full border border-zinc-300" />
          <div className="absolute bottom-[74px] left-1/2 h-6 w-px -translate-x-1/2 bg-zinc-500/80" />
          <div className="absolute top-[94px] left-1/2 h-20 w-px -translate-x-1/2 bg-zinc-500/80" />

          <div className="absolute top-[90px] left-[130px] h-2.5 w-2.5 rounded-full bg-zinc-200 animate-pulse" />
          <div className="absolute top-[90px] left-[258px] h-2.5 w-2.5 rounded-full bg-zinc-200 animate-pulse [animation-delay:180ms]" />
          <div className="absolute bottom-[66px] left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-zinc-200 animate-pulse [animation-delay:320ms]" />
        </div>
      </div>
    </section>
  );
}
