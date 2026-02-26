// components/silhouettes/RadarSilhouette.tsx
export function RadarSilhouette() {
  return (
    <svg
      className="absolute right-1/4 bottom-0 w-[300px]"
      viewBox="0 0 300 600"
      fill="none"
    >
      <rect x="130" y="120" width="40" height="360" fill="#141414" />
      <ellipse cx="150" cy="120" rx="90" ry="30" fill="#1f1f1f" />
      <ellipse cx="150" cy="120" rx="30" ry="10" fill="#21569c" />
    </svg>
  );
}