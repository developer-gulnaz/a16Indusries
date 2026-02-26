import AntiDroneGunDisplay from "@/components/AntiDroneGunDisplay";
import ClassifiedStamp from "@/components/ClassifiedStamp";
import DetectionSystemDisplay from "@/components/DetectionSystemDisplay";
import OmnidirectionalJammerDisplay from "@/components/OmnidirectionalJammerDisplay";
import VehicleMountedJammerDisplay from "@/components/VehicleMountedJammerDisplay";

export default function AntiDronesPage() {
  return (
    <section className="relative mx-auto w-full max-w-6xl space-y-6">
      <ClassifiedStamp />
      <h1 className="text-3xl font-bold tracking-[0.16em] text-zinc-100 sm:text-4xl">
        ANTI-DRONES
      </h1>
      <div className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-[#21569c]/30 bg-zinc-950/70 p-5">
            <h2 className="text-sm tracking-[0.14em] text-zinc-100">
              Anti-Drone Gun
            </h2>
            <p className="mt-2 text-sm text-zinc-200/85">
              Precision interception platform for line-of-sight neutralization.
            </p>
          </div>
          <AntiDroneGunDisplay />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-[#21569c]/30 bg-zinc-950/70 p-5">
            <h2 className="text-sm tracking-[0.14em] text-zinc-100">
              Omnidirectional Jammer 2
            </h2>
            <p className="mt-2 text-sm text-zinc-200/85">
              Wide-spectrum disruption unit available in static and portable
              deployment modes.
            </p>
          </div>
          <OmnidirectionalJammerDisplay />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-[#21569c]/30 bg-zinc-950/70 p-5">
            <h2 className="text-sm tracking-[0.14em] text-zinc-100">
              Detection System
            </h2>
            <p className="mt-2 text-sm text-zinc-200/85">
              Continuous detection stack for early warning and classification.
            </p>
          </div>
          <DetectionSystemDisplay />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-[#21569c]/30 bg-zinc-950/70 p-5">
            <h2 className="text-sm tracking-[0.14em] text-zinc-100">
              Vehicle Mounted Jammer
            </h2>
            <p className="mt-2 text-sm text-zinc-200/85">
              Mobile electronic countermeasure node for convoy and perimeter
              protection.
            </p>
          </div>
          <VehicleMountedJammerDisplay />
        </div>
      </div>
      
    </section>
  );
}
