import Link from "next/link";

export default function Sobre(){
    return(
        <div className="flex flex-col h-screen justify-center items-center">
            <h1 className="text-blue-950 text-5xl">Sobre o projeto</h1>
            <p>Informações sobre o projeto</p>
            <br />

            <Link href={"/"}>Início</Link>
        </div>
    )
}