// components/auth/AuthLayout.tsx
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { KoiFishSpotlightImage } from "@/public/vectors/koiFish";

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
  linkText: string;
  linkHref: string;
  linkAction: string;
}

export const AuthLayout = ({
  children,
  title,
  subtitle,
  linkText,
  linkHref,
  linkAction,
}: AuthLayoutProps) => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden p-4">
      {/* Botón volver flotante */}
      <Link
        href="/"
        className="absolute top-8 left-8 flex items-center gap-2 text-sm uppercase tracking-widest text-font-light hover:text-gold-text transition-colors duration-300"
      >
        <ChevronLeft size={16} />
        Volver
      </Link>
     
      {/* Tarjeta de Autenticación */}
      <div className="w-full max-w-md relative z-10 ">
        {/* Decoración de borde dorado sutil */}
        {/* <div className="absolute -inset-0.5  rounded-sm blur opacity-30 "></div> */}

        <div className="relative bg-background/80 backdrop-blur-md border border-border-dark  p-8 md:p-12 rounded-lg ">
          <div className="mb-8 text-center">
            <h1 className="font-serif text-4xl text-font-light mb-2 tracking-tight">{title}</h1>
            <p className="text-gray-text text-sm font-light">{subtitle}</p>
          </div>

          {children}

          <div className="mt-8 text-center text-xs text-gray-text font-light uppercase tracking-wider">
            {linkText}{" "}
            <Link
              href={linkHref}
              className="text-gold-text hover:text-gold-200 underline decoration-gold-500/30 underline-offset-4 transition-all font-bold ml-1"
            >
              {linkAction}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
