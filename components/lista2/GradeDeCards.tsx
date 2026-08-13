export default function GradeDeCards() {
  const alunos = [
    { id: 1, nome: "Ana" },
    { id: 2, nome: "Bruno" },
    { id: 3, nome: "Carla" },
    { id: 4, nome: "Daniel" },
  ];

  return (
    <div>
      <h3 className="text-xl font-bold text-[#c9a84c] mb-3">Grade de Cards</h3>
      <div className="grid grid-cols-2 gap-2">
        {alunos.map((aluno) => (
          <div
            key={aluno.id}
            className="rounded-lg border border-[#2b2b2b] p-3 bg-[#0d0d0d] text-center"
          >
            {aluno.nome}
          </div>
        ))}
      </div>
    </div>
  );
}