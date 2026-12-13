"use client";

import React from "react";

const FIREFLIES = [
  { top: "14%", left: "12%", size: 5, delay: "0s", dur: "5.2s" },
  { top: "24%", left: "82%", size: 6, delay: "1.1s", dur: "6.4s" },
  { top: "48%", left: "18%", size: 4, delay: "2.3s", dur: "4.8s" },
  { top: "66%", left: "78%", size: 7, delay: "0.7s", dur: "5.9s" },
  { top: "80%", left: "26%", size: 5, delay: "1.8s", dur: "6.1s" },
  { top: "36%", left: "64%", size: 4, delay: "3.0s", dur: "5.5s" },
  { top: "72%", left: "54%", size: 6, delay: "2.6s", dur: "6.8s" },
  { top: "18%", left: "46%", size: 4, delay: "1.5s", dur: "5.0s" },
];

export default function EnchantedParticles() {
  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
      {FIREFLIES.map((f, idx) => (
        <span
          key={idx}
          style={{
            top: f.top,
            left: f.left,
            width: `${f.size}px`,
            height: `${f.size}px`,
            animation: `fireflyFloat ${f.dur} ease-in-out ${f.delay} infinite`,
          }}
          className="absolute rounded-full bg-[#FFE8A3] shadow-[0_0_12px_4px_rgba(232,196,116,0.65)]"
        />
      ))}
    </div>
  );
}
