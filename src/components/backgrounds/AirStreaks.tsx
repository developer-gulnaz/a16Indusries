// components/backgrounds/AirStreaks.tsx
export default function AirStreaks() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      {[...Array(6)].map((_, i) => (
        <span
          key={i}
          className="air-streak"
          style={{
            top: `${Math.random() * 100}%`,
            animationDelay: `${i * 1.2}s`,
          }}
        />
      ))}
    </div>
  );
}