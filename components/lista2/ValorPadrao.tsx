export default function ValorPadrao({ nome = "Visitante" }: { nome?: string }) {
  return (
    <div>
      <h3 className="text-xl font-bold text-[#c9a84c]">Valor Padrão</h3>
      <p>Bem-vindo, {nome}!</p>
    </div>
  );
}