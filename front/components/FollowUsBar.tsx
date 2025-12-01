import React from "react";
import { Menu, Instagram, Facebook, Twitter, X, BadgeX } from "lucide-react";
const FollowUsBar = () => {
  return (
    <div>
      {" "}
      <div className="fixed left-4 top-1/2 transform -translate-y-1/2 hidden lg:flex flex-col items-center gap-8 z-40">
        <div className="h-24 w-[1px] bg-zinc-700"></div>
        <a href="#" className="text-zinc-500 hover:text-gold-200 transition transform hover:-translate-y-1">
          <Instagram size={20} />
        </a>
        <a href="#" className="text-zinc-500 hover:text-gold-200 transition transform hover:-translate-y-1">
          <Facebook size={20} />
        </a>
        <a href="#" className="text-zinc-500 hover:text-gold-200 transition transform hover:-translate-y-1">
          <Twitter size={20} />
        </a>
        <div className="h-24 w-[1px] bg-zinc-700"></div>
        <span
          className="writing-vertical-rl text-xs text-zinc-500 tracking-[0.2em] uppercase rotate-180"
          style={{ writingMode: "vertical-rl" }}
        >
          Follow Us
        </span>
      </div>
    </div>
  );
};

export default FollowUsBar;
