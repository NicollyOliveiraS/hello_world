import BoasVindas  from "@/componentes/BoasVindas";
import Titulo from "@/componentes/Titulo";
import Cartao from "@/componentes/Cartao";

export default function Home() {
  
  return (
    <div className="flex flex-col h-screen justify-center items-center m-6">
    <Titulo 
    titulo="Página Inicial"
    subtitulo="Vamos aprender a criar aplicações web com React e Next.js"
    />
  <br />
      <BoasVindas nome="Nicolly" />
      <br />

      <Cartao  />
      <br />
    
  </div>
  );
}
