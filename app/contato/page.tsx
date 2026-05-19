import Link from "next/link";

export default function Contato(){
    return(
        <div className="flex flex-col h-screen justify-center items-center">
            <h1 className="text-blue-950 text-5xl">Contato</h1>
           <p>Telefone: (15) 1234-5678</p>
            <p>Email: contato@exemplo.com</p>
            <br />
             <Link href={"/"}>Início</Link>
        </div>
    )
}