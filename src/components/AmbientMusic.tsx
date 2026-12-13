"use client";

import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

interface AmbientMusicProps {
  autoStart: boolean;
}

export default function AmbientMusic({ autoStart }: AmbientMusicProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const startMusic = () => {
    if (!audioRef.current) return;
    audioRef.current.volume = 0.5;
    audioRef.current
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  };

  const stopMusic = () => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    setPlaying(false);
  };

  useEffect(() => {
    if (autoStart && !playing) {
      startMusic();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStart]);

  return (
    <>
      {/* Ganti nama file di bawah ini jika nama MP3 Anda berbeda */}
      <audio ref={audioRef} src="/audio/gunslinger.mpeg" loop preload="auto" />

      <button
        onClick={playing ? stopMusic : startMusic}
        aria-label="Toggle Musik Latar"
        className="fixed bottom-20 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#D6B779]/50 bg-[#2E0409]/90 text-[#E8C988] shadow-lg backdrop-blur-md transition-transform hover:scale-110"
      >
        {playing ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
      </button>
    </>
  );
}
