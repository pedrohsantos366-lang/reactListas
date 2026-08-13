export default function KeyCorreta() {
  const pessoas = [
    { id: 1, nome: "Ana" },
    { id: 2, nome: "Bruno" },
    { id: 3, nome: "Carla" },
  ];

  return (
    <div>
      <h3 className="text-xl font-bold text-[#c9a84c]">Key Correta</h3>
      <ul className="list-disc pl-5">
        {pessoas.map((pessoa) => (
          <li key={pessoa.id}>{pessoa.nome}</li>
        ))}
      </ul>
    </div>
  );
}