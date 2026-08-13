export default function MapComIndice() {
  const itens = ["Item A", "Item B", "Item C"];

  return (
    <div>
      <h3 className="text-xl font-bold text-[#c9a84c]">Map com Índice</h3>
      <ul className="list-disc pl-5">
        {itens.map((item, index) => (
          <li key={index}>
            {index + 1}. {item}
          </li>
        ))}
      </ul>
    </div>
  );
}