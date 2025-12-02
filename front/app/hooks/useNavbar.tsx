import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import React from "react";

export const useNavbar = () => {
  const router = useRouter();
  const pathname = usePathname();
  // Función para navegar o hacer scroll
  const handleNavigation = (targetId: string, targetPath = "/") => {
    if (pathname === targetPath) {
      const element = document.querySelector(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // Si estamos en otra página, navegamos a la ruta con el hash
      router.push(`${targetPath}${targetId}`);
    }
  };
  return {
    handleNavigation,
  };
};
