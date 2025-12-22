"use client";
import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

const ThemeSideBar = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggle = () => mounted && setTheme(theme === "dark" ? "light" : "dark");

  return (
    <>
      <div className="fixed right-4 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4 z-40">
        <div className="h-15 w-[1px] bg-zinc-700" />
        {mounted ? (
          <button
            onClick={toggle}
            className="group cursor-pointer relative flex items-center justify-center p-2 text-zinc-500 hover:text-gold-200 transition-all transform hover:scale-110"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun size={20} className="transition-transform duration-500 group-hover:rotate-90" />
            ) : (
              <Moon size={20} className="transition-transform duration-500 group-hover:-rotate-12" />
            )}
          </button>
        ) : (
          <div className="w-5 h-5 opacity-0" />
        )}
        <div className="h-15 w-[1px] bg-zinc-700" />
        <span
          className="text-xs text-zinc-500 tracking-[0.2em] uppercase rotate-180 cursor-pointer hover:text-gold-text transition-colors"
          style={{ writingMode: "vertical-rl" }}
          onClick={toggle}
        >
          {mounted && theme === "dark" ? "Dark Mode" : "Light Mode"}
        </span>
      </div>

      <div className="fixed bottom-4 right-4 lg:hidden z-40">
        {mounted && (
          <button
            onClick={toggle}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm text-zinc-600 shadow-md hover:text-gold-200"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        )}
      </div>
    </>
  );
};

export default ThemeSideBar;
