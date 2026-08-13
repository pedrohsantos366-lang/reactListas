import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center px-6">
      <div className="w-full max-w-4xl">

        {/* Cabeçalho */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-[#c9a84c]">Nexus</h1>
          <p className="mt-3 text-lg text-[#a0a0a0]">
            Exercícios de React • Desenvolvimento de Sistemas
          </p>
        </div>

        {/* Cards das listas */}
        <div className="grid gap-6 sm:grid-cols-2">

          <Link
            href="/page1"
            className="group rounded-2xl border border-[#2b2b2b] bg-[#111111] p-8 transition duration-300 hover:border-[#c9a84c] hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(201,168,76,0.15)]"
          >
            <div className="text-4xl mb-4">📘</div>
            <h2 className="text-2xl font-bold text-[#c9a84c]">Lista 01</h2>
            <p className="mt-2 text-[#a0a0a0]">
              Componentes, JSX, variáveis, templates e estrutura básica do React.
            </p>
            <span className="mt-6 inline-block text-[#c9a84c] group-hover:translate-x-1 transition-transform">
              Acessar →
            </span>
          </Link>

          <Link
            href="/page2"
            className="group rounded-2xl border border-[#2b2b2b] bg-[#111111] p-8 transition duration-300 hover:border-[#c9a84c] hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(201,168,76,0.15)]"
          >
            <div className="text-4xl mb-4">📙</div>
            <h2 className="text-2xl font-bold text-[#c9a84c]">Lista 02</h2>
            <p className="mt-2 text-[#a0a0a0]">
              Props, children, listas, map, filter e renderização condicional.
            </p>
            <span className="mt-6 inline-block text-[#c9a84c] group-hover:translate-x-1 transition-transform">
              Acessar →
            </span>
          </Link>

        </div>

      </div>
    </main>
  );
}