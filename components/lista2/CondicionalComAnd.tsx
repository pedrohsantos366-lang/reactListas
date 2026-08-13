export default function CondicionalComAnd({
  nome,
  vip,
}: {
  nome: string;
  vip: boolean;
}) {
  return (
    <div>
      <h3 className="text-xl font-bold text-[#c9a84c]">Condicional com AND</h3>
      <p>{nome}</p>
      {vip && <span className="text-yellow-400 font-bold">⭐ VIP</span>}
    </div>
  );
}