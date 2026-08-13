export default function TabelaViaMap() {
  const alunos = [
    { id: 1, nome: "Ana", nota: 9 },
    { id: 2, nome: "Bruno", nota: 7 },
    { id: 3, nome: "Carla", nota: 10 },
  ];

  return (
    <div>
      <h3 className="text-xl font-bold text-[#c9a84c]">Tabela via map</h3>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-[#2b2b2b]">
            <th className="py-1">Nome</th>
            <th className="py-1">Nota</th>
          </tr>
        </thead>
        <tbody>
          {alunos.map((aluno) => (
            <tr key={aluno.id} className="border-b border-[#1f1f1f]">
              <td className="py-1">{aluno.nome}</td>
              <td className="py-1">{aluno.nota}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}