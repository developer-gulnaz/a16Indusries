import Home3DBackground from "@/components/backgrounds/Home3DBackground";
import SectionBackground from "@/components/backgrounds/SectionBackground";
import HomeAntiDroneGraphic from "@/components/HomeAntiDroneGraphic";
import HomeClearGraphics from "@/components/HomeClearGraphics";
import HomeDroneGraphic from "@/components/HomeDroneGraphic";
import HomeMissionFeed from "@/components/HomeMissionFeed";
import CTASection from "@/components/sections/CTASection";
import ProductSection from "@/components/sections/ProductSection";
import VisionSection from "@/components/sections/VisionSection";
import TypingHero from "@/components/TypingHero";

export default function Home() {
  return (
    <section className="w-full">
      <div className="flex w-full flex-col">
        <div
          className="relative flex min-h-[calc(100vh-5rem)] lg:min-h-[110vh] w-full flex-col items-center justify-center overflow-hidden text-center"
        >
          <div className="pointer-events-none absolute inset-0 z-0 grid place-items-center overflow-hidden [perspective:800px]">
            <div className="origin-center [transform:scale(0.6)] sm:[transform:scale(0.72)] md:[transform:scale(0.86)] lg:[transform:scale(1)]"><Home3DBackground /></div>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl space-y-4 px-4 sm:px-6 lg:px-10">
            <TypingHero />
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-zinc-200/80 sm:text-base">
              AI-powered autonomous drone operations and counter-UAS defense
              networks built for persistent surveillance, rapid classification,
              and mission-critical response.
            </p>
          </div>
        </div>

        <section className="relative isolate  w-full overflow-hidden bg-[#070707] py-20">
          {/* <div className="origin-center [transform:scale(0.6)] sm:[transform:scale(0.72)] md:[transform:scale(0.86)] lg:[transform:scale(1)]"><Home3DBackground /></div> */}
          <SectionBackground />
          <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black via-black/75 to-transparent" />
          <div className="relative z-10 mx-auto flex min-h-[40rem] w-full max-w-7xl items-center px-4 sm:px-6 lg:px-10">
            <div className="max-w-2xl space-y-4">
              <p className="text-xs tracking-[0.18em] text-zinc-100">
                AIR DOMINANCE PLATFORM
              </p>
              <h2 className="text-3xl leading-tight text-zinc-100 sm:text-4xl lg:text-5xl">
                Sensor fusion and response architecture for modern air defense.
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-zinc-200/80 sm:text-base">
                Integrated detection, tracking, and neutralization workflows
                designed for critical sites, field operations, and strategic
                perimeter protection.
              </p>
            </div>
          </div>
        </section>

        <section className="w-full bg-black py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
            <div className="mb-8 max-w-3xl space-y-3">
              <p className="text-xs tracking-[0.18em] text-zinc-100">
                SYSTEMS OVERVIEW
              </p>
              <h3 className="text-2xl leading-tight text-zinc-100 sm:text-3xl">
                Operational graphics and telemetry views for command decisions.
              </h3>
              <p className="text-sm leading-relaxed text-zinc-200/75 sm:text-base">
                A unified visual layer for mission status, drone activity, and
                anti-drone response posture.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <HomeDroneGraphic />
              <HomeMissionFeed />
              <HomeAntiDroneGraphic />
            </div>
          </div>
        </section>

        <HomeClearGraphics />
        <VisionSection />
        <ProductSection />
        <CTASection />
      </div>
    </section>
  );
}

