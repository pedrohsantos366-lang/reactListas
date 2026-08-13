export default function Template() {
  const nome = "Pedro";
  const curso = "Desenvolvimento de Sistemas";

  return (
    <div className="rounded-2xl border border-[#c9a84c] bg-[#111111] p-6">
      <h3 className="text-xl font-semibold text-[#c9a84c]">Template String</h3>
      <p className="mt-2 text-white">
        Meu nome é <span className="font-semibold text-[#c9a84c]">{nome}</span>
      </p>
      <p className="text-[#a0a0a0]">
        Curso: {curso}
      </p>
    </div>
  );
}