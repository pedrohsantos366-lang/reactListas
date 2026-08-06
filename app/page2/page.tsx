import Link from "next/link";
import AninharComponentes from "@/components/lista0/AninharComponentes";
import ArrayObjetosCards from "@/components/lista02/ArrayObjetosCards";
import BadgeReutilizavel from "@/components/lista02/BadgeReutilizavel";
import CondicionalComAnd from "@/components/lista02/CondicionalComAnd";
import DesestruturarProps from "@/components/lista02/DesestruturarProps";
import DuasProps from "@/components/lista02/DuasProps";
import FilterMap from "@/components/lista02/FilterMap";
import GradeDeCards from "@/components/lista02/GradeDeCards";
import KeyCorreta from "@/components/lista02/KeyCorreta";
import ListaDeProdutos from "@/components/lista02/ListaDeProdutos";
import ListaGenerica from "@/components/lista02/ListaGenerica";
import ListaMap from "@/components/lista02/ListaMap";
import MapComIndice from "@/components/lista02/MapComIndice";
import PrimeiraProp from "@/components/lista02/PrimeiraProp";
import PropBoolean from "@/components/lista02/PropBoolean";
import PropNumerica from "@/components/lista02/PropNumerica";
import PropParagrafo from "@/components/lista02/PropParagrafo";
import PropsChildren from "@/components/lista02/PropsChildren";
import TabelaViaMap from "@/components/lista02/TabelaViaMap";
import TernarioJSX from "@/components/lista02/TernarioJSX";
import ValorPadrao from "@/components/lista02/ValorPadrao";

export function Lista2() {
return ( <main className="min-h-screen bg-[#0a0a0a] text-white py-10 px-5"> <div className="mx-auto max-w-7xl">
{/* Cabeçalho */} <div className="mb-10"> <Link
         href="/"
         className="inline-flex items-center gap-2 rounded-full border border-[#c9a84c] px-4 py-2 text-[#c9a84c] transition hover:bg-[#c9a84c] hover:text-black"
       >
← Voltar </Link>

```
      <h1 className="mt-4 text-5xl font-bold text-[#c9a84c]">Lista 02</h1>
      <p className="mt-2 text-[#a0a0a0]">Props e Listas</p>
    </div>

    {/* Grid de Cards */}
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">

      <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
        <AninharComponentes />
      </section>

      <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
        <ArrayObjetosCards />
      </section>

      <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
        <BadgeReutilizavel />
      </section>

      <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
        <CondicionalComAnd nome="Gustavo" vip={true} />
      </section>

      <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
        <DesestruturarProps
          nome="Gustavo"
          cargo="Desenvolvedor de Sistemas"
        />
      </section>

      <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
        <DuasProps
          nome="Gustavo"
          cargo="Desenvolvedor de Sistemas"
        />
      </section>

      <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
        <FilterMap />
      </section>

      <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
        <GradeDeCards />
      </section>

      <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
        <KeyCorreta />
      </section>

      <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
        <ListaDeProdutos />
      </section>

      <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
        <ListaGenerica itens={["Item 1", "Item 2", "Item 3"]} />
      </section>

      <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
        <ListaMap />
      </section>

      <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
        <MapComIndice />
      </section>

      <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
        <PrimeiraProp nome="Gustavo" />
      </section>

      <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
        <PropBoolean ativo={true} />
      </section>

      <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
        <PropNumerica anos={30} />
      </section>

      <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
        <PropParagrafo cargo="Desenvolvedor de Sistemas" />
      </section>

      <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
        <PropsChildren>
          <p>Este é um conteúdo passado como children.</p>
        </PropsChildren>
      </section>

      <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
        <TabelaViaMap />
      </section>

      <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
        <TernarioJSX online={true} />
      </section>

      <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
        <ValorPadrao />
      </section>

    </div>
  </div>
</main>


);
}
