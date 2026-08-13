export default function PrimeiraProp({ nome }: { nome: string }) {
  return (
    <div>
      <h3 className="text-xl font-bold text-[#c9a84c]">Primeira Prop</h3>
      <p>Olá, {nome}!</p>
    </div>
  );
}