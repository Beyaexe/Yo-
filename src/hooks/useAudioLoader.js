import { useEffect, useState } from "react";

export function useAudioLoader(audioPaths) {
  const [audios, setAudios] = useState([]);

  useEffect(() => {
    const loaded = audioPaths.map(path => {
      const audio = new Audio(path);
      audio.load(); // força pré-carregamento
      return audio;
    });
    setAudios(loaded);
  }, [audioPaths]);

  return audios;
}
