
import { Menu, Instagram, Facebook, Twitter, ChevronRight } from "lucide-react";
import FollowUsBar from "./FollowUsBar";
const HeroText = () => {
  return (
    <div className="flex  text-font-light flex-1 flex-col justify-center ml-4 max-w-2xl">
      <FollowUsBar />
      <h1 className="font-serif text-5xl leading-none  md:text-7xl lg:text-8xl">
        ETERNAL <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-font-light to-zinc-600 ">
          MEMORIES
        </span>
      </h1>

      <p className="mt-8 max-w-md text-lg leading-relaxed text-zinc-300 font-light">
        Transformamos tus ideas en arte permanente. El dolor es temporal, la tinta es para siempre. Reserva tu
        sesión con nuestros especialistas.
      </p>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <button className="cursor-pointer group relative flex overflow-hidden rounded-sm items-center justify-center gap-3 border border-gold-100 px-8 py-4 backdrop-blur-sm transition-all hover:text-black ">
          {/* CAPA DE FONDO ANIMADA (El truco está aquí) */}
          <span className="absolute inset-0 w-0 bg-gold-200 transition-all duration-400 ease-out group-hover:w-full"></span>

          {/* CONTENIDO DEL BOTÓN (Debe tener z-index para quedar arriba del fondo) */}
          <div className="relative z-10 flex items-center gap-3">
            <span className="text-sm font-bold uppercase tracking-widest text-gold-100 group-hover:text-black transition-colors duration-300">
              Reservar Turno
            </span>
            <ChevronRight
              size={16}
              className="text-gold-100 group-hover:text-black transition-colors duration-300"
            />
          </div>
        </button>

        <button className="px-8 hover:text-gold-100  transition-all duration-200 py-4 text-sm font-bold uppercase tracking-widest text-zinc-400 cursor-pointer">
          Ver Galería
        </button>
      </div>
    </div>
  );
};

export default HeroText;
