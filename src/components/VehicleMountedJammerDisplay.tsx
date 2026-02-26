import SignalWave from "@/components/SignalWave";

export default function VehicleMountedJammerDisplay() {
  return (
    <div className="relative h-40 rounded-lg border border-[#21569c]/35 bg-zinc-950/80 p-4">
      <div className="absolute bottom-8 left-6 h-8 w-28 rounded-sm border border-[#21569c]/60" />
      <div className="absolute bottom-14 left-20 h-6 w-1 rounded bg-[#21569c]/80" />
      <div className="absolute bottom-9 left-9 h-3 w-3 rounded-full border border-[#21569c]/70" />
      <div className="absolute right-8 bottom-9 h-3 w-3 rounded-full border border-[#21569c]/70" />
      <div className="absolute top-8 right-6">
        <SignalWave />
      </div>
      <p className="absolute top-3 left-3 text-[10px] tracking-[0.16em] text-zinc-100">
        VEHICLE MOUNTED JAMMER
      </p>
    </div>
  );
}
