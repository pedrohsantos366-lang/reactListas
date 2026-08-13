export default function FilterMap() {
  const alunos = [
    { id: 1, nome: "Ana", nota: 9 },
    { id: 2, nome: "Bruno", nota: 4 },
    { id: 3, nome: "Carla", nota: 7 },
  ];

  return (
    <div>
      <h3 className="text-xl font-bold text-[#c9a84c]">Filter + Map</h3>
      <ul className="list-disc pl-5">
        {alunos
          .filter((aluno) => aluno.nota >= 6)
          .map((aluno) => (
            <li key={aluno.id}>
              {aluno.nome} — Nota {aluno.nota}
            </li>
          ))}
      </ul>
    </div>
  );
}