import { KoiFishSpotlightImage } from "@/public/vectors/koiFish";
import HeroText from "./HeroText";

const LandingPage = () => {
  return (
    <section className="relative  w-full overflow-hidden font-sans min-h-fit selection:bg-[#a79658] selection:text-black ">
      
      <div className="relative mx-auto flex  max-w-6xl flex-col items-center justify-center px-4 pb-10 sm:px-6 lg:hidden">
        {/* koi detrás */}
        <div className="pointer-events-none absolute inset-0 z-0 opacity-40">
          <KoiFishSpotlightImage className="w-full h-full" />
        </div>

        <div className="relative  z-10 w-full flex justify-center">
          <HeroText variant="card" />
        </div>
      </div>

      {/* DESKTOP */}
      <div
        className="
    relative hidden lg:flex
    min-h-[calc(100vh-6rem)]
    w-full             
    lg:px-16 px-4 pb-10 sm:px-6

    overflow-visible
  "
      >
        <div className="flex w-1/2 items-center">
          <HeroText variant="plain" />
        </div>
    <div
      className="
        pointer-events-none
        absolute
        left-240       
        top-1/2
        -translate-x-1/2
        -translate-y-1/2
        h-[900px] w-[800px]   
      "
    >
          <div className="absolute left-65 top-100 h-[900px] w-[800px] -translate-y-1/2 pointer-events-none">
            <KoiFishSpotlightImage className="w-full h-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LandingPage;
