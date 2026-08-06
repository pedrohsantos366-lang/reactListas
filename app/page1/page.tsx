import Calculadora from "@/components/lista01/Calculadora";
import CardAluno from "@/components/lista01/CardAluno";
import Contador from "@/components/lista01/Contador";
import Rodape from "@/components/lista01/Rodape";
import Template from "@/components/lista01/Template";
import Titulo from "@/components/lista01/Titulo";
import Variavel from "@/components/lista01/Variavel";

export default function Lista1() {
  return (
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
  );
}
