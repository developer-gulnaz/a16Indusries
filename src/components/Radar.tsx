import LockOnTarget from "@/components/LockOnTarget";

export default function Radar() {
  return (
    <div className="relative h-[300px] w-[300px] overflow-hidden rounded-full border-2 border-[#00ff99] bg-[radial-gradient(circle,rgba(0,255,153,0.15)_1px,transparent_1px)] [background-size:20px_20px]">
      <div className="absolute inset-0 animate-[spin_2s_linear_infinite] bg-[conic-gradient(rgba(0,255,153,0.4),rgba(0,255,153,0.05),transparent_60%)]" />
      <LockOnTarget />
    </div>
  );
}
