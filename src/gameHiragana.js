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

export const hiraganaDakuten = {
  // Dakuten (tenten)
  "が": { checked: false, pronunciation: "Ga", selected: false },
  "ぎ": { checked: false, pronunciation: "Gi", selected: false },
  "ぐ": { checked: false, pronunciation: "Gu", selected: false },
  "げ": { checked: false, pronunciation: "Ge", selected: false },
  "ご": { checked: false, pronunciation: "Go", selected: false },

  "ざ": { checked: false, pronunciation: "Za", selected: false },
  "じ": { checked: false, pronunciation: "Ji", selected: false },
  "ず": { checked: false, pronunciation: "Zu", selected: false },
  "ぜ": { checked: false, pronunciation: "Ze", selected: false },
  "ぞ": { checked: false, pronunciation: "Zo", selected: false },

  "だ": { checked: false, pronunciation: "Da", selected: false },
  "ぢ": { checked: false, pronunciation: "Ji", selected: false },
  "づ": { checked: false, pronunciation: "Zu", selected: false },
  "で": { checked: false, pronunciation: "De", selected: false },
  "ど": { checked: false, pronunciation: "Do", selected: false },

  "ば": { checked: false, pronunciation: "Ba", selected: false },
  "び": { checked: false, pronunciation: "Bi", selected: false },
  "ぶ": { checked: false, pronunciation: "Bu", selected: false },
  "べ": { checked: false, pronunciation: "Be", selected: false },
  "ぼ": { checked: false, pronunciation: "Bo", selected: false },

  // Handakuten (maru)
  "ぱ": { checked: false, pronunciation: "Pa", selected: false },
  "ぴ": { checked: false, pronunciation: "Pi", selected: false },
  "ぷ": { checked: false, pronunciation: "Pu", selected: false },
  "ぺ": { checked: false, pronunciation: "Pe", selected: false },
  "ぽ": { checked: false, pronunciation: "Po", selected: false }
};


export const hiraganaYoon = {
  // K-row + Yōon
  "きゃ": { checked: false, pronunciation: "Kya", selected: false },
  "きゅ": { checked: false, pronunciation: "Kyu", selected: false },
  "きょ": { checked: false, pronunciation: "Kyo", selected: false },

  // S-row + Yōon
  "しゃ": { checked: false, pronunciation: "Sha", selected: false },
  "しゅ": { checked: false, pronunciation: "Shu", selected: false },
  "しょ": { checked: false, pronunciation: "Sho", selected: false },

  // T-row + Yōon
  "ちゃ": { checked: false, pronunciation: "Cha", selected: false },
  "ちゅ": { checked: false, pronunciation: "Chu", selected: false },
  "ちょ": { checked: false, pronunciation: "Cho", selected: false },

  // N-row + Yōon
  "にゃ": { checked: false, pronunciation: "Nya", selected: false },
  "にゅ": { checked: false, pronunciation: "Nyu", selected: false },
  "にょ": { checked: false, pronunciation: "Nyo", selected: false },

  // H-row + Yōon
  "ひゃ": { checked: false, pronunciation: "Hya", selected: false },
  "ひゅ": { checked: false, pronunciation: "Hyu", selected: false },
  "ひょ": { checked: false, pronunciation: "Hyo", selected: false },

  // M-row + Yōon
  "みゃ": { checked: false, pronunciation: "Mya", selected: false },
  "みゅ": { checked: false, pronunciation: "Myu", selected: false },
  "みょ": { checked: false, pronunciation: "Myo", selected: false },

  // R-row + Yōon
  "りゃ": { checked: false, pronunciation: "Rya", selected: false },
  "りゅ": { checked: false, pronunciation: "Ryu", selected: false },
  "りょ": { checked: false, pronunciation: "Ryo", selected: false },

  // G-row + Yōon (com Dakuten)
  "ぎゃ": { checked: false, pronunciation: "Gya", selected: false },
  "ぎゅ": { checked: false, pronunciation: "Gyu", selected: false },
  "ぎょ": { checked: false, pronunciation: "Gyo", selected: false },

  // J-row + Yōon (com Dakuten)
  "じゃ": { checked: false, pronunciation: "Ja", selected: false },
  "じゅ": { checked: false, pronunciation: "Ju", selected: false },
  "じょ": { checked: false, pronunciation: "Jo", selected: false },

  // B-row + Yōon (com Dakuten)
  "びゃ": { checked: false, pronunciation: "Bya", selected: false },
  "びゅ": { checked: false, pronunciation: "Byu", selected: false },
  "びょ": { checked: false, pronunciation: "Byo", selected: false },

  // P-row + Yōon (com Handakuten)
  "ぴゃ": { checked: false, pronunciation: "Pya", selected: false },
  "ぴゅ": { checked: false, pronunciation: "Pyu", selected: false },
  "ぴょ": { checked: false, pronunciation: "Pyo", selected: false },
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
  levelData
) {
  const [currentKey, currentValue] = Object.entries(hiraganaState).find(([k, v]) => v.selected);

  if (!currentKey) return;
  const acertou = choose === currentValue.pronunciation;

  if (acertou) {
    setScore(prevScore => {
      const newScore = prevScore + 1;
      playSound(getSoundForScore(newScore, levelData));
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
    playSound(getSoundForScore(0, levelData));
    resetGame(setScore, setHiraganaState, levelData);
    setNezuko(NezukoSad);
  }
}




export function resetGame(setScore, setHiraganaState, level){

  setScore(0)

  const currentSet = {
    hiragana,
    dakuten: hiraganaDakuten,
    yoon: hiraganaYoon
  }[level];

  const resetedHiragana = Object.fromEntries(
    Object.entries(currentSet).map(([k, v]) => [
      k,
      {
        ...v,
        checked: false,
        selected: false
      }
    ])
  )

  setHiraganaState(sortHiragana(resetedHiragana));
}


