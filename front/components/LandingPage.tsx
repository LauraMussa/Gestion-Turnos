import React from 'react'
import Navbar from './Navbar';
import HeroText from './HeroText';

const LandingPage = () => {
    return (
    <div className="  relative min-h-screen w-full overflow-hidden font-sans  selection:bg-[#a79658]600 selection:text-black">
      {/* --- FONDO COMPLETO (Background Image) --- */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/backgroundTattoo10.png"
          alt="Background"
          className="h-full w-full object-cover object-center grayscale brightness-50 contrast-125"
        />
        <div className="absolute inset-0 bg-linear-to-r from-black/60 via-black/40 to-black/0"></div>
      </div>
      {/* --- CONTENIDO (Z-Index alto para estar sobre la imagen) --- */}
      <div className="relative z-10 flex min-h-screen flex-col justify-between px-6 py-8 md:px-16">
     
        <Navbar />
        <HeroText />
  
      </div>
    </div>
  );
  
}

export default LandingPage