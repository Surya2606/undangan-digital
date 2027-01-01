"use client";

import React from "react";
import SectionStage from "@/components/SectionStage";
import TiltCard3D from "@/components/TiltCard3D";

export default function Whist() {
  return (
    <SectionStage id="pray" relayDelayMs={200} className="min-h-screen flex items-center justify-center px-4 py-24 bg-[#260307] overflow-hidden">
      {(ready) => (
        <>
          <div
            className={`absolute inset-0 bg-cover bg-center transition-all duration-[1300ms] ${ready ? "opacity-25 scale-100" : "opacity-0 scale-105"}`}
            style={{ backgroundImage: "url('/images/hero-bg-mist.webp')" }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(circle at 50% 45%, rgba(107, 14, 25, 0.85) 0%, rgba(56, 6, 12, 0.94) 65%, rgba(24, 2, 5, 0.98) 100%)",
            }}
          />

          <TiltCard3D className="relative z-10 w-full max-w-2xl">
            <div
              className={`relative rounded-3xl bg-[#F6F2EA] px-7 py-12 sm:px-12 sm:py-14 shadow-2xl border border-[#D6B779]/80 overflow-hidden transition-all duration-1000 ease-out ${
                ready ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
              }`}
            >
              <span aria-hidden="true" className="pointer-events-none absolute top-6 right-8 h-[2px] w-24 sm:w-32 bg-gradient-to-r from-[#C8A45D] to-transparent" />
              <span aria-hidden="true" className="pointer-events-none absolute left-6 top-20 h-28 sm:h-36 w-[2px] bg-gradient-to-b from-[#C8A45D] to-transparent" />

              <img
                src="/images/botanical-sprig.webp"
                alt=""
                aria-hidden="true"
                className={`pointer-events-none absolute -top-3 -left-3 w-28 sm:w-36 object-contain opacity-85 transition-all duration-1000 delay-200 ${
                  ready ? "translate-x-0 translate-y-0 rotate-0" : "-translate-x-6 -translate-y-6 -rotate-12"
                }`}
              />
              <img
                src="/images/flower-cluster-pink.webp"
                alt=""
                aria-hidden="true"
                className={`pointer-events-none absolute -bottom-6 -left-6 w-36 sm:w-44 object-contain opacity-90 transition-all duration-1000 delay-300 ${
                  ready ? "translate-x-0 translate-y-0" : "-translate-x-6 translate-y-6"
                }`}
              />
              <img
                src="/images/corner-rose-mini.webp"
                alt=""
                aria-hidden="true"
                className={`pointer-events-none absolute -bottom-3 -right-3 w-24 sm:w-28 object-contain -scale-x-100 opacity-85 transition-all duration-1000 delay-500 ${
                  ready ? "translate-x-0 translate-y-0" : "translate-x-6 translate-y-6"
                }`}
              />

              <div className="relative z-10 text-center">
                <img
                  src="/images/floral-divider-3d.webp"
                  alt=""
                  aria-hidden="true"
                  className={`mx-auto w-40 sm:w-52 object-contain mb-3 transition-all duration-1000 delay-300 ${
                    ready ? "opacity-100 scale-100" : "opacity-0 scale-75"
                  }`}
                />

                <p className="font-script text-3xl sm:text-4xl text-[#7A111E] mb-3">QS. Ar-Rum Ayat 21</p>

                <h2
                  dir="rtl"
                  lang="ar"
                  className={`font-serif text-2xl sm:text-3xl text-[#7A111E] leading-[2.1] transition-all duration-1000 delay-500 ${
                    ready ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                >
                  وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ
                </h2>

                <div className="mx-auto my-4 h-px w-20 bg-[#C8A45D]/70" />

                <p
                  className={`font-serif text-sm sm:text-base text-[#3E362E] leading-relaxed sm:leading-loose max-w-xl mx-auto transition-all duration-1000 delay-700 ${
                    ready ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                >
                  Di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri agar kamu merasa tenteram kepadanya, lalu Dia menjadikan di antaramu rasa cinta dan kasih sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berpikir.
                </p>
              </div>
            </div>
          </TiltCard3D>
        </>
      )}
    </SectionStage>
  );
}