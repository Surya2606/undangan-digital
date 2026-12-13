"use client";

import React, { useEffect, useState } from "react";

interface DoveFlightProps {
  /** Mulai terbang saat Hero ready */
  active: boolean;
  /** Delay mulai terbang setelah Hero terbuka (ms) */
  startDelayMs?: number;
  /** Durasi terbang melintas hingga hinggap (ms) */
  flightDurationMs?: number;
  /** Arah masuk burung: dari kiri atas atau kanan atas */
  side?: "left" | "right";
  /** Posisi akhir hinggap (class Tailwind) */
  perchClassName?: string;
  /** Callback saat burung sudah hinggap diam */
  onLanded?: () => void;
}

const FLAP_FRAMES = [
  "/images/dove-flap-1.png",
  "/images/dove-flap-2.png",
  "/images/dove-flap-3.png",
  "/images/dove-flap-4.png",
  "/images/dove-flap-5.png",
  "/images/dove-flap-6.png",
  "/images/dove-flap-7.png",
  "/images/dove-flap-8.png",
  "/images/dove-flap-9.png",
];

export default function DoveFlight({
  active,
  startDelayMs = 850,
  flightDurationMs = 1550,
  side = "left",
  perchClassName = "bottom-3 left-4 w-24 h-24 sm:w-28 sm:h-28",
  onLanded,
}: DoveFlightProps) {
  const [phase, setPhase] = useState<"waiting" | "flying" | "perched">("waiting");
  const [frameIndex, setFrameIndex] = useState(0);

  // Preload 9 frame kepakan + pose hinggap agar tidak berkedip saat transisi
  useEffect(() => {
    [...FLAP_FRAMES, "/images/dove-perched.png"].forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, []);

  // Timeline fase: waiting -> flying -> perched
  useEffect(() => {
    if (!active) return;

    const startTimer = setTimeout(() => {
      setPhase("flying");
    }, startDelayMs);

    const landTimer = setTimeout(() => {
      setPhase("perched");
      onLanded?.();
    }, startDelayMs + flightDurationMs);

    return () => {
      clearTimeout(startTimer);
      clearTimeout(landTimer);
    };
  }, [active, startDelayMs, flightDurationMs, onLanded]);

  // Siklus kepakan sayap 9 frame (22 FPS) selama fase flying
  useEffect(() => {
    if (phase !== "flying") return;
    const interval = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % FLAP_FRAMES.length);
    }, 45);
    return () => clearInterval(interval);
  }, [phase]);

  const initialOffset =
    side === "left"
      ? "opacity-0 -translate-x-44 -translate-y-32 rotate-12 scale-90"
      : "opacity-0 translate-x-44 -translate-y-32 -rotate-12 scale-90";

  const landedTransform =
    side === "left"
      ? "opacity-100 translate-x-0 translate-y-0 rotate-0 scale-100"
      : "opacity-100 translate-x-0 translate-y-0 rotate-0 scale-100 -scale-x-100";

  return (
    <div
      style={{ transitionDuration: `${flightDurationMs}ms` }}
      className={`pointer-events-none absolute z-30 transition-all ease-[cubic-bezier(0.22,1,0.36,1)] ${perchClassName} ${
        phase === "waiting" ? initialOffset : landedTransform
      }`}
    >
      {phase === "perched" ? (
        <img
          src="/images/dove-perched.png"
          alt="Merpati Putih Hinggap"
          className="w-full h-full object-contain drop-shadow-[0_10px_16px_rgba(0,0,0,0.28)]"
        />
      ) : (
        <img
          src={FLAP_FRAMES[frameIndex]}
          alt="Merpati Putih Terbang"
          className={`w-full h-full object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.25)] ${
            side === "right" ? "-scale-x-100" : ""
          }`}
        />
      )}
    </div>
  );
}
