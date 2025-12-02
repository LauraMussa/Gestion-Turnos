"use client";
import { useRef, useState } from "react";

interface KoiFishProps {
  className?: string;
}

export const KoiFishSpotlightImage: React.FC<KoiFishProps> = ({ className }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    setOpacity(1);
  };

  // AUMENTA ESTE VALOR para hacer el cuadrado más grande
  const size = 300; // Antes era aprox 190px, ahora 300px
  const half = size / 2;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setOpacity(0)}
      className={`relative z-10 select-none ${className || ""}`}
    >
      <img
        // No ponemos src aquí, o ponemos uno transparente de placeholder
        src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
        alt="Background"
        className="w-full h-full object-contain opacity-60 pointer-events-none scale-90"
        style={{
          transform: "rotate(-45deg)",
          content: "var(--koi-url)", // ESTA ES LA MAGIA
        }}
      />

      {/* <img
        src="/vectors/FINAL.svg"
        alt="Background"
        className="w-full h-full object-contain opacity-20 pointer-events-none "
        style={{ transform: "rotate(-45deg)" }}
      /> */}

      {/* <div
        className="absolute inset-0 w-full h-full pointer-events-none will-change-[mask-image]"
        style={{
          opacity: opacity,
          maskImage: `
            linear-gradient(90deg, transparent, black ${pos.x - half}px, black ${
            pos.x + half
          }px, transparent),
            linear-gradient(0deg, transparent, black ${pos.y - half}px, black ${pos.y + half}px, transparent)
          `,
          // Importante: Asegura que los prefijos webkit estén correctos
          WebkitMaskImage: `
            linear-gradient(90deg, transparent, black ${pos.x - half}px, black ${
            pos.x + half
          }px, transparent),
            linear-gradient(0deg, transparent, black ${pos.y - half}px, black ${pos.y + half}px, transparent)
          `,
          maskComposite: "source-in",
          WebkitMaskComposite: "source-in",
          transition: "opacity 0.3s ease-out",
        }}
      >
        <img
          src="/vectors/FINAL.svg"
          alt="Reveal"
          className="w-full h-full object-contain opacity-80 pointer-events-none scale-75"
          style={{ transform: "rotate(-45deg)" }}
          // className="w-full h-full object-contain drop-shadow-[0_2_8px_rgba(171,171,171,0.9)]"
          // style={{ transform: "rotate(-45deg)" }}
        />
      </div> */}
    </div>
  );
};
