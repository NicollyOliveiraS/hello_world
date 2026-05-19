import Link  from "next/link";
export default function Header(){
    return(
        <header className="w-full h-16 bg-white border-b border-slate-200
        px-6 flex items-center justify-between">
            <h1 className="text-xl font-bold">Meu projeto</h1>
            <nav className="flex items-center"> 
                <ul className="flex space-x-6">
                    <li><Link href={"/"} className="text-sm font-medium text-slate-600 hover:text-blue-800">Home</Link></li>
                    <li><Link href={"/boasvindas"} className="text-sm font-medium text-slate-600 hover:text-blue-800">Boas Vindas</Link></li>
                    
                    <li><Link href={"/sobre"} className="text-sm font-medium text-slate-600 hover:text-blue-800">Sobre</Link></li>
                    <li><Link href={"/contato"} className="text-sm font-medium text-slate-600 hover:text-blue-800">Contato</Link></li>
                </ul>
            </nav>
              
           
        </header>
    )
}