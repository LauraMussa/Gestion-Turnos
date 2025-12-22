import { Instagram, Facebook, Twitter } from "lucide-react";

const FollowUsBar = () => {
  return (
    <>
      <div className="fixed left-5 top-108 -translate-y-1/2 hidden lg:flex flex-col items-center gap-8 z-40">
        <div className="h-15 w-[1px] bg-zinc-700" />
        <a href="#" className="text-zinc-500 hover:text-gold-200 transition transform hover:-translate-y-1">
          <Instagram size={20} />
        </a>
        <a href="#" className="text-zinc-500 hover:text-gold-200 transition transform hover:-translate-y-1">
          <Facebook size={20} />
        </a>
        <a href="#" className="text-zinc-500 hover:text-gold-200 transition transform hover:-translate-y-1">
          <Twitter size={20} />
        </a>
        <div className="h-15 w-[1px] bg-zinc-700" />
        <span
          className="text-xs text-zinc-500 tracking-[0.2em] uppercase rotate-180"
          style={{ writingMode: "vertical-rl" }}
        >
          Follow Us
        </span>
      </div>

      {/* Mobile/Tablet: fila pequeña abajo-izquierda */}
      <div className="fixed bottom-4 left-4 flex lg:hidden items-center gap-3 z-40 text-zinc-500">
        <Instagram size={18} className="hover:text-gold-200 transition" />
        <Facebook size={18} className="hover:text-gold-200 transition" />
        <Twitter size={18} className="hover:text-gold-200 transition" />
      </div>
    </>
  );
};

export default FollowUsBar;
