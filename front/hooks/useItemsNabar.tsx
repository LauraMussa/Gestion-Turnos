"use client";
import { Archive, User, Settings, GalleryHorizontalEnd, Palette, ClipboardClock } from "lucide-react";
import { useNavbar } from "./useNavbar";

export const useItemsNabar = () => {
  const { handleNavigation } = useNavbar();

  return [
    {
      icon: <Palette size={18} />,
      label: "Artistas",
      onClick: () => handleNavigation("#artists", "/"),
      className: "hover:text-gold-text bg-transparent transition-colors",
      labelClassName: " bg-background backdrop-blur-lg border-none",
    },
    {
      icon: <GalleryHorizontalEnd size={18} />,
      label: "Porfolio",
      onClick: () => handleNavigation('','/portfolio'),
      className: "hover:text-gold-text transition-colors bg-transparent text-foreground",
      labelClassName: " bg-background backdrop-blur-lg border-none",
    },
    {
      icon: <ClipboardClock size={18} />,
      label: "Turnos",
      onClick: () => handleNavigation('','/appointments'),
      className: "hover:text-gold-text transition-colors bg-transparent ",
      labelClassName: " bg-background backdrop-blur-lg border-none",
    },
    {
      icon: <User size={18} />,
      label: "Perfil",
      onClick: () => handleNavigation('','/profile'),
      className: "hover:text-gold-text bg-transparent transition-colors",
      labelClassName: " bg-background  backdrop-blur-lg border-none",
    },
  ];
};
