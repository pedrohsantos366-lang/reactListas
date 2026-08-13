function Badge({ texto }: { texto: string }) {
  return (
    <span className="inline-block rounded-full bg-[#c9a84c] px-3 py-1 text-black font-semibold">
      {texto}
    </span>
  );
}

export default function BadgeReutilizavel() {
  return (
    <div>
      <h3 className="text-xl font-bold text-[#c9a84c] mb-3">Badge Reutilizável</h3>
      <div className="flex flex-wrap gap-2">
        <Badge texto="React" />
        <Badge texto="TypeScript" />
        <Badge texto="Tailwind" />
      </div>
    </div>
  );
}