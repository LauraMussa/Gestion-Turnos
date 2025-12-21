"use client";
import { useRouter, usePathname } from "next/navigation";

export const useNavbar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const handleNavigation = (targetId: string, targetPath = "/") => {
    if (pathname === targetPath) {
      const element = document.querySelector(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      router.push(`${targetPath}${targetId}`);
    }
  };
  return {
    handleNavigation,
  };
};
