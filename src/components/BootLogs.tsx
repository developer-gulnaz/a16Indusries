"use client";

import { useEffect, useState } from "react";

const logs = [
  "[ OK ] Initializing Defense Grid",
  "[ OK ] AI Threat Engine Online",
  "[ ACTIVE ] Counter-UAS Armed",
];

export default function BootLogs() {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleCount((count) => {
        if (count >= logs.length) {
          clearInterval(interval);
          return count;
        }
        return count + 1;
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="rounded-lg border border-[#21569c]/30 bg-zinc-950/70 p-5">
      <p className="mb-4 text-xs tracking-[0.18em] text-zinc-100">
        BOOT SEQUENCE
      </p>
      <div className="space-y-2 text-sm">
        {logs.slice(0, visibleCount).map((line) => (
          <p key={line} className="text-zinc-100">
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}
