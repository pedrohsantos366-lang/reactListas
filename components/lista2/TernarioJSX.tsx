export default function TernarioJSX({ online }: { online: boolean }) {
  return (
    <div>
      <h3 className="text-xl font-bold text-[#c9a84c]">Ternário JSX</h3>
      <p>{online ? "🟢 Online" : "🔴 Offline"}</p>
    </div>
  );
}