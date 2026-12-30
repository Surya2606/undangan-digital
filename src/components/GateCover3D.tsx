"use client";

import React, { useEffect, useState } from "react";
import { MailOpen } from "lucide-react";

interface GateCover3DProps {
  guestName: string;
  onOpenComplete: () => void;
}

export default function GateCover3D({ guestName, onOpenComplete }: GateCover3DProps) {
  const [opening, setOpening] = useState(false);
  const [hidden, setHidden] = useState(false);

  // 1. Kunci posisi scroll selalu di paling atas saat undangan dibuka / di-refresh
  useEffect(() => {
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      if (window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }
  }, []);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);

    // 2. Pastikan layar tetap di paling atas (halaman pertama) & tunggu gerbang selesai membelah
    setTimeout(() => {
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      }
      onOpenComplete();
    }, 1350);

    setTimeout(() => {
      setHidden(true);
    }, 1850);
  };

  if (hidden) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden transition-opacity duration-700 ${opening ? "pointer-events-none" : ""}`}
      style={{
        opacity: opening ? 0 : 1,
        transitionDelay: opening ? "1150ms" : "0ms",
      }}
    >
      {/* Layer 1: Latar Gerbang Batu Taman */}
      <div className={`absolute inset-0 bg-cover bg-center transition-transform duration-[1600ms] ease-out ${opening ? "scale-125" : "scale-105"}`} style={{ backgroundImage: "url('/images/gate-arch-backdrop.webp')" }} />

      <div className="absolute inset-0 bg-gradient-to-b from-[#0E1310]/70 via-[#0E1310]/50 to-[#0E1310]/85" />

      {/* Layer 2: Sulur Bunga Gantung Atas */}
      <img
        src="/images/hanging-garland-top.webp"
        alt="Sulur Bunga Gerbang"
        className={`pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[115%] max-w-4xl object-contain z-20 transition-all duration-1000 ${opening ? "-translate-y-24 opacity-0" : "translate-y-0 opacity-100"}`}
      />

      {/* Layer 3: Sepasang Daun Pintu Besi Tempa 3D Membelah Kiri-Kanan */}
      <div className="relative w-full max-w-3xl h-[82vh] flex items-center justify-center px-4 z-10" style={{ perspective: "1600px" }}>
        <div className="relative w-full h-full flex">
          {/* Daun Pintu Kiri */}
          <div
            className="w-1/2 h-full flex justify-end items-center transition-transform duration-[1450ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transformOrigin: "left center",
              transform: opening ? "rotateY(-102deg)" : "rotateY(0deg)",
            }}
          >
            <img src="/images/gate-door-left.webp" alt="Gerbang Kiri" className="h-full w-auto max-w-full object-contain object-right drop-shadow-[0_20px_35px_rgba(0,0,0,0.65)]" />
          </div>

          {/* Daun Pintu Kanan */}
          <div
            className="w-1/2 h-full flex justify-start items-center transition-transform duration-[1450ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transformOrigin: "right center",
              transform: opening ? "rotateY(102deg)" : "rotateY(0deg)",
            }}
          >
            <img src="/images/gate-door-right.webp" alt="Gerbang Kanan" className="h-full w-auto max-w-full object-contain object-left drop-shadow-[0_20px_35px_rgba(0,0,0,0.65)]" />
          </div>
        </div>
      </div>

      {/* Layer 4: Kartu Undangan Tengah + Segel Lilin Emas */}
      <div className={`absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center transition-all duration-700 ${opening ? "opacity-0 scale-90" : "opacity-100 scale-100"}`}>
        <div className="max-w-md w-full rounded-3xl bg-[#151A16]/75 backdrop-blur-md border border-[#D6B779]/40 px-7 py-8 shadow-[0_25px_60px_rgba(0,0,0,0.65)]">
          <p className="text-[11px] uppercase tracking-[0.32em] text-[#D6B779]">The Wedding Invitation</p>

          <h1 className="font-script text-5xl sm:text-6xl text-[#FAF6EE] mt-2 mb-3 drop-shadow">Surya &amp; Intan</h1>

          <div className="my-4 py-3 px-4 rounded-2xl bg-white/5 border border-[#D6B779]/25">
            <p className="text-xs text-[#FAF6EE]/75">Kepada Yth. Bapak/Ibu/Saudara/i</p>

            <p className="font-serif text-xl sm:text-2xl font-semibold text-[#F5E6C4] mt-1">{guestName}</p>
          </div>

          <button onClick={handleOpen} className="group relative inline-flex flex-col items-center gap-2 mt-2 focus:outline-none">
            <div className="relative w-20 h-20 transition-transform duration-300 group-hover:scale-110">
              <img src="/images/wax-seal-3d.webp" alt="Segel Lilin Emas" className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]" />
            </div>

            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C8A45D] to-[#E5C98B] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#1A1610] shadow-lg transition-all group-hover:shadow-[#D6B779]/40">
              <MailOpen className="w-4 h-4" />
              Buka Undangan
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
