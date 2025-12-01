"use client";
import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

const ThemeSideBar = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Evitar error de hidratación
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="fixed right-4 top-1/2 transform -translate-y-1/2 hidden lg:flex flex-col items-center gap-4 z-40">
      
      {/* Línea Superior */}
      <div className="h-15 w-[1px] bg-zinc-700"></div>

      {/* Botón Toggle */}
      {mounted ? (
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="group cursor-pointer relative flex items-center justify-center p-2 text-zinc-500 hover:text-gold-200 transition-all transform hover:scale-110"
          aria-label="Toggle theme"
        >
          {/* Lógica visual del icono */}
          {theme === "dark" ? (
             // Si es dark, mostramos el Sol para cambiar a Light
             <Sun size={20} className="transition-transform duration-500 rotate-0 group-hover:rotate-90" />
          ) : (
             // Si es light, mostramos la Luna para cambiar a Dark
             <Moon size={20} className="transition-transform duration-500 rotate-0 group-hover:-rotate-12" />
          )}
        </button>
      ) : (
        // Placeholder invisible para evitar saltos mientras carga
        <div className="w-5 h-5 opacity-0" />
      )}

      {/* Línea Inferior */}
      <div className="h-15 w-[1px] bg-zinc-700"></div>

      {/* Texto Vertical */}
      <span
        className="writing-vertical-rl text-xs text-zinc-500 tracking-[0.2em] uppercase rotate-180 cursor-pointer hover:text-gold-200 transition-colors"
        style={{ writingMode: "vertical-rl" }}
        onClick={() => mounted && setTheme(theme === "dark" ? "light" : "dark")}
      >
        {mounted && theme === "dark" ? "Light Mode" : "Light Mode"}
      </span>
    </div>
  );
};

export default ThemeSideBar;
