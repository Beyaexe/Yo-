import { useEffect, useRef } from "react";

export function useBackgroundMusic(src, enabled = true, loop = false) {
  
  const audioRef = useRef(null);

  useEffect(() => {
    if (!enabled || !src) return; // só toca se habilitado

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    const audio = new Audio(src);
    audio.preload = "auto";
    audio.load();
    audio.loop = loop;
    audio.volume = 0.2;
    audio.play().catch(err => console.warn("Falha ao tocar música:", err));

    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, [src, enabled, loop]);

  const stopMusic = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  return stopMusic;
}

