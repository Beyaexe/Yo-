import { useEffect } from "react";

export function useBackgroundMusic(src, enabled = true) {
  useEffect(() => {
    if (!enabled) return; // não toca ainda

    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0.5;

    audio.play().catch((err) => {
      console.warn("Falha ao tentar tocar música:", err);
    });

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, [src, enabled]);
}

