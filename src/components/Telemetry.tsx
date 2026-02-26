"use client";

import { useEffect, useState } from "react";

type TelemetryState = {
  altitude: number;
  speed: number;
  signal: number;
};

function generateTelemetry(): TelemetryState {
  return {
    altitude: Math.floor(300 + Math.random() * 4700),
    speed: Math.floor(40 + Math.random() * 180),
    signal: Math.floor(65 + Math.random() * 35),
  };
}

export default function Telemetry() {
  const [data, setData] = useState<TelemetryState>(generateTelemetry);

  useEffect(() => {
    const timer = setInterval(() => {
      setData(generateTelemetry());
    }, 800);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="rounded-lg border border-[#21569c]/30 bg-zinc-950/70 p-5 shadow-[0_0_30px_rgba(33,86,156,0.15)]">
      <h3 className="mb-4 text-xs tracking-[0.18em] text-zinc-100">
        LIVE TELEMETRY
      </h3>
      <div className="space-y-3 text-sm">
        <p className="flex items-center justify-between border-b border-[#21569c]/15 pb-2">
          <span className="text-zinc-200/80">Altitude</span>
          <span className="text-zinc-100">{data.altitude} m</span>
        </p>
        <p className="flex items-center justify-between border-b border-[#21569c]/15 pb-2">
          <span className="text-zinc-200/80">Speed</span>
          <span className="text-zinc-100">{data.speed} m/s</span>
        </p>
        <p className="flex items-center justify-between">
          <span className="text-zinc-200/80">Signal Strength</span>
          <span className="text-zinc-100">{data.signal}%</span>
        </p>
      </div>
    </div>
  );
}
