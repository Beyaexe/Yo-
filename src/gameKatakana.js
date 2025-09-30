import { playSound, getSoundForScore } from "./hooks/playSound";

export const katakana = {
  "ア": { checked: false, pronunciation: "A", selected: false },
  "イ": { checked: false, pronunciation: "I", selected: false },
  "ウ": { checked: false, pronunciation: "U", selected: false },
  "エ": { checked: false, pronunciation: "E", selected: false },
  "オ": { checked: false, pronunciation: "O", selected: false },

  "カ": { checked: false, pronunciation: "KA", selected: false },
  "キ": { checked: false, pronunciation: "KI", selected: false },
  "ク": { checked: false, pronunciation: "KU", selected: false },
  "ケ": { checked: false, pronunciation: "KE", selected: false },
  "コ": { checked: false, pronunciation: "KO", selected: false },

  "サ": { checked: false, pronunciation: "SA", selected: false },
  "シ": { checked: false, pronunciation: "SHI", selected: false },
  "ス": { checked: false, pronunciation: "SU", selected: false },
  "セ": { checked: false, pronunciation: "SE", selected: false },
  "ソ": { checked: false, pronunciation: "SO", selected: false },

  "タ": { checked: false, pronunciation: "TA", selected: false },
  "チ": { checked: false, pronunciation: "CHI", selected: false },
  "ツ": { checked: false, pronunciation: "TSU", selected: false },
  "テ": { checked: false, pronunciation: "TE", selected: false },
  "ト": { checked: false, pronunciation: "TO", selected: false },

  "ナ": { checked: false, pronunciation: "NA", selected: false },
  "ニ": { checked: false, pronunciation: "NI", selected: false },
  "ヌ": { checked: false, pronunciation: "NU", selected: false },
  "ネ": { checked: false, pronunciation: "NE", selected: false },
  "ノ": { checked: false, pronunciation: "NO", selected: false },

  "ハ": { checked: false, pronunciation: "HA", selected: false },
  "ヒ": { checked: false, pronunciation: "HI", selected: false },
  "フ": { checked: false, pronunciation: "FU", selected: false },
  "ヘ": { checked: false, pronunciation: "HE", selected: false },
  "ホ": { checked: false, pronunciation: "HO", selected: false },

  "マ": { checked: false, pronunciation: "MA", selected: false },
  "ミ": { checked: false, pronunciation: "MI", selected: false },
  "ム": { checked: false, pronunciation: "MU", selected: false },
  "メ": { checked: false, pronunciation: "ME", selected: false },
  "モ": { checked: false, pronunciation: "MO", selected: false },

  "ヤ": { checked: false, pronunciation: "YA", selected: false },
  "ユ": { checked: false, pronunciation: "YU", selected: false },
  "ヨ": { checked: false, pronunciation: "YO", selected: false },

  "ラ": { checked: false, pronunciation: "RA", selected: false },
  "リ": { checked: false, pronunciation: "RI", selected: false },
  "ル": { checked: false, pronunciation: "RU", selected: false },
  "レ": { checked: false, pronunciation: "RE", selected: false },
  "ロ": { checked: false, pronunciation: "RO", selected: false },

  "ワ": { checked: false, pronunciation: "WA", selected: false },
  "ヲ": { checked: false, pronunciation: "WO", selected: false },

  "ン": { checked: false, pronunciation: "N", selected: false }
};


export const katakanaDakuten = {
  "ガ": { checked: false, pronunciation: "GA", selected: false },
  "ギ": { checked: false, pronunciation: "GI", selected: false },
  "グ": { checked: false, pronunciation: "GU", selected: false },
  "ゲ": { checked: false, pronunciation: "GE", selected: false },
  "ゴ": { checked: false, pronunciation: "GO", selected: false },

  "ザ": { checked: false, pronunciation: "ZA", selected: false },
  "ジ": { checked: false, pronunciation: "JI", selected: false },
  "ズ": { checked: false, pronunciation: "ZU", selected: false },
  "ゼ": { checked: false, pronunciation: "ZE", selected: false },
  "ゾ": { checked: false, pronunciation: "ZO", selected: false },

  "ダ": { checked: false, pronunciation: "DA", selected: false },
  "ヂ": { checked: false, pronunciation: "JI", selected: false },
  "ヅ": { checked: false, pronunciation: "ZU", selected: false },
  "デ": { checked: false, pronunciation: "DE", selected: false },
  "ド": { checked: false, pronunciation: "DO", selected: false },

  "バ": { checked: false, pronunciation: "BA", selected: false },
  "ビ": { checked: false, pronunciation: "BI", selected: false },
  "ブ": { checked: false, pronunciation: "BU", selected: false },
  "ベ": { checked: false, pronunciation: "BE", selected: false },
  "ボ": { checked: false, pronunciation: "BO", selected: false },

  "パ": { checked: false, pronunciation: "PA", selected: false },
  "ピ": { checked: false, pronunciation: "PI", selected: false },
  "プ": { checked: false, pronunciation: "PU", selected: false },
  "ペ": { checked: false, pronunciation: "PE", selected: false },
  "ポ": { checked: false, pronunciation: "PO", selected: false }
};

export const katakanaYoon = {
  "キャ": { checked: false, pronunciation: "KYA", selected: false },
  "キュ": { checked: false, pronunciation: "KYU", selected: false },
  "キョ": { checked: false, pronunciation: "KYO", selected: false },

  "シャ": { checked: false, pronunciation: "SHA", selected: false },
  "シュ": { checked: false, pronunciation: "SHU", selected: false },
  "ショ": { checked: false, pronunciation: "SHO", selected: false },

  "チャ": { checked: false, pronunciation: "CHA", selected: false },
  "チュ": { checked: false, pronunciation: "CHU", selected: false },
  "チョ": { checked: false, pronunciation: "CHO", selected: false },

  "ニャ": { checked: false, pronunciation: "NYA", selected: false },
  "ニュ": { checked: false, pronunciation: "NYU", selected: false },
  "ニョ": { checked: false, pronunciation: "NYO", selected: false },

  "ヒャ": { checked: false, pronunciation: "HYA", selected: false },
  "ヒュ": { checked: false, pronunciation: "HYU", selected: false },
  "ヒョ": { checked: false, pronunciation: "HYO", selected: false },

  "ミャ": { checked: false, pronunciation: "MYA", selected: false },
  "ミュ": { checked: false, pronunciation: "MYU", selected: false },
  "ミョ": { checked: false, pronunciation: "MYO", selected: false },

  "リャ": { checked: false, pronunciation: "RYA", selected: false },
  "リュ": { checked: false, pronunciation: "RYU", selected: false },
  "リョ": { checked: false, pronunciation: "RYO", selected: false },

  // Dakuten + Yoon
  "ギャ": { checked: false, pronunciation: "GYA", selected: false },
  "ギュ": { checked: false, pronunciation: "GYU", selected: false },
  "ギョ": { checked: false, pronunciation: "GYO", selected: false },

  "ジャ": { checked: false, pronunciation: "JA", selected: false },
  "ジュ": { checked: false, pronunciation: "JU", selected: false },
  "ジョ": { checked: false, pronunciation: "JO", selected: false },

  "ビャ": { checked: false, pronunciation: "BYA", selected: false },
  "ビュ": { checked: false, pronunciation: "BYU", selected: false },
  "ビョ": { checked: false, pronunciation: "BYO", selected: false },

  "ピャ": { checked: false, pronunciation: "PYA", selected: false },
  "ピュ": { checked: false, pronunciation: "PYU", selected: false },
  "ピョ": { checked: false, pronunciation: "PYO", selected: false }
};


export function sortKatakana(katakanaObj) {
  const [currentSelected] = Object.entries(katakanaObj).find(([, v]) => v.selected) || [];

  const caracteres = Object.entries(katakanaObj).filter(([, v]) => !v.checked);

  const randomIndex = Math.floor(Math.random() * caracteres.length);
  const randomEntry = caracteres[randomIndex];

  if (!randomEntry) return katakanaObj;

  const [newKey] = randomEntry;

  return {
    ...katakanaObj,
    ...(currentSelected && { // desmarca o anterior, se existir
      [currentSelected]: {
        ...katakanaObj[currentSelected],
        selected: false
      }
    }),
    [newKey]: { // marca o novo
      ...katakanaObj[newKey],
      selected: true
    }
  };
}

export function sortChoices(katakanaObj) {
  const currentPronunciation = Object.entries(katakanaObj)
    .find(([, v]) => v.selected)[1].pronunciation;

  const others = Object.entries(katakanaObj)
    .filter(([, v]) => !v.selected)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
    .map(([, v]) => v.pronunciation);

  const choices = [currentPronunciation, ...others].sort(() => Math.random() - 0.5);
  return choices;
}

export function selectChoice(
  choose,
  katakanaState,
  setKatakanaState,
  setScore,
  setlittleHorn,
  littleHornDefault,
  littleHornAnger,
  levelData
) {
  const [currentKey, currentValue] = Object.entries(katakanaState).find(([, v]) => v.selected);

  if (!currentKey) return;
  const acertou = choose === currentValue.pronunciation;

  if (acertou) {
    setScore(prevScore => {
      const newScore = prevScore + 1;
      // playSound(getSoundForScore(newScore, levelData));
      playSound(getSoundForScore(newScore, levelData), { overlap: true });
      return newScore;
    });

    const newState = {
      ...katakanaState,
      [currentKey]: {
        ...katakanaState[currentKey],
        checked: true
      }
    };
    setKatakanaState(sortKatakana(newState));
    setlittleHorn(littleHornAnger);
  } else {
    // playSound(getSoundForScore(0, levelData));
    playSound(getSoundForScore(0, levelData), { overlap: true });
    resetGame(setScore, setKatakanaState, levelData);
    setlittleHorn(littleHornDefault);
  }
}

export function resetGame(setScore, setKatakanaState, level) {
  setScore(0);

  const currentSet = {
    katakana,
    dakuten: katakanaDakuten,
    yoon: katakanaYoon
  }[level];

  const resetedKatakana = Object.fromEntries(
    Object.entries(currentSet).map(([k, v]) => [
      k,
      {
        ...v,
        checked: false,
        selected: false
      }
    ])
  );

  setKatakanaState(sortKatakana(resetedKatakana));
}
