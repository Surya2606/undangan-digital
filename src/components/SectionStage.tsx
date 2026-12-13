"use client";

import React, { useEffect, useRef, useState } from "react";

interface SectionStageProps {
  id?: string;
  children: (ready: boolean) => React.ReactNode;
  /** Untuk Hero: tunggu sampai gerbang dibuka. Untuk section berikutnya: biarkan true */
  gateUnlocked?: boolean;
  /** Jeda relay (ms) setelah section terlihat di viewport sebelum koreografi dimulai */
  relayDelayMs?: number;
  className?: string;
}

export default function SectionStage({
  id,
  children,
  gateUnlocked = true,
  relayDelayMs = 220,
  className = "",
}: SectionStageProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!gateUnlocked || !inView) return;
    const timer = setTimeout(() => {
      setReady(true);
    }, relayDelayMs);
    return () => clearTimeout(timer);
  }, [gateUnlocked, inView, relayDelayMs]);

  return (
    <section id={id} ref={sectionRef} className={`relative overflow-hidden ${className}`}>
      {children(ready)}
    </section>
  );
}
