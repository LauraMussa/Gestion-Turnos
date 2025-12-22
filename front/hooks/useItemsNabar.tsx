"use client";

import {
  Palette,
  GalleryHorizontalEnd,
  ClipboardClock,
  User,
  LogOut,
  ArrowRight,
  ContactRoundIcon,
} from "lucide-react";
import { useNavbar } from "./useNavbar";
import { useAuth } from "@/hooks/useAuth"; // selector de Redux

export const useItemsNabar = () => {
  const { handleNavigation } = useNavbar();
  const { isAuth, logout } = useAuth();

  const publicItems = [
    {
      icon: <Palette size={18} />,
      label: "Artistas",
      onClick: () => handleNavigation("#artists", "/"),
      className: "hover:text-gold-text bg-transparent transition-colors",
      labelClassName: "bg-background backdrop-blur-lg border-none",
    },
    {
      icon: <GalleryHorizontalEnd size={18} />,
      label: "Portfolio",
      onClick: () => handleNavigation("", "/portfolio"),
      className: "hover:text-gold-text transition-colors bg-transparent text-foreground",
      labelClassName: "bg-background backdrop-blur-lg border-none",
    },
    {
      icon: <ContactRoundIcon size={18} />,
      label: "Contactanos",
      onClick: () => handleNavigation("", "/contact"),
      className: "hover:text-gold-text transition-colors bg-transparent",
      labelClassName: "bg-background backdrop-blur-lg border-none",
    },
  ];

  if (!isAuth) {
    return [
      ...publicItems,
      {
        icon: <ArrowRight size={18} />,
        label: "Iniciar sesión",
        onClick: () => handleNavigation("", "/login"),
        className: "hover:text-gold-text transition-colors bg-transparent",
        labelClassName: "bg-background backdrop-blur-lg border-none",
      },
    ];
  }

  return [
    ...publicItems,
    {
      icon: <User size={18} />,
      label: "Perfil",
      onClick: () => handleNavigation("", "/profile"),
      className: "hover:text-gold-text bg-transparent transition-colors",
      labelClassName: "bg-background backdrop-blur-lg border-none",
    },
    {
      icon: <ClipboardClock size={18} />,
      label: "Mis turnos",
      onClick: () => handleNavigation("", "/appointments"),
      className: "hover:text-gold-text bg-transparent transition-colors",
      labelClassName: "bg-background backdrop-blur-lg border-none",
    },
    {
      icon: <LogOut size={18} />,
      label: "Cerrar sesión",
      onClick: logout,
      className: "hover:text-gold-text bg-transparent text-destructive hover:bg-destructive/10 transition-colors",
      labelClassName: "bg-background backdrop-blur-lg border-none",
    },
  ];
};
