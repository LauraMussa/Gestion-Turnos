"use client";

import { useState } from "react";
import { AuthLayout } from "./AuthLayout";
import { Input } from "./input";

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulación de login
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <AuthLayout
      title="Bienvenido"
      subtitle="Ingresa a tu cuenta para gestionar tus turnos"
      linkText="¿No tienes cuenta?"
      linkAction="Regístrate"
      linkHref="/register"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <Input
          label="Email" 
          type="email" 
          placeholder="ejemplo@email.com" 
          required 
        />
        
        <div className="flex flex-col">
          <Input 
            label="Contraseña" 
            type="password" 
            placeholder="••••••••" 
            required 
          />
          <a href="#" className="text-[10px] text-right text-gray-text hover:text-gold-text transition-colors uppercase tracking-wider -mt-3 mb-4">
            ¿Olvidaste tu contraseña?
          </a>
        </div>

        <button
          disabled={isLoading}
          className="mt-2 cursor-pointer group relative flex overflow-hidden rounded-sm items-center justify-center border border-gold-text px-8 py-3 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="absolute inset-0 w-0 bg-gold-text transition-all duration-400 ease-out group-hover:w-full"></span>
          <span className="relative z-10 text-sm font-bold uppercase tracking-widest text-gold-text group-hover:text-background transition-colors duration-300">
            {isLoading ? "Ingresando..." : "Iniciar Sesión"}
          </span>
        </button>
      </form>
    </AuthLayout>
  );
}
