
import { useEffect, useRef } from "react";

export function useBackgroundMusic(src, enabled = true, loop = false) {
  const audioRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;

    if (!audioRef.current) {
      const audio = new Audio();
      audio.preload = "auto";
      audio.volume = 0.2;
      audioRef.current = audio;
    }
  }, [enabled]);

  // Quando src mudar, só atualizo a source na mesma instância e peço play
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !enabled || !src) return;

    try {
      audio.pause();
      audio.currentTime = 0;
    } catch { /* ignore */ }

    audio.loop = loop;
    audio.src = src;
    audio.load();

    audio.play().catch(err => {
      console.warn("Falha ao tocar música:", err);
    });

    return () => {
      try {
        audio.pause();
        audio.currentTime = 0;
      } catch { /* ignore */ }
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
