// components/backgrounds/ScrollLight.tsx
"use client";
import { useVisualMode } from "@/hooks/useVisualMode";

export default function ScrollLight({ intensity = 1 }) {
  const { scrollY, reduced } = useVisualMode();

  if (reduced) return null;

  return (
    <div
      className="absolute inset-0 pointer-events-none transition-opacity"
      style={{
        background: `
          radial-gradient(
            600px at 50% ${30 + scrollY * 0.05}%,
            rgba(255,255,255,${0.08 * intensity}),
            transparent 70%
          )
        `,
      }}
    />
  );
}