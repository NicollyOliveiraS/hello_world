import Titulo from "./Titulo";


export default function Cartao(){
    return(
        <div className="bg-white rounded-lg shadow-md p-6">
            <Titulo 
            titulo="Título do Cartão"
            subtitulo="Subtítulo do Cartão"
            />

            <p className="text-gray-700 mt-4">Este é o conteúdo do cartão. Você pode colocar qualquer informação aqui.</p>
            <div className="flex space-x-4 mt-4">
                <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                    Ação
                </button>
                <button className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">
                    Cancelar
                </button>
                <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
                    Excluir
                </button>
            </div>
        </div>
    );
}