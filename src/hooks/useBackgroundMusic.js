import { useEffect, useRef } from "react";

export function useBackgroundMusic(src, enabled = true) {
  
  const audioRef = useRef(null);

  useEffect(() => {
    if (!enabled || !src) return; // só toca se habilitado

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    const audio = new Audio(src);
    audio.loop = false;
    audio.volume = 0.2;
    audio.play().catch(err => console.warn("Falha ao tocar música:", err));

    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, [src, enabled]);

  const stopMusic = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  return stopMusic;
}

