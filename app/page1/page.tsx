import Link from "next/link";
import Calculadora from "@/components/lista1/Calculadora";
import CardAluno from "@/components/lista1/CardAluno";
import Contador from "@/components/lista1/Contador";
import Rodape from "@/components/lista1/Rodape";
import Template from "@/components/lista1/Template";
import Titulo from "@/components/lista1/Titulo";
import Variavel from "@/components/lista1/Variavel";
export default function Lista1() {
  return (
    <>
 <div className="mb-8"> <h1 className="mt-4 text-5xl font-bold text-[#c9a84c]">Lista 01</h1> <p className="mt-2 text-[#a0a0a0]">componente</p>


    <Link  href="/" className="text-[#c9a84c] hover:underline">
      ← Voltar
    </Link>
  </div>
    <div >
      <div>

        <Titulo />
        <br />
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        <CardAluno />
        <CardAluno />
        <CardAluno />
        </div>
        <br />
        <Calculadora />
        <br />
        <Variavel />
      </div>
      <Template />

      <>
        <Template />
      </>
      <Contador />
      <Rodape />
    </div>
    </>
  );
}
