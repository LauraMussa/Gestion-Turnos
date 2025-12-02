"use client";
import Dock from "@/components/Dock";
import FollowUsBar from "@/components/FollowUsBar";
import LandingPage from "@/components/LandingPage";
import Portfolio from "@/components/Portfolio";
import ThemeSideBar from "@/components/ThemeSideBar";
import { Home, Archive, User, Settings } from "lucide-react";

const page = () => {
  const items = [
    {
      icon: <Home size={18} />,
      label: "Home",
      onClick: () => alert("Home!"),
      className: "hover:text-gold-text bg-transparent transition-colors",
            labelClassName: " bg-background backdrop-blur-lg border-none"
    },
    {
      icon: <Archive size={18} />,
      label: "Archive",
      onClick: () => alert("Archive!"),
      className: "hover:text-gold-text transition-colors bg-transparent text-foreground",
            labelClassName: " bg-background backdrop-blur-lg border-none",
    },
    {
      icon: <User size={18} />,
      label: "Profile",
      onClick: () => alert("Profile!"),
      className: "hover:text-gold-text transition-colors bg-transparent ",
            labelClassName: " bg-background backdrop-blur-lg border-none",
    },
    {
      icon: <Settings size={18} />,
      label: "Settings",
      onClick: () => alert("Settings!"),
      className: "hover:text-gold-text bg-transparent transition-colors",
      labelClassName: " bg-background  backdrop-blur-lg border-none",
    },
  ];
  return (
    <>
      <Dock items={items} baseItemSize={45} magnification={60} />
      <FollowUsBar />
      <LandingPage />
      <Portfolio />
      <ThemeSideBar />
    </>
  );
};

export default page;
