"use client";
import Dock from "@/components/Dock";
import FollowUsBar from "@/components/FollowUsBar";
import LandingPage from "@/components/LandingPage";
import Portfolio from "@/components/Portfolio";
import ThemeSideBar from "@/components/ThemeSideBar";
import { useItemsNabar } from "../hooks/useItemsNabar";
import ContactUs from "@/components/contact/ContactUs";

const Page = () => {
  const items = useItemsNabar();

  return (
    <>
      <header className="relative min-h-[72px] sm:min-h-[80px] lg:min-h-[96px]">
        <span className="inline-flex items-center h-full text-font-light mt-9 text-xl sm:text-2xl font-thin px-4 sm:px-6 lg:px-18">
          LOGO
        </span>

        <div className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 py-4 sm:px-6 lg:px-16">
          <Dock items={items} baseItemSize={45} magnification={60} />
        </div>
      </header>

      <FollowUsBar />
      <ThemeSideBar />
      <main className="pt-20 sm:pt-24 lg:pt-24">
        <LandingPage />
        <Portfolio />
        <ContactUs />
      </main>
    </>
  );
};

export default Page;
