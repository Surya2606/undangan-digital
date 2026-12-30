"use client";

import React, { useEffect, useState } from "react";
import SectionStage from "@/components/SectionStage";
import TiltCard3D from "@/components/TiltCard3D";
import GoldenDustAnimation from "@/components/GoldenDustAnimation";

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const EVENT_TARGET_MS = new Date("2027-01-09T09:00:00+07:00").getTime();

const ZERO_TIME: TimeRemaining = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
};

function computeTimeRemaining(): TimeRemaining {
  const diff = EVENT_TARGET_MS - Date.now();
  if (diff <= 0) {
    return ZERO_TIME;
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function formatTwoDigits(value: number): string {
  return String(value).padStart(2, "0");
}

export default function CountdownSection() {
  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>(ZERO_TIME);

  useEffect(() => {
    setMounted(true);
    setTimeLeft(computeTimeRemaining());

    const interval = setInterval(() => {
      setTimeLeft(computeTimeRemaining());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const units = [
    { label: "Hari", value: mounted ? formatTwoDigits(timeLeft.days) : "--" },
    { label: "Jam", value: mounted ? formatTwoDigits(timeLeft.hours) : "--" },
    { label: "Menit", value: mounted ? formatTwoDigits(timeLeft.minutes) : "--" },
    { label: "Detik", value: mounted ? formatTwoDigits(timeLeft.seconds) : "--" },
  ];

  return (
    <SectionStage id="countdown" relayDelayMs={200} className="min-h-screen flex items-center justify-center px-4 py-24 bg-[#210205] overflow-hidden">
      {(ready) => (
        <>
          {/* Latar Belakang Gradasi Marun Gelap Kerajaan (Tanpa Kelopak Bunga) */}
          <div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(circle at 50% 45%, #560811 0%, #2A0307 60%, #130103 100%)",
            }}
          />

          {/* Animasi Partikel Debu Emas & Ornamen Jawa Melayang */}
          <GoldenDustAnimation />

          {/* Ornamen Tradisional Jawa Sisi Kiri & Kanan */}
          <div className={`absolute left-0 bottom-0 top-0 w-24 sm:w-36 hidden md:flex flex-col justify-between py-12 pointer-events-none opacity-20 transition-opacity duration-1000 ${ready ? "opacity-25" : "opacity-0"}`}>
            <img src="/images/javanese-curtain-left.webp" alt="" className="h-full object-cover mix-blend-color-dodge" />
          </div>
          <div className={`absolute right-0 bottom-0 top-0 w-24 sm:w-36 hidden md:flex flex-col justify-between py-12 pointer-events-none opacity-20 transition-opacity duration-1000 ${ready ? "opacity-25" : "opacity-0"}`}>
            <img src="/images/javanese-curtain-right.webp" alt="" className="h-full object-cover mix-blend-color-dodge" />
          </div>

          <div className={`relative z-10 max-w-4xl w-full text-center transition-all duration-1000 delay-300 ${ready ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <p className="text-xs uppercase tracking-[0.3em] text-[#E8C988]">Menghitung Hari Bahagia</p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#FAF6EE] mt-2">Countdown Pernikahan</h2>
            <p className="font-serif italic text-sm sm:text-base text-[#F3D899]/90 mt-2">Sabtu, 09 Januari 2027 • Surya &amp; Intan</p>

            <img src="/images/floral-divider-3d.webp" alt="" aria-hidden="true" className="mx-auto w-72 sm:w-96 object-contain my-5" />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mt-4">
              {units.map((unit) => (
                <TiltCard3D key={unit.label} className="relative rounded-3xl bg-[#FAF6EE] p-6 sm:p-7 shadow-2xl border border-[#D6B779]/70">
                  <div className="font-serif text-4xl sm:text-5xl font-bold text-[#7A111E]">{unit.value}</div>
                  <div className="mt-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#4A4338]">{unit.label}</div>
                </TiltCard3D>
              ))}
            </div>
          </div>
        </>
      )}
    </SectionStage>
  );
}
