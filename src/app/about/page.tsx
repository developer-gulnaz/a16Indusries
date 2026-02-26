import About3DCube from "@/components/backgrounds/About3DCube";
import BootLogs from "@/components/BootLogs";

export default function AboutPage() {
  return (
    <section className="w-full">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <div className="space-y-8 lg:pr-8">
            <header className="space-y-3">
              <h1 className="text-3xl font-bold tracking-[0.16em] text-zinc-100 sm:text-4xl">
                ABOUT
              </h1>
              <p className="max-w-3xl text-sm leading-relaxed text-zinc-200/85 sm:text-base">
                A16 INDUSTRIES builds defense autonomy systems for contested
                airspace. Our mission is to secure critical infrastructure and
                front-line operations using intelligent drones, persistent
                sensing, and rapid counter-UAS response architecture.
              </p>
            </header>
            <BootLogs />
          </div>

          <div className="flex min-h-[360px] items-start justify-center lg:sticky lg:top-24 lg:justify-end">
            <About3DCube />
          </div>
        </div>
      </div>
    </section>
  );
}
