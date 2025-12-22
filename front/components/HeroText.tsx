import { ChevronRight } from "lucide-react";

interface HeroTextProps {
  variant?: "card" | "plain";
}

const HeroText = ({ variant = "plain" }: HeroTextProps) => {
  const isCard = variant === "card";

  return (
    <div
      className={[
        "flex flex-1 flex-col justify-center ml-5 text-font-light/90",
        isCard ? "items-center text-center" : "items-start text-left",
        isCard
          ? "bg-transparent backdrop-blur-xs rounded-xl px-6 py-8 sm:px-10 sm:py-10 md:px-12 md:py-12 "
          : "", 
      ].join(" ")}
    >
      <h1
        className="
          font-serif 
          text-3xl leading-tight tracking-[0.35em]
          sm:text-4xl
          md:text-5xl
          lg:text-8xl lg:leading-none lg:tracking-[0.9rem]
        "
      >
        ETERNAL
        <br />
        <span>MEMORIES</span>
      </h1>

      <div className={`mt-8 flex flex-col gap-4 sm:flex-row ${isCard ? "justify-center" : ""}`}>
        <button className="group relative flex cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-sm border border-gold-text px-5 py-3 text-[0.7rem] font-bold uppercase tracking-[0.25em] backdrop-blur-sm transition-all sm:px-7 sm:py-3.5 sm:text-xs lg:px-8 lg:py-4 lg:text-sm">
          <span className="absolute inset-0 w-0 bg-gold-text transition-all duration-400 ease-out group-hover:w-full" />
          <div className="relative z-10 flex items-center gap-3">
            <span className="text-gold-text group-hover:text-background transition-colors duration-300">
              Reservar turno
            </span>
            <ChevronRight
              size={14}
              className="text-gold-text group-hover:text-background transition-colors duration-300"
            />
          </div>
        </button>

        <button className="px-5 py-3 text-[0.7rem] sm:px-7 sm:py-3.5 sm:text-xs lg:px-8 lg:py-4 lg:text-sm font-bold uppercase tracking-[0.25em] text-font-light cursor-pointer hover:text-gold-text transition-all duration-200">
          Ver galería
        </button>
      </div>
    </div>
  );
};

export default HeroText;
