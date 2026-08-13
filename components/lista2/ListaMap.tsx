export default function ListaMap() {
  const nomes = ["Ana", "Bruno", "Carla"];

  return (
    <div>
      <h3 className="text-xl font-bold text-[#c9a84c]">Lista com map</h3>
      <ul className="list-disc pl-5">
        {nomes.map((nome, index) => (
          <li key={index}>{nome}</li>
        ))}
      </ul>
    </div>
  );
}