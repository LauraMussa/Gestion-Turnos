"use client";
import React from "react";

interface KoiFishProps {
  className?: string;
}

export const KoiFishSpotlightImage: React.FC<KoiFishProps> = ({ className }) => {
  return (
    <div className={`relative select-none ${className || ""}`}>
      <img
        src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
        alt="Background"
        className="w-full h-full object-contain opacity-60 pointer-events-none scale-100"
        style={{
          transform: "rotate(-45deg)",
          content: "var(--koi-url)",
        }}
      />
    </div>
  );
};
