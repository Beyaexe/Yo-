import { useEffect, useRef, useState } from "react";
import petal1 from "@/assets/img/petal.webp";
import petal2 from "@/assets/img/petal2.webp";
import petal3 from "@/assets/img/petal3.webp";
import "@/components/css/HiraganaPageCss/Petals.css";

const images = [petal1, petal2, petal3];

const randomId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 9);

export default function Petals() {
  const [petals, setPetals] = useState([]);
  const intervalRef = useRef(null);

  // pré-load images)
  useEffect(() => {
    images.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    function createPetalObject() {
      // limit
      setPetals((prev) => {
        if (prev.length >= 20) return prev;

        const id = randomId();
        console.log("Nova pétala criada:", id);
        const image = images[Math.floor(Math.random() * images.length)];
        const left = Math.random() * 100; // vw
        const size = Math.random() * 4 + 4;
        const drift = Math.random() * 60 - 20; // vw
        const duration = Math.random() * 2 + 3; // s
        const rotation = Math.floor(Math.random() * 360); // deg
        const delay = 0; 

        const petal = {
          id,
          image,
          left,
          size,
          drift,
          duration,
          rotation,
          delay,
        };
        return [...prev, petal];
      });
    }

    intervalRef.current = setInterval(createPetalObject, 460);

    return () => {
      clearInterval(intervalRef.current);
    };
  }, []);

  // remove petal
  function handleAnimationEnd(id) {
    setPetals((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="petals-container" aria-hidden="true">
      {petals.map((p) => (
        <img
          key={p.id}
          src={p.image}
          className="petal"
          alt=""
      
          style={{
            left: `${p.left}%`,
            // width: `${p.size}vw`,
            width: `clamp(20px, ${p.size}vw, 30px)`,

            ["--drift"]: `${p.drift}vw`,
            ["--rot"]: `${p.rotation}deg`,
            ["--duration"]: `${p.duration}s`,
            animationDelay: `${p.delay}s`, 
          }}
          onAnimationEnd={() => handleAnimationEnd(p.id)}
        />
      ))}
    </div>
  );
}
