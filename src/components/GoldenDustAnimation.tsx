"use client";

import React, { useEffect, useState } from "react";

interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
}

export default function GoldenDustAnimation() {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    const items: Sparkle[] = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3.5 + 1.5,
      delay: Math.random() * 5,
      duration: Math.random() * 6 + 6,
      opacity: Math.random() * 0.45 + 0.25,
    }));
    setSparkles(items);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
      {/* Ornamen Sudut Ukiran Emas */}
      <img src="/images/card-crown-top.webp" alt="" className="absolute -top-6 -left-16 w-48 opacity-25 rotate-45 mix-blend-color-dodge" />
      <img src="/images/card-crown-top.webp" alt="" className="absolute -top-6 -right-16 w-48 opacity-25 -rotate-45 mix-blend-color-dodge" />

      {/* Partikel Debu Emas Melayang */}
      {sparkles.map((s) => (
        <div
          key={s.id}
          className="absolute rounded-full bg-gradient-to-r from-[#F3D899] to-[#E5C98B] blur-[0.5px]"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            opacity: s.opacity,
            animation: `floatUp ${s.duration}s ease-in-out ${s.delay}s infinite`,
            boxShadow: "0 0 8px rgba(243, 216, 153, 0.6)",
          }}
        />
      ))}

      <style jsx global>{`
        @keyframes floatUp {
          0% {
            transform: translateY(20px) translateX(0) scale(0.8);
            opacity: 0;
          }
          20% {
            opacity: var(--op, 0.6);
          }
          80% {
            opacity: var(--op, 0.6);
          }
          100% {
            transform: translateY(-80px) translateX(15px) scale(1.2);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
