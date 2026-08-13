export default function PropBoolean({ ativo }: { ativo: boolean }) {
  return (
    <div>
      <h3 className="text-xl font-bold text-[#c9a84c]">Prop Boolean</h3>
      <p>{ativo ? "Usuário ativo" : "Usuário inativo"}</p>
    </div>
  );
}