import type { FC } from "react";

interface HeroProps{
    nombre: string;
    fecha: string;
    imagenFondo: string;
}

export const Hero: FC<HeroProps> = ({nombre, fecha, imagenFondo}) => {
    return(
        <section className="relative w-full h-screen flex flex-col items-center justify-center text-white overflow-hidden">
            <img src={imagenFondo} alt="Festejada" className="absolute inset-0 w-full h-full object-cover object-center z-0" />
            <div className="absolute inset-0 bg-black/40 z-10">

            </div>
            <div className="z-20 flex flex-col items-center text-center px-6 drop-shadow-lg">
                <p className="uppercase tracking-[0.3em] text-sm md:text-base mb-4 font-light">
                    Mis XV Años
                </p>
                <h1 className="font-serif text-5xl md:text-7xl mb-6">
                    {nombre}
                </h1>
                <div className="w-20 h-\[1px\] bg-white mb-6"></div>
                <p className="text-lg md:text-xl font-light tracking-wide">
                    {fecha}
                </p>
            </div>

            <div className="absolute botton-10 z-20 animate-bounce flex flex-col items-center">
                <span className="text-xs uppercase tracking-widest mb-2 opacity-80">
                    Desliza
                </span>
                <svg className="w-6 h-6 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </div>
        </section>
    )
}