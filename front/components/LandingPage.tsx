import { KoiFishSpotlightImage } from "@/public/vectors/koiFish";
import HeroText from "./HeroText";

const LandingPage = () => {
  return (
    <div className="  relative  w-full overflow-hidden font-sans  selection:bg-[#a79658]600 selection:text-black">
      <div className="relative flex  px-6 py-8 md:px-16">
        <div className="flex min-h-screen w-200">
          <HeroText />
        </div>
        <div className="absolute right-50   w-[900px] h-[900px] pointer-events-auto">
          <KoiFishSpotlightImage className="w-full h-full" />
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
