export default function PropParagrafo({ cargo }: { cargo: string }) {
  return (
    <div>
      <h3 className="text-xl font-bold text-[#c9a84c]">Prop em Parágrafo</h3>
      <p>Cargo: {cargo}</p>
    </div>
  );
}