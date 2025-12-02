
import { Menu } from "lucide-react";




const Navbar = () => {


  return (
    <nav className="flex items-center text-[#ece7da]  justify-between">
      
      <div className="text-2xl font-bold   tracking-[0.2em]  font-serif  ">INK.STUDIO</div>
      <div className="hidden space-x-12  text-xs font-medium uppercase tracking-widest   md:flex">
        <a href="#" className="hover:text-gold-100 transition-all duration-100 hover:scale-105">
          Home
        </a>
        <a href="#portfolio" className="hover:text-gold-100 transition-all duration-100 hover:scale-105">
          Portfolio
        </a>
        <a href="#" className="hover:text-gold-100  transition-all duration-100 hover:scale-105">
          Artists
        </a>
        <a href="#" className="hover:text-gold-100  transition-all duration-100 hover:scale-105">
          Contact
        </a>
      </div>
      <Menu className="  md:hidden" />
    </nav>
  );
};

export default Navbar;
