"use client";
import { works } from "@/moks/tattooMoks";
import { useState } from "react";

// Definimos la estructura de cada ítem del portafolio



const Portfolio = () => {
  // Estado para saber cuál está activo (hover). Null = ninguno.
  const [activeId, setActiveId] = useState<number | null>(null);

  return (
    <section id="portfolio" className="w-full  py-20 px-4 md:px-20">
  
      <div className="mb-12 flex items-end gap-4 border-b border-border-dark  -dark pb-4">
        <h2 className="text-3xl md:text-4xl font-serif text-font-light tracking-wide">PORTFOLIO</h2>
      </div>

      <div className="flex h-[600px] w-full gap-2 overflow-hidden">
        {works.map((work) => (
          <div
            key={work.id}
            onMouseEnter={() => setActiveId(work.id)}
            onMouseLeave={() => setActiveId(null)}
            className={`
              relative cursor-pointer overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]
              ${activeId === work.id ? "flex-[2.5] grayscale-0" : "flex-1 grayscale"}
              ${activeId !== null && activeId !== work.id ? "opacity-30" : "opacity-100"} 
              hover:grayscale-0
            `}
          >
      
            <img
              src={work.image}
              alt={work.title}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />

            {/* Overlay Gradiente Oscuro (siempre visible un poco, más fuerte abajo) */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40" />

            {/* Número ID (Arriba) */}
            <span className="absolute top-6 left-0 w-full text-center text-xs font-bold text-zinc-500">
              0{work.id}
            </span>

            {/* Texto Vertical (Nombre del Estilo) - Visible cuando NO está expandido */}
            <div
              className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300
              ${activeId === work.id ? "opacity-0" : "opacity-100"}
              `}
            >
              <h3 className="whitespace-nowrap text-lg font-bold uppercase tracking-[0.5em] text-zinc-300 [writing-mode:vertical-rl] rotate-180">
                {work.title}
              </h3>
            </div>

            {/* Info Detallada (Nombre Artista + Estilo) - Visible SOLO al expandir */}
            <div
              className={`absolute bottom-0 left-0 w-full p-8 transition-all duration-500 transform
              ${activeId === work.id ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}
              `}
            >
              <div className="border-l-2 border-gold-500 pl-4">
                <p className="text-xs uppercase tracking-widest text-gold-500 mb-1">{work.artist}</p>
                <h3 className="text-3xl font-serif text-white uppercase leading-none mb-2">{work.title}</h3>
                <p className="text-sm text-zinc-400">{work.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
