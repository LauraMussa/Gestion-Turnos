// components/AuthLayout.tsx
import React from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import ThemeSideBar from "./ThemeSideBar";

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
  imageSrc: string;
}

const AuthLayout = ({ children, title, subtitle, imageSrc }: AuthLayoutProps) => {
  return (
    // 1. bg-background y text-font-light se adaptan al tema
    <div className="flex min-h-screen w-full bg-background text-font-light transition-colors duration-300">
      <ThemeSideBar/>
      {/* Sección Izquierda: Imagen Decorativa */}
      <div className="relative hidden w-0 flex-1 lg:block">
        <Image
          className="absolute inset-0 w-full h-full object-cover object-[center_65%] opacity-80 grayscale hover:grayscale-0 transition-all duration-1000"
          src={imageSrc}
          alt="Tattoo Art"
          width={800}
          height={800}
        />
        {/* Gradiente adaptativo: En light mode usa un degradado blanco/crema, en dark usa negro */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-transparent" />
        
        <div className="absolute bottom-10 left-10 z-10">
          <h2 className="text-4xl font-serif tracking-widest text-foreground">INK.STUDIO</h2>
          <p className="text-gold-500 text-sm tracking-[0.3em] uppercase mt-2">Art on Skin</p>
        </div>
      </div>

      {/* Sección Derecha: Formulario */}
      {/* Usamos border-border-dark y un fondo sutil */}
      <div className="flex flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24 border-l border-border-dark bg-background/50 backdrop-blur-sm">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          
          <Link href="/" className="flex items-center gap-2 text-sm text-font-light/70 hover:text-gold-500 transition-colors mb-8 group">
            <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>

          <div>
            <h2 className="mt-6 text-3xl font-serif font-bold tracking-tight text-font-light">{title}</h2>
            <p className="mt-2 text-sm text-font-light/80">
              {subtitle}
            </p>
          </div>

          <div className="mt-8">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
