import sound1 from "../sounds/1-5.mp3"
import sound2 from "../sounds/6-10.mp3";
import sound3 from "../sounds/11-22.mp3";
import sound4 from "../sounds/23.mp3";
import sound5 from "../sounds/24-35.mp3";
import sound6 from "../sounds/36-45.mp3";
import fail from "../sounds/fail.mp3";

export const sounds = {
  '1-5': sound1,
  '6-10': sound2,
  '11-22': sound3,
  '23': sound4,
  '24-35': sound5,
  '36-45': sound6,
  'fail' : fail
};

export function getSoundForScore(score) {
  if (score >= 1 && score <= 5) return sounds['1-5'];
  if (score >= 6 && score <= 10) return sounds['6-10'];
  if (score >= 11 && score <= 22) return sounds['11-22'];
  if (score === 23) return sounds['23'];
  if (score >= 24 && score <= 35) return sounds['24-35'];
  if (score >= 36 && score <= 45) return sounds['36-45'];
}

export function playSound(src) {
  const audio = new Audio(src);
  audio.play();
}

