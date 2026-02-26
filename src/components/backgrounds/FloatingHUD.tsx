// components/backgrounds/FloatingHUD.tsx
export default function FloatingHUD() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute top-1/4 left-1/3 hud-orb" />
      <div className="absolute bottom-1/3 right-1/4 hud-orb delay-2000" />
      <div className="absolute top-2/3 left-1/5 hud-orb delay-4000" />
    </div>
  );
}