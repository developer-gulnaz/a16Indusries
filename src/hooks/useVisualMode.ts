// hooks/useVisualMode.ts
"use client";
import { useEffect, useState } from "react";

export function useVisualMode() {
  const [reduced, setReduced] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const isLowPower =
      window.innerWidth < 768 ||
      navigator.hardwareConcurrency <= 4;

    setReduced(isLowPower);

    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return { reduced, scrollY };
}