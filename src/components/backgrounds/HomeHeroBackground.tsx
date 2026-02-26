export default function HomeHeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-gradient-to-b from-sky-500/20 via-[#21569c]/10 to-black/85" />
      <div className="absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_0%,rgba(103,232,249,0.2),rgba(0,0,0,0)_72%)]" />
      <div className="absolute -top-16 left-1/2 h-64 w-[34rem] -translate-x-1/2 rounded-full bg-[#21569c]/12 blur-3xl" />
      <div className="absolute top-20 -left-20 h-56 w-72 rounded-full bg-sky-300/10 blur-3xl" />
      <div className="absolute top-24 -right-20 h-56 w-80 rounded-full bg-[#21569c]/10 blur-3xl" />
      <div className="absolute bottom-0 left-1/2 h-40 w-[40rem] -translate-x-1/2 rounded-full bg-black/60 blur-2xl" />
    </div>
  );
}
