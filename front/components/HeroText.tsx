import { ChevronRight } from "lucide-react";

const HeroText = () => {
  return (
    <div className="flex text-font-light/90  flex-1 flex-col justify-center  ml-4 ">
      <h1 className="font-serif text-5xl leading-none  md:text-7xl lg:text-8xl">
        ETERNAL <br />
        <span>MEMORIES</span>
      </h1>

      <p className="mt-8 max-w-xl text-lg leading-relaxed text-gray-text font-light">
        Transformamos tus ideas en arte permanente. El dolor es temporal, la tinta es para siempre. Reserva tu
        sesión con nuestros especialistas.
      </p>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <button className="cursor-pointer group relative flex overflow-hidden rounded-sm items-center justify-center gap-3 border border-gold-text px-8 py-4 backdrop-blur-sm transition-all  ">
          <span className="absolute inset-0 w-0 bg-gold-text transition-all duration-400 ease-out group-hover:w-full"></span>

          {/* CONTENIDO DEL BOTÓN (Debe tener z-index para quedar arriba del fondo) */}
          <div className="relative z-10 flex items-center gap-3">
            <span className="text-sm font-bold uppercase tracking-widest text-gold-text group-hover:text-background transition-colors duration-300">
              Reservar Turno
            </span>
            <ChevronRight
              size={16}
              className="text-gold-text group-hover:text-background transition-colors duration-300"
            />
          </div>
        </button>

        <button className="px-8 hover:text-gold-100  transition-all duration-200 py-4 text-sm font-bold uppercase tracking-widest text-font-light cursor-pointer hover:text-gold-text">
          Ver Galería
        </button>
      </div>
    </div>
  );
};

export default HeroText;
