"use client";
import Dock from "@/components/Dock";
import FollowUsBar from "@/components/FollowUsBar";
import LandingPage from "@/components/LandingPage";
import Portfolio from "@/components/Portfolio";
import ThemeSideBar from "@/components/ThemeSideBar";
import { useItemsNabar } from "../hooks/useItemsNabar";

const page = () => {
  const items = useItemsNabar();
  return (
    <>
      <div className="flex  absolute">
        <span className="text-font-light top-12 relative left-20  z-50 text-3xl font-thin ">LOGO</span>
        <span>
          <Dock items={items} baseItemSize={45} magnification={60} />
        </span>
      </div>
      <FollowUsBar />
      <LandingPage />
      <Portfolio />
      <ThemeSideBar />
    </>
  );
};

export default page;
