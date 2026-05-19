interface TituloProps{
    titulo: string;
    subtitulo: string;
}

export default function Titulo(props: TituloProps){
    
    return(
        <div>
        <h1 className="text-blue-950 text-5xl">
            {props.titulo}
        </h1>
        <h4 className="text-slate-600 text-lg">
            {props.subtitulo}
        </h4>
        </div>
    )
}

    
