// components/silhouettes/JammerSilhouette.tsx
export function JammerSilhouette() {
  return (
    <svg
      className="absolute right-10 bottom-10 w-[420px] opacity-80"
      viewBox="0 0 600 300"
      fill="none"
    >
      <rect x="50" y="120" width="360" height="60" fill="#121212" />
      <rect x="380" y="100" width="160" height="100" fill="#1a1a1a" />
      <rect x="140" y="180" width="60" height="80" fill="#0d0d0d" />
    </svg>
  );
}