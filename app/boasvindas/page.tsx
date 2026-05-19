 import Link from "next/link";
export default function Boasvindas(){
    const nome = "Nicolly"
    const mensagem = "Bom dia"
    return(
        <div className="flex flex-col h-screen justify-center items-center">
            <h1 className="text-blue-950 text-5xl">Bem vindo ao curso de React</h1>
            <p>{mensagem}, {nome}!</p>
            <br />
                <Link href={"/"}>Início</Link>
        </div>
    )
}