"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BookOpen, CalendarHeart, ChevronDown, Clock, Gift, Heart, Home, MapPin, MessageCircleHeart, Send, Sparkles, Users } from "lucide-react";
import GateCover3D from "@/components/GateCover3D";
import SectionStage from "@/components/SectionStage";
import DoveFlight from "@/components/DoveFlight";
import EnchantedParticles from "@/components/EnchantedParticles";
import TiltCard3D from "@/components/TiltCard3D";
import AmbientMusic from "@/components/AmbientMusic";
import CountdownSection from "@/components/CountdownSection";
import GiftSection from "@/components/GiftSection";
import Whist from "@/components/Whist";
import { supabase } from "@/lib/supabase";

const MAROON_BG_STYLE: React.CSSProperties = {
  background: "radial-gradient(circle at 50% 38%, #6B0E19 0%, #3F060D 58%, #1D0205 100%)",
};

interface WishItem {
  id?: string;
  name: string;
  status: string;
  message: string;
  created_at?: string;
}

function WeddingContent() {
  const searchParams = useSearchParams();
  const guestName = searchParams.get("to") || "Tamu Undangan Kehormatan";

  const [gateOpened, setGateOpened] = useState(false);
  const [heroDoveLanded, setHeroDoveLanded] = useState(false);
  const [rsvpName, setRsvpName] = useState(guestName === "Tamu Undangan Kehormatan" ? "" : guestName);
  const [rsvpStatus, setRsvpStatus] = useState("Hadir");
  const [rsvpMessage, setRsvpMessage] = useState("");
  const [wishes, setWishes] = useState<WishItem[]>([]);
  const [loadingWishes, setLoadingWishes] = useState(true);
  const [submittingWish, setSubmittingWish] = useState(false);
  const [wishError, setWishError] = useState<string | null>(null);

  // Sinkronkan nama tamu dari query ?to= jika belum diisi manual
  useEffect(() => {
    if (guestName && guestName !== "Tamu Undangan Kehormatan") {
      setRsvpName((prev) => prev || guestName);
    }
  }, [guestName]);

  // Ambil daftar ucapan & RSVP dari database Supabase
  useEffect(() => {
    let active = true;

    async function loadWishes() {
      setLoadingWishes(true);
      setWishError(null);

      const { data, error } = await supabase.from("rsvp_wishes").select("id, name, status, message, created_at").order("created_at", { ascending: false });

      if (!active) return;

      if (error) {
        setWishError("Gagal memuat daftar ucapan dari server.");
      } else if (data) {
        setWishes(data);
      }
      setLoadingWishes(false);
    }

    loadWishes();
    return () => {
      active = false;
    };
  }, []);

  // Paksa posisi awal selalu mulai dari paling atas (halaman pertama) saat dibuka / di-refresh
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

  // Kunci scroll halaman selama gerbang depan belum dibuka
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.body.style.overflow = gateOpened ? "" : "hidden";
    }
    return () => {
      if (typeof document !== "undefined") {
        document.body.style.overflow = "";
      }
    };
  }, [gateOpened]);

  const handleSendWish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpName.trim() || !rsvpMessage.trim() || submittingWish) return;

    setSubmittingWish(true);
    setWishError(null);

    const payload = {
      name: rsvpName.trim(),
      status: rsvpStatus,
      message: rsvpMessage.trim(),
    };

    const { data, error } = await supabase.from("rsvp_wishes").insert([payload]).select("id, name, status, message, created_at").single();

    setSubmittingWish(false);

    if (error) {
      setWishError("Ucapan gagal disimpan. Coba beberapa saat lagi.");
      return;
    }

    if (data) {
      setWishes((prev) => [data, ...prev]);
      setRsvpMessage("");
    }
  };

  return (
    <main className="relative min-h-screen text-[#2B2620]" style={MAROON_BG_STYLE}>
      {/* Gerbang Pembuka 3D */}
      <GateCover3D
        guestName={guestName}
        onOpenComplete={() => {
          if (typeof window !== "undefined") {
            window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
          }
          setGateOpened(true);
        }}
      />

      {/* Partikel Kunang-Kunang Melayang */}
      {gateOpened && <EnchantedParticles />}

      {/* Musik Arpeggio Lembut */}
      <AmbientMusic autoStart={gateOpened} />

      {/* =====================================================================
          SECTION 1: PELAMINAN ADAT JAWA-SUNDA MERAH EMAS (BERSIH TANPA BURUNG)
         ===================================================================== */}
      <SectionStage id="javanese-stage" gateUnlocked={gateOpened} relayDelayMs={120} className="relative min-h-[100dvh] w-full flex flex-col items-center justify-between px-0 pt-0 pb-16 bg-[#2A0509] overflow-hidden">
        {(ready) => (
          <>
            {/* Layer 1: Background Beludru Merah Gelap + Sorot Cahaya Panggung */}
            <div
              className={`absolute inset-0 z-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
              style={{
                background: "radial-gradient(circle at 50% 48%, #8F131E 0%, #52080F 58%, #220306 100%)",
              }}
            />

            {/* Gradasi Lantai Bawah Panggung */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#131715] via-[#260408]/85 to-transparent z-20" />

            {/* Container Pelaminan Utama */}
            <div className="relative z-10 w-full max-w-[1040px] h-[87dvh] md:h-[89vh] flex flex-col items-center justify-end">
              {/* 1. Hordeng Samping Kiri */}
              <img
                src="/images/javanese-curtain-left.webp"
                alt="Tirai Kiri"
                className={`pointer-events-none absolute top-0 left-0 h-full w-[22vw] sm:w-[23%] max-w-[250px] object-cover object-right-top z-20 transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] delay-200 ${
                  ready ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
                }`}
              />

              {/* 2. Hordeng Samping Kanan */}
              <img
                src="/images/javanese-curtain-right.webp"
                alt="Tirai Kanan"
                className={`pointer-events-none absolute top-0 right-0 h-full w-[22vw] sm:w-[23%] max-w-[250px] object-cover object-left-top z-20 transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] delay-200 ${
                  ready ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
                }`}
              />

              {/* 3. Hordeng Atas / Rumbai Emas */}
              <div
                className={`pointer-events-none absolute top-0 inset-x-0 z-10 transition-all duration-[1100ms] ease-out delay-300 ${ready ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-16"}`}
                style={{
                  WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 72%, rgba(0,0,0,0) 100%)",
                  maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 72%, rgba(0,0,0,0) 100%)",
                }}
              >
                <img src="/images/javanese-curtain-top.webp" alt="Rumbai Hordeng Atas" className="w-full h-[16vh] sm:h-[20vh] md:h-[23vh] object-cover object-top animate-curtain-breeze" />
              </div>

              {/* 4. Tulisan "THE WEDDING OF" + "Surya & Intan" */}
              <div
                className={`pointer-events-none absolute top-[5.5dvh] sm:top-[3vh] md:top-[1.5vh] inset-x-0 z-40 flex flex-col items-center text-center leading-none transition-all duration-1000 ease-out delay-[850ms] ${
                  ready ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-6 scale-90"
                }`}
              >
                <span className="m-0 p-0 text-[9px] sm:text-xs uppercase tracking-[0.35em] text-[#F3D899] drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)]">The Wedding of</span>
                <img src="/images/javanese-title-crest.webp" alt="Surya & Intan" className="mt-1 w-[235px] sm:w-[290px] md:w-[330px] max-h-[15vh] object-contain drop-shadow-[0_6px_18px_rgba(0,0,0,0.9)]" />
              </div>

              {/* 5. Baris Bawah Pelaminan: Meja Bunga (Kiri) - Pengantin (Tengah) - Payung Susun (Kanan) */}
              <div className="relative z-30 w-full h-[60dvh] md:h-[63vh] flex items-end justify-center">
                {/* Meja Vas Bunga & Melati (Kiri) */}
                <img
                  src="/images/javanese-flower-table.webp"
                  alt="Meja Vas Bunga & Melati"
                  className={`pointer-events-none absolute bottom-0 left-[1%] sm:left-[12%] md:left-[16%] h-[26dvh] sm:h-[31vh] md:h-[35vh] w-auto object-contain z-20 drop-shadow-[0_16px_28px_rgba(0,0,0,0.65)] transition-all duration-1000 ease-out delay-[650ms] ${
                    ready ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-16"
                  }`}
                />

                {/* Pengantin Surya & Intan (Tengah) */}
                <div
                  className={`relative z-30 h-full flex items-end justify-center transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] delay-[1150ms] ${
                    ready ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-14 scale-90"
                  }`}
                >
                  <img src="/images/javanese-couple-cartoon.webp" alt="Pengantin Surya & Intan" className="h-full w-auto max-w-none object-contain animate-couple-float drop-shadow-[0_22px_36px_rgba(0,0,0,0.8)]" />
                </div>

                {/* Payung Susun Merah 3 Tingkat (Kanan) */}
                <img
                  src="/images/javanese-umbrella-tier.webp"
                  alt="Payung Susun Adat"
                  className={`pointer-events-none absolute bottom-0 right-[1%] sm:right-[12%] md:right-[16%] h-[29dvh] sm:h-[35vh] md:h-[40vh] w-auto object-contain z-20 animate-umbrella-sway drop-shadow-[0_16px_28px_rgba(0,0,0,0.65)] transition-all duration-1000 ease-out delay-[750ms] ${
                    ready ? "opacity-100 translate-x-0" : "opacity-0 translate-x-16"
                  }`}
                />
              </div>
            </div>

            {/* Petunjuk Scroll ke Halaman Berikutnya */}
            <a
              href="#hero"
              className={`relative z-30 mt-1 inline-flex flex-col items-center gap-1 text-[#F3D899] transition-all duration-1000 delay-[1650ms] hover:scale-105 ${ready ? "opacity-95 translate-y-0" : "opacity-0 translate-y-4"}`}
            >
              <span className="text-[10px] uppercase tracking-[0.28em]">Gulir ke Bawah</span>
              <ChevronDown className="w-5 h-5 animate-bounce" />
            </a>
          </>
        )}
      </SectionStage>

      {/* =====================================================================
          SECTION 2: HERO / SAVE OUR DATE (BURUNG TERBANG SAAT DI-SCROLL KE SINI)
         ===================================================================== */}
      <SectionStage id="hero" gateUnlocked={gateOpened} relayDelayMs={200} className="min-h-screen flex items-center justify-center px-4 py-16 bg-[#240307]">
        {(ready) => (
          <>
            <div className={`absolute inset-0 bg-cover bg-center transition-all duration-[1400ms] ease-out ${ready ? "opacity-35 scale-100" : "opacity-0 scale-110"}`} style={{ backgroundImage: "url('/images/hero-bg-mist.webp')" }} />
            <div
              className="absolute inset-0"
              style={{
                background: "radial-gradient(circle at 50% 45%, rgba(110, 14, 25, 0.78) 0%, rgba(56, 6, 12, 0.9) 60%, rgba(24, 2, 5, 0.96) 100%)",
              }}
            />

            <img
              src="/images/rose-petals-float.webp"
              alt=""
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 w-full h-full object-cover animate-petals-drift transition-opacity duration-1000 delay-300 ${ready ? "opacity-85" : "opacity-0"}`}
            />

            <TiltCard3D className="relative z-10 w-full max-w-[430px] aspect-[3/4] flex items-center justify-center">
              <img src="/images/hero-frame-oval.webp" alt="Bingkai Medali Oval" className={`absolute inset-0 w-full h-full object-contain ${ready ? "animate-frame-sketch-real" : "opacity-0"}`} />

              <img
                src="/images/flower-cluster-white.webp"
                alt="Rangkaian Mawar Putih"
                className={`pointer-events-none absolute -top-6 -left-6 w-48 sm:w-56 object-contain z-20 transition-all duration-1000 ease-out delay-[600ms] ${ready ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-50 -rotate-12"}`}
              />

              <img
                src="/images/flower-cluster-pink.webp"
                alt="Rangkaian Peony Pink"
                className={`pointer-events-none absolute -top-5 -right-6 w-48 sm:w-56 object-contain z-20 -scale-x-100 transition-all duration-1000 ease-out delay-[750ms] ${
                  ready ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-50 rotate-12"
                }`}
              />

              <img
                src="/images/flower-cluster-white.webp"
                alt="Rangkaian Bunga Bawah"
                className={`pointer-events-none absolute -bottom-6 -left-5 w-44 sm:w-52 object-contain z-20 -scale-y-100 transition-all duration-1000 ease-out delay-[850ms] ${ready ? "opacity-100 scale-100" : "opacity-0 scale-50"}`}
              />

              <img
                src="/images/flower-cluster-pink.webp"
                alt="Rangkaian Bunga Kanan Bawah"
                className={`pointer-events-none absolute -bottom-6 -right-5 w-44 sm:w-52 object-contain z-20 -scale-x-100 -scale-y-100 transition-all duration-1000 ease-out delay-[950ms] ${
                  ready ? "opacity-100 scale-100" : "opacity-0 scale-50"
                }`}
              />

              {/* Burung baru terbang dan hinggap setelah gerbang terbuka DAN user scroll ke Section Hero */}
              <DoveFlight active={gateOpened && ready} startDelayMs={750} flightDurationMs={1400} side="left" perchClassName="bottom-3 left-5 w-24 h-24 sm:w-28 sm:h-28" onLanded={() => setHeroDoveLanded(true)} />

              <img
                src="/images/butterfly-gold.webp"
                alt="Kupu-kupu Emas"
                className={`pointer-events-none absolute top-1/3 right-2 w-14 h-14 object-contain z-30 animate-butterfly-idle transition-all duration-1000 delay-[1600ms] ${ready ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
              />

              <div className={`relative z-20 text-center px-12 transition-all duration-1000 ease-out delay-700 ${ready ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#FFF6E0]">Save Our Date</p>
                <h2 className="font-script text-5xl sm:text-6xl text-[#B08840] my-2 leading-tight drop-shadow-[0_2px_8px_rgba(176,136,64,0.2)]">Surya &amp; Intan</h2>
                <p className="font-serif italic text-xs sm:text-sm text-[#FFF6E0] max-w-[230px] mx-auto leading-relaxed">&ldquo;Two souls with but a single thought, two hearts that beat as one.&rdquo;</p>
                <div className="mt-4 inline-block rounded-full border border-[#B8924A]/60 bg-[#FAF6EE]/95 px-5 py-1.5 shadow-sm">
                  <span className="text-xs font-semibold tracking-[0.25em] text-[#2B2620]">09 . 01 . 2027</span>
                </div>
              </div>
            </TiltCard3D>
          </>
        )}
      </SectionStage>

      <Whist />

      {/* =====================================================================
          SECTION 4B: HITUNG MUNDUR (COUNTDOWN - NUANSA MAROON)
         ===================================================================== */}
      <CountdownSection />

      {/* =====================================================================
          SECTION 3: MEMPELAI (NUANSA MAROON)
         ===================================================================== */}
      <SectionStage id="couple" relayDelayMs={200} className="min-h-screen flex items-center justify-center px-4 py-24 bg-[#2A0409]">
        {(ready) => (
          <>
            <div className={`absolute inset-0 bg-cover bg-center transition-all duration-[1300ms] ${ready ? "opacity-25 scale-100" : "opacity-0 scale-105"}`} style={{ backgroundImage: "url('/images/garden-path-twilight.webp')" }} />
            <div
              className="absolute inset-0"
              style={{
                background: "radial-gradient(circle at 50% 35%, rgba(105, 13, 24, 0.84) 0%, rgba(52, 5, 11, 0.92) 65%, rgba(22, 2, 5, 0.97) 100%)",
              }}
            />

            <div className="relative z-10 max-w-4xl w-full text-center">
              <div className={`mx-auto w-32 h-32 sm:w-36 sm:h-36 transition-all duration-1000 ease-out delay-300 ${ready ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-12 scale-75"}`}>
                <img src="/images/rings-crest-3d.webp" alt="Emblem Cincin Kawin" className="w-full h-full object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)]" />
              </div>

              <img
                src="/images/floral-divider-3d.webp"
                alt=""
                aria-hidden="true"
                className={`mx-auto w-72 sm:w-96 object-contain -mt-2 mb-6 transition-all duration-1000 delay-500 ${ready ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}
              />

              <div className={`transition-all duration-1000 delay-[950ms] ${ready ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
                <p className="text-xs uppercase tracking-[0.28em] text-[#E8C988]">Assalamu&apos;alaikum Warahmatullahi Wabarakatuh</p>
                <p className="font-serif text-base sm:text-lg text-[#FAF6EE]/95 max-w-xl mx-auto mt-2 mb-12">Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami:</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8">
                  {/* KARTU MEMPELAI PRIA */}
                  <TiltCard3D className="relative rounded-3xl bg-[#FAF6EE] p-8 pt-14 shadow-2xl border border-[#D6B779]/70">
                    <img src="/images/card-crown-top.webp" alt="" className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 w-52 object-contain" />
                    <img src="/images/corner-rose-mini.webp" alt="" className="pointer-events-none absolute -bottom-4 -left-4 w-20 object-contain" />

                    {/* Bingkai Foto Mempelai Pria */}
                    <div className="relative mx-auto mb-5 w-40 h-48 sm:w-44 sm:h-52">
                      <div className="absolute -inset-2 rounded-t-full rounded-b-2xl border-2 border-[#C8A45D]/85 shadow-[0_10px_24px_rgba(122,17,30,0.16)]" />
                      <div className="absolute -inset-1 rounded-t-full rounded-b-xl border border-[#7A111E]/25" />
                      <div className="relative w-full h-full rounded-t-full rounded-b-xl overflow-hidden bg-gradient-to-b from-[#7A111E] to-[#3B060C]">
                        <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-script text-5xl text-[#F3D899]/85 select-none">S</span>
                        <img
                          src="/images/Surya.webp"
                          alt="Foto Surya Hermawan"
                          className="relative z-10 block w-full h-full object-cover object-[center_80%] scale-125 transition-transform duration-700 hover:scale-[1.3]"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      </div>
                    </div>

                    <p className="text-[11px] uppercase tracking-[0.24em] text-[#7A111E] font-semibold">The Groom</p>
                    <h3 className="font-script text-4xl sm:text-5xl text-[#B08840] my-2">Surya Hermawan</h3>
                    <p className="font-serif text-sm text-[#4A4338]">Putra Ketiga dari Bapak Nono Suyatno Turmono &amp; (Almh) Ibu Suwarti</p>
                  </TiltCard3D>

                  {/* KARTU MEMPELAI WANITA */}
                  <TiltCard3D className="relative rounded-3xl bg-[#FAF6EE] p-8 pt-14 shadow-2xl border border-[#D6B779]/70">
                    <img src="/images/card-crown-top.webp" alt="" className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 w-52 object-contain" />
                    <img src="/images/corner-rose-mini.webp" alt="" className="pointer-events-none absolute -bottom-4 -right-4 w-20 object-contain -scale-x-100" />

                    {/* Bingkai Foto Mempelai Wanita */}
                    <div className="relative mx-auto mb-5 w-40 h-48 sm:w-44 sm:h-52">
                      <div className="absolute -inset-2 rounded-t-full rounded-b-2xl border-2 border-[#C8A45D]/85 shadow-[0_10px_24px_rgba(122,17,30,0.16)]" />
                      <div className="absolute -inset-1 rounded-t-full rounded-b-xl border border-[#7A111E]/25" />
                      <div className="relative w-full h-full rounded-t-full rounded-b-xl overflow-hidden bg-gradient-to-b from-[#7A111E] to-[#3B060C]">
                        <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-script text-5xl text-[#F3D899]/85 select-none">I</span>
                        <img
                          src="/images/Intan.webp"
                          alt="Foto Intan"
                          className="relative z-10 block w-full h-full object-cover object-[center_80%] scale-125 transition-transform duration-700 hover:scale-[1.3]"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      </div>
                    </div>

                    <p className="text-[11px] uppercase tracking-[0.24em] text-[#7A111E] font-semibold">The Bride</p>
                    <h3 className="font-script text-4xl sm:text-5xl text-[#B08840] my-2">Intan Qurnia Putri</h3>
                    <p className="font-serif text-sm text-[#4A4338]">Putri Kedua dari Bapak Iswahyudi P.E.S&amp; Ibu Henny Achrestina</p>
                  </TiltCard3D>
                </div>
              </div>
            </div>
          </>
        )}
      </SectionStage>

      {/* =====================================================================
          SECTION 4: RANGKAIAN ACARA (NUANSA MAROON)
         ===================================================================== */}
      <SectionStage id="event" relayDelayMs={220} className="min-h-screen flex items-center justify-center px-4 py-24 bg-[#260307]">
        {(ready) => (
          <>
            <div
              className={`absolute inset-0 bg-cover bg-center transition-all duration-[1400ms] ${ready ? "opacity-25 scale-100" : "opacity-0 scale-108"}`}
              style={{
                backgroundImage: "url('/images/glasshouse-pavilion-3d.webp')",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(to bottom, rgba(46, 4, 10, 0.88), rgba(92, 12, 22, 0.78), rgba(24, 2, 5, 0.95))",
              }}
            />

            <img
              src="/images/lantern-hanging.webp"
              alt="Lentera Taman Kiri"
              className={`pointer-events-none absolute top-0 left-3 sm:left-12 w-24 sm:w-32 object-contain animate-lantern-sway transition-all duration-1000 delay-300 ${ready ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-28"}`}
            />
            <img
              src="/images/lantern-hanging.webp"
              alt="Lentera Taman Kanan"
              className={`pointer-events-none absolute top-0 right-3 sm:right-12 w-24 sm:w-32 object-contain animate-lantern-sway-delayed transition-all duration-1000 delay-500 ${
                ready ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-28"
              }`}
            />

            <div className={`relative z-10 max-w-4xl w-full text-center transition-all duration-1000 delay-[1100ms] ${ready ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <p className="text-xs uppercase tracking-[0.3em] text-[#E8C988]">Rangkaian Acara</p>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#FAF6EE] mt-2">Sabtu, 09 Januari 2027</h2>
              <img src="/images/floral-divider-3d.webp" alt="" className="mx-auto w-72 sm:w-96 object-contain my-4" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <TiltCard3D className="relative rounded-3xl bg-[#FAF6EE] p-8 shadow-2xl border border-[#D6B779]/70">
                  <img src="/images/botanical-sprig.webp" alt="" className="pointer-events-none absolute top-3 right-3 w-16 opacity-80" />
                  <h3 className="font-serif text-2xl font-bold text-[#2B2620]">Akad Nikah</h3>
                  <p className="text-sm font-semibold text-[#7A111E] mt-2">09.00 – 10.00 WIB</p>
                  <p className="text-sm text-[#4A4338] mt-3 leading-relaxed">
                    Kediaman Mempelai Wanita
                    <br />
                    Jl. Persahabatan No.29B Cikumpa RT.01 RW.10 Kel. Sukmajaya Kec. Sukmajaya Kota Depok
                  </p>
                </TiltCard3D>

                <TiltCard3D className="relative rounded-3xl bg-[#FAF6EE] p-8 shadow-2xl border border-[#D6B779]/70">
                  <img src="/images/botanical-sprig.webp" alt="" className="pointer-events-none absolute top-3 left-3 w-16 opacity-80 -scale-x-100" />
                  <h3 className="font-serif text-2xl font-bold text-[#2B2620]">Resepsi Pernikahan</h3>
                  <p className="text-sm font-semibold text-[#7A111E] mt-2">11.00 – Selesai</p>
                  <p className="text-sm text-[#4A4338] mt-3 leading-relaxed">
                    Kediaman Mempelai Wanita
                    <br />
                    Jl. Persahabatan No.29B Cikumpa RT.01 RW.10 Kel. Sukmajaya Kec. Sukmajaya Kota Depok
                  </p>
                </TiltCard3D>
              </div>

              <a
                href="https://maps.app.goo.gl/EnqN59UgvUutGwDf9?g_st=iw"
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C8A45D] to-[#E5C98B] px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#240307] shadow-lg transition-transform hover:scale-105"
              >
                <MapPin className="w-4 h-4" />
                Buka Lokasi di Google Maps
              </a>
            </div>
          </>
        )}
      </SectionStage>

      {/* =====================================================================
          SECTION 4C: AMPLOP & TRANSFER
         ===================================================================== */}
      <GiftSection />

      {/* =====================================================================
          SECTION 5: UCAPAN RSVP (NUANSA MAROON)
         ===================================================================== */}
      <SectionStage id="rsvp" relayDelayMs={200} className="min-h-screen flex items-center justify-center px-4 pt-24 pb-32 bg-[#240307]">
        {(ready) => (
          <>
            <div className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ${ready ? "opacity-25 scale-100" : "opacity-0 scale-105"}`} style={{ backgroundImage: "url('/images/hero-bg-mist.webp')" }} />
            <div
              className="absolute inset-0"
              style={{
                background: "radial-gradient(circle at 50% 40%, rgba(102, 13, 24, 0.86) 0%, rgba(48, 4, 10, 0.94) 65%, rgba(20, 2, 4, 0.98) 100%)",
              }}
            />

            <div className="relative z-10 max-w-3xl w-full">
              <div className={`text-center transition-all duration-1000 delay-200 ${ready ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}>
                <img src="/images/wax-seal-3d.webp" alt="Segel Emas" className="mx-auto w-20 h-20 object-contain mb-3" />
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF6EE]">Konfirmasi Kehadiran &amp; Ucapan</h2>
                <img src="/images/floral-divider-3d.webp" alt="" className="mx-auto w-72 object-contain my-3" />
              </div>

              <div className={`mt-6 rounded-3xl bg-[#FAF6EE] p-6 sm:p-8 shadow-2xl border border-[#D6B779]/70 transition-all duration-1000 delay-[750ms] ${ready ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
                <form onSubmit={handleSendWish} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <input
                      type="text"
                      placeholder="Nama Anda"
                      value={rsvpName}
                      onChange={(e) => setRsvpName(e.target.value)}
                      className="sm:col-span-2 rounded-xl border border-[#D6B779]/60 bg-white px-4 py-2.5 text-sm focus:border-[#B08840] focus:outline-none"
                    />
                    <select value={rsvpStatus} onChange={(e) => setRsvpStatus(e.target.value)} className="rounded-xl border border-[#D6B779]/60 bg-white px-4 py-2.5 text-sm focus:border-[#B08840] focus:outline-none">
                      <option value="Hadir">Akan Hadir</option>
                      <option value="Tidak Hadir">Berhalangan</option>
                    </select>
                  </div>
                  <textarea
                    rows={3}
                    placeholder="Tuliskan doa & ucapan terbaik untuk kedua mempelai..."
                    value={rsvpMessage}
                    onChange={(e) => setRsvpMessage(e.target.value)}
                    className="w-full rounded-xl border border-[#D6B779]/60 bg-white px-4 py-2.5 text-sm focus:border-[#B08840] focus:outline-none"
                  />
                  {wishError && <p className="text-xs font-medium text-[#7A111E]">{wishError}</p>}
                  <button
                    type="submit"
                    disabled={submittingWish}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C8A45D] to-[#E5C98B] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#240307] shadow-md hover:opacity-95 disabled:opacity-60"
                  >
                    <Send className="w-3.5 h-3.5" />
                    {submittingWish ? "Mengirim..." : "Kirim Ucapan"}
                  </button>
                </form>

                <div className="mt-6 pt-6 border-t border-[#D6B779]/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
                  <div className="flex items-center gap-3">
                    <Gift className="w-6 h-6 text-[#7A111E] shrink-0" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#7A111E]">Wedding Gift / Amplop Digital</p>
                      <p className="text-sm font-medium text-[#2B2620]">BCA 7275142662 a.n. Surya Hermawan</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs text-[#7A111E] font-medium">
                    <Heart className="w-3.5 h-3.5 fill-current" /> Terima kasih atas doa restunya
                  </span>
                </div>

                <div className="mt-6 space-y-3 max-h-60 overflow-y-auto pr-1">
                  {loadingWishes ? (
                    <p className="text-xs text-[#4A4338] text-center py-4">Memuat ucapan tamu...</p>
                  ) : wishes.length === 0 ? (
                    <p className="text-xs text-[#4A4338] text-center py-4">Belum ada ucapan. Jadilah yang pertama mengirimkan doa!</p>
                  ) : (
                    wishes.map((w, idx) => (
                      <div key={w.id ?? idx} className="rounded-2xl bg-white p-4 border border-[#D6B779]/30">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-sm text-[#2B2620]">{w.name}</span>
                          <span className="rounded-full bg-[#7A111E]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#7A111E]">{w.status}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#4A4338] mt-1.5 leading-relaxed">{w.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </SectionStage>

      {/* Navigasi Bawah Floating Nuansa Maroon */}
      <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1.5 rounded-full border border-[#D6B779]/50 bg-[#2E0409]/92 px-3.5 py-2 shadow-2xl backdrop-blur-md">
        <a href="#javanese-stage" className="p-2 text-[#E8C988] hover:scale-110 transition-transform" title="Pelaminan">
          <Sparkles className="w-4 h-4" />
        </a>
        <a href="#hero" className="p-2 text-[#E8C988] hover:scale-110 transition-transform" title="Save Our Date">
          <Home className="w-4 h-4" />
        </a>
        <a href="#pray" className="p-2 text-[#E8C988] hover:scale-110 transition-transform" title="Save Our Date">
          <BookOpen className="w-4 h-4" />
        </a>
        <a href="#countdown" className="p-2 text-[#E8C988] hover:scale-110 transition-transform" title="Countdown">
          <Clock className="w-4 h-4" />
        </a>
        <a href="#couple" className="p-2 text-[#E8C988] hover:scale-110 transition-transform" title="Mempelai">
          <Users className="w-4 h-4" />
        </a>
        <a href="#event" className="p-2 text-[#E8C988] hover:scale-110 transition-transform" title="Acara">
          <CalendarHeart className="w-4 h-4" />
        </a>
        <a href="#gift" className="p-2 text-[#E8C988] hover:scale-110 transition-transform" title="Amplop & Transfer">
          <Gift className="w-4 h-4" />
        </a>
        <a href="#rsvp" className="p-2 text-[#E8C988] hover:scale-110 transition-transform" title="Ucapan & RSVP">
          <MessageCircleHeart className="w-4 h-4" />
        </a>
      </nav>
    </main>
  );
}

export default function EnchantedWedding3DPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#240307]" />}>
      <WeddingContent />
    </Suspense>
  );
}
