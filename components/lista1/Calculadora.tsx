export default function Calculadora() {
  const nota = 5 + 3;

  return (
    <div className="rounded-2xl border border-[#c9a84c] bg-[#111111] p-6 text-center">
      <h3 className="text-xl font-semibold text-[#c9a84c]">Calculadora</h3>
      <p className="mt-3 text-white">Nota final</p>
      <p className="mt-1 text-3xl font-bold text-[#c9a84c]">{nota}</p>
    </div>
  );
}