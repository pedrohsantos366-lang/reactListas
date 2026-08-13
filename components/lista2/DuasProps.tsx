export default function DuasProps({
  nome,
  cargo,
}: {
  nome: string;
  cargo: string;
}) {
  return (
    <div>
      <h3 className="text-xl font-bold text-[#c9a84c]">Duas Props</h3>
      <p>{nome}</p>
      <p>{cargo}</p>
    </div>
  );
}