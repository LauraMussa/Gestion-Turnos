// components/ui/GoogleButton.tsx
import { FcGoogle } from "react-icons/fc"; // Instalar react-icons

export const GoogleButton = ({ onClick, text = "Continuar con Google" }: { onClick?: () => void, text?: string }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full cursor-pointer flex items-center justify-center gap-3 px-4 py-3 bg-background border border-border-dark hover:border-gold-text/50 hover:bg-border-dark/5 transition-all duration-300 rounded-sm group"
    >
      <FcGoogle size={20} />
      <span className="text-sm font-medium text-font-light group-hover:text-gold-text transition-colors">
        {text}
      </span>
    </button>
  );
};
