export const hiragana = {
  "あ": { checked: false, pronunciation: "A" },
  "い": { checked: false, pronunciation: "I" },
  "う": { checked: false, pronunciation: "U" },
  "え": { checked: false, pronunciation: "E" },
  "お": { checked: false, pronunciation: "O" },

  "か": { checked: false, pronunciation: "KA" },
  "き": { checked: false, pronunciation: "KI" },
  "く": { checked: false, pronunciation: "KU" },
  "け": { checked: false, pronunciation: "KE" },
  "こ": { checked: false, pronunciation: "KO" },

  "さ": { checked: false, pronunciation: "SA" },
  "し": { checked: false, pronunciation: "SHI" },
  "す": { checked: false, pronunciation: "SU" },
  "せ": { checked: false, pronunciation: "SE" },
  "そ": { checked: false, pronunciation: "SO" },

  "た": { checked: false, pronunciation: "TA" },
  "ち": { checked: false, pronunciation: "CHI" },
  "つ": { checked: false, pronunciation: "TSU" },
  "て": { checked: false, pronunciation: "TE" },
  "と": { checked: false, pronunciation: "TO" },

  "な": { checked: false, pronunciation: "NA" },
  "に": { checked: false, pronunciation: "NI" },
  "ぬ": { checked: false, pronunciation: "NU" },
  "ね": { checked: false, pronunciation: "NE" },
  "の": { checked: false, pronunciation: "NO" },

  "は": { checked: false, pronunciation: "HA" },
  "ひ": { checked: false, pronunciation: "HI" },
  "ふ": { checked: false, pronunciation: "FU" },
  "へ": { checked: false, pronunciation: "HE" },
  "ほ": { checked: false, pronunciation: "HO" },

  "ま": { checked: false, pronunciation: "MA" },
  "み": { checked: false, pronunciation: "MI" },
  "む": { checked: false, pronunciation: "MU" },
  "め": { checked: false, pronunciation: "ME" },
  "も": { checked: false, pronunciation: "MO" },

  "や": { checked: false, pronunciation: "YA" },
  "ゆ": { checked: false, pronunciation: "YU" },
  "よ": { checked: false, pronunciation: "YO" },

  "ら": { checked: false, pronunciation: "RA" },
  "り": { checked: false, pronunciation: "RI" },
  "る": { checked: false, pronunciation: "RU" },
  "れ": { checked: false, pronunciation: "RE" },
  "ろ": { checked: false, pronunciation: "RO" },

  "わ": { checked: false, pronunciation: "WA" },
  "を": { checked: false, pronunciation: "WO" },

  "ん": { checked: false, pronunciation: "N" }
};

export function sortHiragana(hiraganaObj){
  const [currentSelected] = Object.entries(hiraganaObj).find(([k, v]) => v.selected) || [];

  const caracteres = Object.entries(hiraganaObj).filter(([k, v]) => !v.checked);
  const randomIndex = Math.floor(Math.random() * caracteres.length);
  const [newKey] = caracteres[randomIndex];


  return {
  ...hiraganaObj,
  ...(currentSelected && {  // só se existir
    [currentSelected]: {
      ...hiraganaObj[currentSelected],
      selected: false
    }
  }),
  [newKey]: {
    ...hiraganaObj[newKey],
    selected: true
  }
};
  
}

export function sortChoices(hiraganaObj){
  const [currentKey] = Object.entries(hiraganaObj).find(([k, v]) => v.selected);

  const others = Object.entries(hiraganaObj)
    .filter(([k, v]) => !v.selected)
    .sort(() => Math.random() - 0.5) 
    .slice(0, 3)
    .map(([k]) => k);

  const choices = [currentKey, ...others].sort(() => Math.random() - 0.5);
  return choices;
}
