import NoFlyZoneGrid from "@/components/NoFlyZoneGrid";
import Telemetry from "@/components/Telemetry";

const capabilities = [
  "Autonomous Navigation",
  "ISR",
  "AI Tracking",
  "Encrypted Comms",
];

export default function DronesPage() {
  return (
    <section className="relative mx-auto w-full max-w-6xl space-y-6 overflow-hidden rounded-lg p-3 sm:p-4">
      <NoFlyZoneGrid />
      <h1 className="text-3xl font-bold tracking-[0.16em] text-zinc-100 sm:text-4xl">
        DRONES
      </h1>
      <div className="relative z-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border border-[#21569c]/30 bg-zinc-950/70 p-5">
          <h2 className="mb-4 text-xs tracking-[0.18em] text-zinc-100">
            CAPABILITIES
          </h2>
          <ul className="space-y-3 text-zinc-200">
            {capabilities.map((capability) => (
              <li
                key={capability}
                className="rounded border border-[#21569c]/15 bg-black/40 px-3 py-2"
              >
                {capability}
              </li>
            ))}
          </ul>
        </div>
        <Telemetry />
      </div>
    </section>
  );
}
