export default function DesestruturarProps({
  nome,
  cargo,
}: {
  nome: string;
  cargo: string;
}) {
  return (
    <div>
      <h3 className="text-xl font-bold text-[#c9a84c]">Desestruturar Props</h3>
      <p>{nome}</p>
      <p>{cargo}</p>
    </div>
  );
}