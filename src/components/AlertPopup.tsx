"use client";

import { useEffect, useState } from "react";
import AILoadingDots from "@/components/AILoadingDots";

export default function AlertPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed right-4 bottom-4 z-[70] w-[min(22rem,calc(100vw-2rem))] border border-[#21569c]/40 bg-black/95 p-4 shadow-[0_0_28px_rgba(248,113,113,0.35)]">
      <p className="text-xs tracking-[0.16em] text-zinc-100">ALERT POPUP</p>
      <p className="mt-2 text-sm text-zinc-200/90">
        Unauthorized UAS signature detected in protected sector.
      </p>
      <div className="mt-3 flex items-center justify-between text-[10px] tracking-[0.16em] text-zinc-100">
        <span>AI RESPONSE</span>
        <AILoadingDots />
      </div>
      <button
        onClick={() => setOpen(false)}
        className="mt-3 border border-[#21569c]/35 px-2 py-1 text-[10px] tracking-[0.16em] text-zinc-100 transition hover:bg-[#21569c]/40"
      >
        ACKNOWLEDGE
      </button>
    </div>
  );
}
