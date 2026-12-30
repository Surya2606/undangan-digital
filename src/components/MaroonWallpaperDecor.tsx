"use client";

import React from "react";

interface MaroonWallpaperDecorProps {
  ready: boolean;
  variant?: "default" | "garden" | "pavilion";
}

export default function MaroonWallpaperDecor({ ready, variant = "default" }: MaroonWallpaperDecorProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
      {/* Sorot cahaya lembut di tengah & kilau emas halus */}
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 h-[380px] w-[680px] rounded-full blur-3xl opacity-35"
        style={{
          background: "radial-gradient(circle, rgba(232,201,136,0.28) 0%, rgba(143,19,30,0.12) 55%, transparent 75%)",
        }}
      />

      {/* Kelopak bunga melayang lembut */}
      <img src="/images/rose-petals-float.webp" alt="" className={`absolute inset-0 h-full w-full object-cover animate-petals-drift transition-opacity duration-1000 delay-300 ${ready ? "opacity-45" : "opacity-0"}`} />

      {/* Ornamen sudut kiri atas */}
      <img
        src={variant === "pavilion" ? "/images/botanical-sprig.webp" : "/images/corner-rose-mini.webp"}
        alt=""
        className={`absolute top-6 left-4 sm:left-8 w-20 sm:w-28 object-contain transition-all duration-1000 delay-500 ${ready ? "opacity-45 translate-x-0 translate-y-0" : "opacity-0 -translate-x-6 -translate-y-6"}`}
      />

      {/* Ornamen sudut kanan bawah */}
      <img
        src={variant === "garden" ? "/images/corner-rose-mini.webp" : "/images/botanical-sprig.webp"}
        alt=""
        className={`absolute bottom-16 right-4 sm:right-8 w-20 sm:w-28 -scale-x-100 object-contain transition-all duration-1000 delay-700 ${ready ? "opacity-45 translate-x-0 translate-y-0" : "opacity-0 translate-x-6 translate-y-6"}`}
      />

      {/* Kupu-kupu emas kecil di area tepi atas kanan */}
      <img
        src="/images/butterfly-gold.webp"
        alt=""
        className={`hidden sm:block absolute top-14 right-10 w-11 h-11 object-contain animate-butterfly-idle transition-all duration-1000 delay-900 ${ready ? "opacity-65 translate-y-0" : "opacity-0 -translate-y-4"}`}
      />
    </div>
  );
}
