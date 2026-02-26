import Radar from "@/components/Radar";

export default function DetectionSystemDisplay() {
  return (
    <div className="rounded-lg border border-[#21569c]/35 bg-zinc-950/80 p-4">
      <p className="mb-3 text-[10px] tracking-[0.16em] text-zinc-100">
        DETECTION SYSTEM
      </p>
      <div className="flex justify-center">
        <Radar />
      </div>
    </div>
  );
}
