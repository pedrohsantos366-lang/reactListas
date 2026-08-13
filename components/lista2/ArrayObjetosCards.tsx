export default function ArrayObjetosCards() {
  const alunos = [
    { id: 1, nome: "Ana", nota: 9 },
    { id: 2, nome: "Bruno", nota: 7 },
    { id: 3, nome: "Carla", nota: 10 },
  ];

  return (
    <div>
      <h3 className="text-xl font-bold text-[#c9a84c] mb-3">Array de Objetos em Cards</h3>
      <div className="space-y-2">
        {alunos.map((aluno) => (
          <div
            key={aluno.id}
            className="rounded-lg border border-[#2b2b2b] p-3 bg-[#0d0d0d]"
          >
            <p className="font-semibold">{aluno.nome}</p>
            <p className="text-sm text-[#a0a0a0]">Nota: {aluno.nota}</p>
          </div>
        ))}
      </div>
    </div>
  );
}