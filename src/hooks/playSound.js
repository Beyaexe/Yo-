

/*ALERTA DE GATILHO*/
/*
A minha função anterior já nao servia mais por conta da desgraçada da politica do iphone contra audios.
A solução veio de vários componentes pela internet até montar este frankstein abaixo ↓
Eu já não tenho mais certeza do que faz ou de quem sou eu, então vou manter assim: sem mexer.
*/





import sound1 from "../sounds/1-5.mp3"
import sound2 from "../sounds/6-10.mp3";
import sound3 from "../sounds/11-22.mp3";
import sound4 from "../sounds/23.mp3";
import sound5 from "../sounds/24-35.mp3";
import sound6 from "../sounds/36-45.mp3";
import fail from "../sounds/fail.mp3";


const soundsBase = {
  '1-5': sound1,
  '6-10': sound2,
  '11-22': sound3,
  '23': sound4,
  '24-35': sound5,
  '36-46': sound6,
  'fail': fail
};
const soundsDakuten = {
  '1-5': sound1, '6-10': sound2, '11-12': sound3, '13': sound4, '14-20': sound5, '21-25': sound6, 'fail': fail
};
const soundsYoon = {
  '1-5': sound1, '6-10': sound2, '11-15': sound3, '16': sound4, '17-24': sound5, '25-33': sound6, 'fail': fail
};
export const sounds = { base: soundsBase, dakuten: soundsDakuten, yoon: soundsYoon };

const levelRanges = {
  base: [[1,5,'1-5'],[6,10,'6-10'],[11,22,'11-22'],[23,23,'23'],[24,35,'24-35'],[36,46,'36-46']],
  dakuten: [[1,5,'1-5'],[6,10,'6-10'],[11,12,'11-12'],[13,13,'13'],[14,20,'14-20'],[21,25,'21-25']],
  yoon: [[1,5,'1-5'],[6,10,'6-10'],[11,15,'11-15'],[16,16,'16'],[17,24,'17-24'],[25,33,'25-33']]
};

export function getSoundForScore(score, level) {
  const isBase = ["hiragana", "katakana"].includes(level);
  const levelKey = isBase ? "base" : level;
  const levelSounds = isBase ? soundsBase : sounds[level];
  const ranges = levelRanges[levelKey];
  if (!levelSounds || !ranges) return null;
  if (!score || score <= 0) return levelSounds.fail;
  for (const [min, max, key] of ranges) if (score >= min && score <= max) return levelSounds[key];
  return levelSounds.fail;
}

/* -------------------------
   WebAudio manager + fallback
   ------------------------- */

let audioCtx = null;
const buffers = new Map();        // src -> AudioBuffer
const baseAudio = new Map();      // src -> HTMLAudio (fallback)
const activeSources = new Map();  // src -> Set(AudioBufferSourceNode) (track concurrency)
const lastPlayed = new Map();     // src -> timestamp ms

function _getKey(item) {
  if (!item) return null;
  if (typeof item === "string") return item;
  if (typeof item === "object" && typeof item.src === "string") return item.src;
  return null;
}

export async function initAudioContextIfNeeded() {
  if (audioCtx) return audioCtx;
  const C = window.AudioContext || window.webkitAudioContext;
  if (!C) return null;
  audioCtx = new C();
  // resume must be called inside a user gesture; caller should call this during interaction
  try { await audioCtx.resume(); } catch { /* ignore */ }
  return audioCtx;
}

/**
 * Pré-carrega e decodifica arquivos usando WebAudio (silencioso).
 * Deve ser chamado NA INTERAÇÃO do usuário (ex.: onClick) para desbloquear.
 * Aceita strings (src) ou array.
 */
export async function preloadBuffers(srcs) {
  if (!srcs) return;
  const list = Array.isArray(srcs) ? srcs : [srcs];
  const ctx = await initAudioContextIfNeeded();

  // Se não tem WebAudio (ctx null), criar HTMLAudio base e carregar sem tocar.
  if (!ctx) {
    for (const s of list) {
      if (!s) continue;
      if (baseAudio.has(s)) continue;
      try {
        const a = new Audio(s);
        a.preload = "auto";
        try { a.load(); } catch { /* ignore */ }
        baseAudio.set(s, a);
      } catch(e) { console.warn("preload fallback fail", s, e); }
    }
    return;
  }

  // decode sequentially (avoid stress no iOS)
  for (const s of list) {
    if (!s) continue;
    if (buffers.has(s)) continue;
    try {
      // fetch -> arrayBuffer -> decodeAudioData
      const resp = await fetch(s);
      const ab = await resp.arrayBuffer();
      const decoded = await ctx.decodeAudioData(ab);
      buffers.set(s, decoded);
      activeSources.set(s, new Set());
      // small pause to reduce load
      await new Promise(r => setTimeout(r, 40));
    } catch (e) {
      console.warn("preloadBuffers failed for", s, e);
    }
  }
}

/**
 * Toca um som: usa WebAudio (AudioBuffer) quando disponível, senão HTMLAudio fallback.
 * options: { overlap: true, maxConcurrent: 3, minInterval: 80, volume: 1 }
 */
export function playSound(srcOrAudio, options = {}) {
  if (!srcOrAudio) return;
  const { overlap = true, maxConcurrent = 3, minInterval = 80, volume = 1 } = options;
  const key = _getKey(srcOrAudio);
  if (!key) return;

  const now = Date.now();
  const last = lastPlayed.get(key) || 0;
  if (now - last < minInterval) return;
  lastPlayed.set(key, now);

  // prefer WebAudio buffer
  const buf = buffers.get(key);
  if (buf && audioCtx) {
    const set = activeSources.get(key) || new Set();
    // clean ended sources (best-effort)
    for (const s of [...set]) {
      if (s.playbackState === s.FINISHED || s.playbackState === undefined) {
        // cannot rely on playbackState in all browsers — will be removed on ended event below
      }
    }
    if (overlap) {
      if (set.size >= maxConcurrent) {
        // reuse oldest: stop it and restart (best-effort)
        const oldest = set.values().next().value;
        try { oldest.stop(); } catch { /* ignore */ }
        set.delete(oldest);
      }

      const source = audioCtx.createBufferSource();
      source.buffer = buf;
      const gain = audioCtx.createGain();
      gain.gain.value = volume;
      source.connect(gain).connect(audioCtx.destination);
      source.start(0);
      // register and cleanup on ended
      set.add(source);
      source.addEventListener?.("ended", () => {
        try { set.delete(source); } catch { /* ignore */ }
      });
      activeSources.set(key, set);
      return;
    } else {
      // reuse a base HTMLAudio fallback if desired, but with WebAudio we can play single source
      // stop existing sources and play a single new one
      const existing = [...(activeSources.get(key) || [])];
      for (const s of existing) {
        try { s.stop(); } catch { /* ignore */ }
      }
      const source = audioCtx.createBufferSource();
      source.buffer = buf;
      const gain = audioCtx.createGain();
      gain.gain.value = volume;
      source.connect(gain).connect(audioCtx.destination);
      source.start(0);
      const set2 = new Set([source]);
      activeSources.set(key, set2);
      source.addEventListener?.("ended", () => {
        try { set2.delete(source); } catch { /* ignore */ }
      });
      return;
    }
  }

  // fallback: HTMLAudio (create or reuse)
  let a = baseAudio.get(key);
  if (!a) {
    a = new Audio(key);
    a.preload = "auto";
    try { a.load(); } catch { /* ignore */ }
    baseAudio.set(key, a);
  }

  try {
    if (overlap) {
      // cloneNode approach for overlap
      const clone = a.cloneNode(true);
      clone.preload = "auto";
      clone.currentTime = 0;
      clone.volume = volume;
      const cleanup = () => {
        try { clone.pause(); clone.src = ""; } catch { /* ignore */ }
        clone.removeEventListener("ended", cleanup);
      };
      clone.addEventListener("ended", cleanup);
      const p = clone.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } else {
      a.currentTime = 0;
      a.volume = volume;
      const p = a.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
  } catch(e) { /* swallow */ }
}

/** opcional: limpar buffers/instâncias */
export function clearSounds() {
  buffers.clear();
  for (const a of baseAudio.values()) {
    try { a.pause(); a.src = ""; } catch { /* ignore */ }
  }
  baseAudio.clear();
  for (const s of activeSources.values()) for (const node of s) try { node.stop(); } catch { /* ignore */ }
  activeSources.clear();
  lastPlayed.clear();
}


