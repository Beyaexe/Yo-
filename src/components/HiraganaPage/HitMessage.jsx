import { useEffect, useState } from "react";

function HitMessage({ score }) {
  const [msg, setMsg] = useState("");
    
  const messagesMap = {
    5: "5 acertos!",
    10: "10 acertos, continue assim!",
    15: "15! Quem é você? 🧐",
    23: "Metade?! Gambateee!! 🤩",
    30: "Faltam 16! 🥶",
    36: "Estou contando com você! 😭",
    40: "6 😭😭😭😭",
    46: "Em direção ao topo! 👺"
  };

  useEffect(() => {
    const newMsg = messagesMap[score];
    if (newMsg) setMsg(newMsg);
  }, [score]);

  if (!msg) return null;

  return (
    <div key={msg} className="hit-message show">
      {msg}
    </div>
  );
}

export default HitMessage;
