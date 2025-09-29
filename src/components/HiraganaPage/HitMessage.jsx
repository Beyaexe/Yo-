import { useEffect, useState } from "react";

const messagesMap = {
  base: {
    5: "5 acertos!",
    10: "10 acertos, continue assim!",
    15: "15! Quem é você? 🧐",
    23: "Metade?! Gambateee!! 🤩",
    30: "Faltam 16! 🥶",
    36: "Estou contando com você! 😭",
    40: "Quase lá! 😭😭😭😭",
    46: "Em direção ao topo! 👺"
  },
  dakuten: {
    5: "5 acertos!",
    10: "10 acertos, continue assim!",
    13: "Metade! 🥳",
    20: "Quase lá! 😭",
    25: "Em direção ao topo! 👺"
  },
  yoon: {
    5: "5 acertos!",
    10: "10 acertos, continue assim!",
    16: "Metade! Gambare! 🤩",
    24: "Faltam poucos! 🥶",
    33: "Em direção ao topo! 👺"
  }
};

function HitMessage({ score, level }) {
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (score === 0) {
      setMsg("");
      return;
    }

    // Se for hiragana ou katakana, usar 'base'
    const levelKey = ["hiragana", "katakana"].includes(level) ? "base" : level;

    const messages = messagesMap[levelKey] || messagesMap.base;
    const newMsg = messages[score];

    if (newMsg) setMsg(newMsg);
  }, [score, level]);

  if (!msg) return null;

  return (
    <div key={msg} className="hit-message show z-1">
      {msg}
    </div>
  );
}

export default HitMessage;
