"use client";

import { useState } from "react";

type ModeSelectorProps = {
  options?: string[];
};

export default function ModeSelector({
  options = ["PASSIVE", "ACTIVE", "ENGAGE"],
}: ModeSelectorProps) {
  const [mode, setMode] = useState(options[0] ?? "PASSIVE");

  return (
    <div className="inline-flex items-center gap-2 border border-[#21569c]/30 bg-zinc-950/70 p-1 text-[10px] tracking-[0.14em]">
      {options.map((option) => {
        const active = option === mode;
        return (
          <button
            key={option}
            onClick={() => setMode(option)}
            className={`px-2 py-1 transition ${
              active
                ? "bg-[#21569c]/45 text-zinc-100"
                : "text-zinc-100/80 hover:bg-[#21569c]/25"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
