"use client";

import { useState } from "react";
import { Eye, EyeClosed } from "lucide-react"; // EyeOff es el nombre correcto en Lucide (EyeClosed a veces no existe o es alias)

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  touched?: boolean;
}

export const Input = ({ label, error, touched, className, type, ...props }: InputProps) => {
  const [showPassword, setShowPassword] = useState(false);

  // Solo habilitamos la funcionalidad si el input es de tipo password
  const isPasswordType = type === "password";
  
  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="flex flex-col gap-1.5 mb-4">
      <div className="flex justify-between items-baseline">
        <label className="text-xs font-bold uppercase tracking-widest text-font-light ml-1">
          {label}
        </label>
        {touched && error && (
          <span className="text-[10px] font-medium text-rose-500 uppercase tracking-wide ">
            {error}
          </span>
        )}
      </div>

      <div className="relative w-full"> {/* Contenedor relativo para posicionar el icono */}
        <input
          // Si es password y está visible -> text, sino usa el tipo original (password, email, etc)
          type={isPasswordType && showPassword ? "text" : type}
          className={`
            w-full bg-transparent border px-4 py-3 
            text-font-light placeholder:text-gray-text/50 text-sm
            focus:outline-none focus:ring-1 transition-all duration-300 rounded-sm
            ${
              touched && error
                ? "border-rose-500/50 focus:border-rose-500 focus:ring-rose-500/20"
                : "border-border-dark focus:border-gold-text focus:ring-gold-text/50"
            }
            ${className}
            ${isPasswordType ? "pr-10" : ""} /* Padding extra a la derecha si hay icono */
          `}
          {...props}
        />

        {isPasswordType && (
          <button
            type="button" 
            onClick={togglePassword}
            className="absolute right-3 top-1/2 -translate-y-1/2 transition-all duration-200 text-gray-text hover:text-gold-text  cursor-pointer bg-transparent border-none p-0"
            tabIndex={-1} // Opcional: para que no moleste al navegar con tab
          >
            {showPassword ? (
              <Eye size={18} strokeWidth={1.5} />
            ) : (
              <EyeClosed size={18} strokeWidth={1.5} />
            )}
          </button>
        )}
      </div>
    </div>
  );
};
