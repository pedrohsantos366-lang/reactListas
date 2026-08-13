import Link from "next/link";


import Rodape from "@/components/lista1/Rodape";

import PrimeiraProp from "@/components/lista2/PrimeiraProp";
import PropParagrafo from "@/components/lista2/PropParagrafo";
import DuasProps from "@/components/lista2/DuasProps";
import DesestruturarProps from "@/components/lista2/DesestruturarProps";
import PropNumerica from "@/components/lista2/PropNumerica";
import PropBoolean from "@/components/lista2/PropBoolean";
import PropsChildren from "@/components/lista2/PropsChildren";
import ValorPadrao from "@/components/lista2/ValorPadrao";
import TernarioJSX from "@/components/lista2/TernarioJSX";
import CondicionalComAnd from "@/components/lista2/CondicionalComAnd";
import ListaMap from "@/components/lista2/ListaMap";
import MapComIndice from "@/components/lista2/MapComIndice";
import TabelaViaMap from "@/components/lista2/TabelaViaMap";
import KeyCorreta from "@/components/lista2/KeyCorreta";
import ArrayObjetosCards from "@/components/lista2/ArrayObjetosCards";
import ListaDeProdutos from "@/components/lista2/ListaDeProdutos";
import ListaGenerica from "@/components/lista2/ListaGenerica";
import FilterMap from "@/components/lista2/FilterMap";
import GradeDeCards from "@/components/lista2/GradeDeCards";
import BadgeReutilizavel from "@/components/lista2/BadgeReutilizavel";

export default function Lista2() {
return (
<>
 <div className="mb-8"> <h1 className="mt-4 text-5xl font-bold text-[#c9a84c]">Lista 02</h1> <p className="mt-2 text-[#a0a0a0]">Props & Listas</p>


    <Link href="/" className="text-[#c9a84c] hover:underline">
      ← Voltar
    </Link>
  </div>

  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">



    <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
      <PrimeiraProp nome="Pedro" />
    </section>

    <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
      <PropParagrafo cargo="Desenvolvedor de Sistemas" />
    </section>

    <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
      <DuasProps
        nome="Pedro"
        cargo="Desenvolvedor de Sistemas"
      />
    </section>

    <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
      <DesestruturarProps
        nome="Pedro"
        cargo="Desenvolvedor de Sistemas"
      />
    </section>

    <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
      <PropNumerica anos={30} />
    </section>

    <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
      <PropBoolean ativo={true} />
    </section>

    <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
      <PropsChildren>
        <p>Este é um conteúdo passado como children.</p>
      </PropsChildren>
    </section>

    <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
      <ValorPadrao />
    </section>

    <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
      <TernarioJSX online={true} />
    </section>

    <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
      <CondicionalComAnd nome="Pedro" vip={true} />
    </section>

    <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
      <ListaMap />
    </section>

    <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
      <MapComIndice />
    </section>

    <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
      <TabelaViaMap />
    </section>

    <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
      <KeyCorreta />
    </section>

    <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
      <ArrayObjetosCards />
    </section>

    <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
      <ListaDeProdutos />
    </section>

    <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
      <ListaGenerica itens={["Item 1", "Item 2", "Item 3"]} />
    </section>

    <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
      <FilterMap />
    </section>

    <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
      <GradeDeCards />
    </section>

    <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
      <BadgeReutilizavel />
    </section>

    <section className="rounded-2xl border border-[#2b2b2b] bg-[#111111] p-6 transition hover:border-[#c9a84c]">
      <Rodape />
    </section>

  </div>
</>


);
}
