"use client";

import React, { useState } from "react";
import { Check, Copy, Gift, Heart } from "lucide-react";
import SectionStage from "@/components/SectionStage";
import TiltCard3D from "@/components/TiltCard3D";

interface BankAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  note: string;
}

const BANK_ACCOUNTS: BankAccount[] = [
  {
    id: "groom-bca",
    bankName: "Bank BCA",
    accountNumber: "7275142662",
    accountHolder: "Surya Hermawan",
    note: "Rekening Mempelai Pria",
  },
  {
    id: "bride-account",
    bankName: "Bank BCA",
    accountNumber: "7651237410",
    accountHolder: "Intan Qurnia Putri",
    note: "Rekening Mempelai Wanita",
  },
];

export default function GiftSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2200);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <SectionStage id="gift" relayDelayMs={200} className="min-h-screen flex items-center justify-center px-4 py-24 bg-[#F5EDE0]">
      {(ready) => (
        <>
          {/* Layer 1: Tekstur Sutra / Kabut Lembut */}
          <div className={`absolute inset-0 bg-cover bg-center transition-all duration-[1300ms] ${ready ? "opacity-15 scale-100" : "opacity-0 scale-105"}`} style={{ backgroundImage: "url('/images/hero-bg-mist.webp')" }} />

          {/* Layer 2: Gradasi Champagne Ivory & Vignette Emas Hangat (Berbeda jauh dari Maroon Countdown) */}
          <div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(circle at 50% 45%, rgba(253, 250, 243, 0.94) 0%, rgba(241, 229, 208, 0.96) 68%, rgba(214, 183, 121, 0.45) 100%)",
            }}
          />

          {/* Layer 3: Bingkai Garis Emas Klasik & Rangkaian Mawar Putih di Sudut */}
          <div className="pointer-events-none absolute inset-4 sm:inset-8 rounded-3xl border border-[#B08840]/35" />
          <img src="/images/flower-cluster-white.webp" alt="" aria-hidden="true" className={`pointer-events-none absolute -top-6 -left-6 w-44 sm:w-60 transition-opacity duration-1000 ${ready ? "opacity-75" : "opacity-0"}`} />
          <img
            src="/images/flower-cluster-white.webp"
            alt=""
            aria-hidden="true"
            className={`pointer-events-none absolute -bottom-6 -right-6 w-44 sm:w-60 -scale-x-100 -scale-y-100 transition-opacity duration-1000 ${ready ? "opacity-75" : "opacity-0"}`}
          />

          <div className="relative z-10 max-w-4xl w-full text-center">
            <div className={`transition-all duration-1000 delay-200 ${ready ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}>
              <img src="/images/wax-seal-3d.webp" alt="Segel Amplop Emas" className="mx-auto w-20 h-20 object-contain mb-3 drop-shadow-md" />
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9E7530]">Wedding Gift</p>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#6E0E1A] mt-2">Amplop &amp; Transfer</h2>
              <p className="font-serif text-sm sm:text-base text-[#4A4338] max-w-xl mx-auto mt-3 leading-relaxed">
                Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Jika berkenan memberikan tanda kasih, dapat disalurkan melalui informasi transfer di bawah ini:
              </p>
              <img src="/images/floral-divider-3d.webp" alt="" aria-hidden="true" className="mx-auto w-72 sm:w-96 object-contain my-4" />
            </div>

            <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 transition-all duration-1000 delay-[650ms] ${ready ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              {BANK_ACCOUNTS.map((account) => {
                const isCopied = copiedId === account.id;
                return (
                  <TiltCard3D key={account.id} className="relative rounded-3xl bg-white/95 backdrop-blur-sm p-7 sm:p-8 shadow-[0_20px_45px_rgba(110,14,26,0.12)] border border-[#C8A45D]/60 text-left flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7A111E] px-3.5 py-1 text-xs font-semibold text-[#FAF6EE]">
                          <Gift className="w-3.5 h-3.5 text-[#F3D899]" />
                          {account.bankName}
                        </span>
                        <span className="text-[11px] font-medium text-[#6B5E4C]">{account.note}</span>
                      </div>

                      <p className="mt-5 font-mono text-2xl sm:text-[26px] font-bold tracking-wider text-[#2B2620]">{account.accountNumber}</p>
                      <p className="mt-1 font-serif text-sm text-[#4A4338]">
                        a.n. <span className="font-semibold">{account.accountHolder}</span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(account.id, account.accountNumber)}
                      className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7A111E] to-[#9E1929] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF6EE] shadow-md transition-transform hover:scale-[1.02] active:scale-[0.99]"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-4 h-4 text-[#F3D899]" />
                          Nomor Tersalin
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-[#F3D899]" />
                          Salin Nomor Rekening
                        </>
                      )}
                    </button>
                  </TiltCard3D>
                );
              })}
            </div>

            <div className="mt-8 inline-flex items-center gap-2 text-xs font-medium text-[#7A111E]">
              <Heart className="w-4 h-4 fill-current" />
              <span>Terima kasih atas perhatian, doa, dan tanda kasih Anda</span>
            </div>
          </div>
        </>
      )}
    </SectionStage>
  );
}
