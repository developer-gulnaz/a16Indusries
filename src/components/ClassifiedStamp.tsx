type ClassifiedStampProps = {
  label?: string;
};

export default function ClassifiedStamp({
  label = "CLASSIFIED",
}: ClassifiedStampProps) {
  return (
    <div className="pointer-events-none absolute top-4 right-4 rotate-6 border-2 border-[#21569c]/75 px-3 py-1 text-xs font-bold tracking-[0.18em] text-zinc-100 opacity-85">
      {label}
    </div>
  );
}
