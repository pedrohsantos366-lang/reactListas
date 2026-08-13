export default function Variavel() {
  const nome = "Pedro Pais";

  return (
    <div className="rounded-2xl border border-[#c9a84c] bg-[#111111] p-6 text-center">
      <h3 className="text-xl font-semibold text-[#c9a84c]">Variável</h3>
      <p className="mt-2 text-lg text-white">{nome}</p>
    </div>
  );
}