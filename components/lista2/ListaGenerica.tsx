export default function ListaGenerica({
  itens,
}: {
  itens: string[];
}) {
  return (
    <div>
      <h3 className="text-xl font-bold text-[#c9a84c]">Lista Genérica</h3>
      <ul className="list-disc pl-5">
        {itens.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}