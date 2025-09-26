import { sounds, playSound, getSoundForScore } from "./hooks/playSound";

export const hiragana = {
  "あ": { checked: false, pronunciation: "A", selected: false },
  "い": { checked: false, pronunciation: "I", selected: false },
  "う": { checked: false, pronunciation: "U", selected: false },
  "え": { checked: false, pronunciation: "E", selected: false },
  "お": { checked: false, pronunciation: "O", selected: false },

  "か": { checked: false, pronunciation: "KA", selected: false },
  "き": { checked: false, pronunciation: "KI", selected: false },
  "く": { checked: false, pronunciation: "KU", selected: false },
  "け": { checked: false, pronunciation: "KE", selected: false },
  "こ": { checked: false, pronunciation: "KO", selected: false },

  "さ": { checked: false, pronunciation: "SA", selected: false },
  "し": { checked: false, pronunciation: "SHI", selected: false },
  "す": { checked: false, pronunciation: "SU", selected: false },
  "せ": { checked: false, pronunciation: "SE", selected: false },
  "そ": { checked: false, pronunciation: "SO", selected: false },

  "た": { checked: false, pronunciation: "TA", selected: false },
  "ち": { checked: false, pronunciation: "CHI", selected: false },
  "つ": { checked: false, pronunciation: "TSU", selected: false },
  "て": { checked: false, pronunciation: "TE", selected: false },
  "と": { checked: false, pronunciation: "TO", selected: false },

  "な": { checked: false, pronunciation: "NA", selected: false },
  "に": { checked: false, pronunciation: "NI", selected: false },
  "ぬ": { checked: false, pronunciation: "NU", selected: false },
  "ね": { checked: false, pronunciation: "NE", selected: false },
  "の": { checked: false, pronunciation: "NO", selected: false },

  "は": { checked: false, pronunciation: "HA", selected: false },
  "ひ": { checked: false, pronunciation: "HI", selected: false },
  "ふ": { checked: false, pronunciation: "FU", selected: false },
  "へ": { checked: false, pronunciation: "HE", selected: false },
  "ほ": { checked: false, pronunciation: "HO", selected: false },

  "ま": { checked: false, pronunciation: "MA", selected: false },
  "み": { checked: false, pronunciation: "MI", selected: false },
  "む": { checked: false, pronunciation: "MU", selected: false },
  "め": { checked: false, pronunciation: "ME", selected: false },
  "も": { checked: false, pronunciation: "MO", selected: false },

  "や": { checked: false, pronunciation: "YA", selected: false },
  "ゆ": { checked: false, pronunciation: "YU", selected: false },
  "よ": { checked: false, pronunciation: "YO", selected: false },

  "ら": { checked: false, pronunciation: "RA", selected: false },
  "り": { checked: false, pronunciation: "RI", selected: false },
  "る": { checked: false, pronunciation: "RU", selected: false },
  "れ": { checked: false, pronunciation: "RE", selected: false },
  "ろ": { checked: false, pronunciation: "RO", selected: false },

  "わ": { checked: false, pronunciation: "WA", selected: false },
  "を": { checked: false, pronunciation: "WO", selected: false },

  "ん": { checked: false, pronunciation: "N", selected: false }
};



export function sortHiragana(hiraganaObj) {
  const [currentSelected] = Object.entries(hiraganaObj).find(([k, v]) => v.selected) || [];

  const caracteres = Object.entries(hiraganaObj).filter(([k, v]) => !v.checked);

  const randomIndex = Math.floor(Math.random() * caracteres.length);
  const randomEntry = caracteres[randomIndex];

  if (!randomEntry) return hiraganaObj;

  const [newKey] = randomEntry;

  return {
    ...hiraganaObj,
    ...(currentSelected && { // desmarca o anterior, se existir
      [currentSelected]: {
        ...hiraganaObj[currentSelected],
        selected: false
      }
    }),
    [newKey]: { // marca o novo
      ...hiraganaObj[newKey],
      selected: true
    }
  };
}

export function sortChoices(hiraganaObj){
  const currentPronunciation = Object.entries(hiraganaObj)
  .find(([k, v]) => v.selected)[1].pronunciation;

const others = Object.entries(hiraganaObj)
  .filter(([k, v]) => !v.selected)
  .sort(() => Math.random() - 0.5)
  .slice(0, 3)
  .map(([k, v]) => v.pronunciation);

const choices = [currentPronunciation, ...others].sort(() => Math.random() - 0.5);
return choices;

}



export function selectChoice(
  choose,
  hiraganaState,
  setHiraganaState,
  setScore,
  setNezuko,
  NezukoHappy,
  NezukoSad,
) {
  const [currentKey, currentValue] = Object.entries(hiraganaState).find(([k, v]) => v.selected);

  const acertou = choose === currentValue.pronunciation;

  if (acertou) {
    setScore(prevScore => {
      const newScore = prevScore + 1;
      playSound(getSoundForScore(newScore));
      return newScore;
    });

    const newState = {
      ...hiraganaState,
      [currentKey]: {
        ...hiraganaState[currentKey],
        checked: true
      }
    };
    setHiraganaState(sortHiragana(newState));
    setNezuko(NezukoHappy);
  } else {
    playSound(sounds.fail);
    resetGame(setScore, setHiraganaState);
    setNezuko(NezukoSad);
  }
}




export function resetGame(setScore, setHiraganaState){

  setScore(0)

  const resetedHiragana = Object.fromEntries(
    Object.entries(hiragana).map(([k, v]) => [
      k,
      {
        ...v,
        checked: false,
        selected: false
      }
    ])
  )

  const newHiragana = sortHiragana(resetedHiragana)

  setHiraganaState(newHiragana)
}


