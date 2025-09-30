import sound1 from "../sounds/1-5.mp3"
import sound2 from "../sounds/6-10.mp3";
import sound3 from "../sounds/11-22.mp3";
import sound4 from "../sounds/23.mp3";
import sound5 from "../sounds/24-35.mp3";
import sound6 from "../sounds/36-45.mp3";
import fail from "../sounds/fail.mp3";

const soundsBase= {
  '1-5': new Audio(sound1),
  '6-10': new Audio(sound2),
  '11-22': new Audio(sound3),
  '23': new Audio(sound4),
  '24-35': new Audio(sound5),
  '36-46': new Audio(sound6),
  'fail': new Audio(fail)
};

const soundsDakuten = {
  '1-5': new Audio(sound1), 
  '6-10': new Audio(sound2),    
  '11-12': new Audio(sound3),  
  '13': new Audio(sound4),    
  '14-20': new Audio(sound5),   
  '21-25': new Audio(sound6),   
  'fail': new Audio(fail)
};

const soundsYoon = {
  '1-5': new Audio(sound1),
  '6-10': new Audio(sound2),
  '11-15': new Audio(sound3),
  '16': new Audio(sound4), 
  '17-24': new Audio(sound5),
  '25-33': new Audio(sound6),
  'fail': new Audio(fail)
};

const levelRanges = {
  base: [
    [1,5,'1-5'],
    [6,10,'6-10'],
    [11,22,'11-22'],
    [23,23,'23'],  
    [24,35,'24-35'],
    [36,46,'36-46']
  ],
  dakuten: [
    [1,5,'1-5'],
    [6,10,'6-10'],
    [11,12,'11-12'],
    [13,13,'13'],  
    [14,20,'14-20'],
    [21,25,'21-25']
  ],
  yoon: [
    [1,5,'1-5'],
    [6,10,'6-10'],
    [11,15,'11-15'],
    [16,16,'16'],
    [17,24,'17-24'],
    [25,33,'25-33']
  ]
};



Object.values(soundsBase).forEach(a => a.load());
Object.values(soundsDakuten).forEach(a => a.load());
Object.values(soundsYoon).forEach(a => a.load());

export const sounds = {
  base: soundsBase,
  dakuten: soundsDakuten,
  yoon: soundsYoon
};


export function getSoundForScore(score, level) {
  const isBase = ["hiragana", "katakana"].includes(level);
  const levelKey = isBase ? "base" : level;
  const levelSounds = isBase ? soundsBase : sounds[level];
  const ranges = levelRanges[levelKey];

  if (!levelSounds || !ranges) return null;

  if (!score || score <= 0) return levelSounds.fail; 

  for (const [min, max, key] of ranges) {
    if (score >= min && score <= max) return levelSounds[key];
  }

  return levelSounds.fail;
}




export function playSound(src) {
  if (!src) return;
  const audio = typeof src === "string" ? new Audio(src) : src; 
  audio.currentTime = 0;
  audio.play().catch(() => {
    // evita erro caso autoplay bloqueado
  
  });
}
