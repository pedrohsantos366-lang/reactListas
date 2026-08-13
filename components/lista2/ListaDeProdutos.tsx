export default function ListaDeProdutos() {
  const produtos = [
    { id: 1, nome: "Teclado", preco: 120 },
    { id: 2, nome: "Mouse", preco: 80 },
    { id: 3, nome: "Monitor", preco: 900 },
  ];

  return (
    <div>
      <h3 className="text-xl font-bold text-[#c9a84c]">Lista de Produtos</h3>
      <ul className="list-disc pl-5">
        {produtos.map((produto) => (
          <li key={produto.id}>
            {produto.nome} — R$ {produto.preco}
          </li>
        ))}
      </ul>
    </div>
  );
}