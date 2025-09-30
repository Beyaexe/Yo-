import "@/components/css/HomePageCss/Home.css"
import HomeCloud from "../components/HomePage/HomeCloud";
import CustomButton from "../components/HomePage/CustomButton";
import LinkComponent from "../components/HomePage/LinkComponent";
import ArrowBack from "../components/HomePage/ArrowBack"
import {playSound} from "@/hooks/playSound.js"
import homeTaiko from "@/sounds/homeTaiko.mp3"
import homeBackground from "@/sounds/homeBackground.mp3"
import { useBackgroundMusic } from "../hooks/useBackgroundMusic";
import { useEffect, useState } from "react";

export default function Home({ selectedNivel, setSelectedNivel }) {

    const [musicAllowed, setMusicAllowed] = useState(false);
    useBackgroundMusic(homeBackground, musicAllowed, true);

    useEffect(() => {
      if (selectedNivel === "options") {
        setMusicAllowed(true); //Gambiarra para tocar novamente a música ao voltar de uma sessão de jogo
      }
    }, [selectedNivel]);


    const hiraganaOptions = [
      { text: "Hiragana", to: "/hiragana", data: "hiragana", time: 60000/*60 sec em MS*/ },
      { text: "Tenten e Maru", to: "/hiragana", data: "dakuten", time: 35000 },
      { text: "Yõon", to: "/hiragana", data: "yoon", time: 45000 },
    ];
    const katakanaOptions = [
      { text: "Katakana", to: "/katakana", data: "katakana", time: 60000 },
      { text: "Tenten e Maru", to: "/katakana", data: "dakuten", time: 35000 },
      { text: "Yõon", to: "/katakana", data: "yoon", time: 45000 }
    ];
  return (
    <>
      <div className="homePage d-flex flex-column align-items-center justify-content-center vh-100 text-center gap-2">
        <HomeCloud />

        {selectedNivel === 'home' ? ( //Home Jogar  
          <CustomButton
            text="Jogar!"
            onClick={() => {setSelectedNivel('options'); setMusicAllowed(true); playSound(homeTaiko)}}
            dataaos="flip-left"
            dataaosduration="700"
            dataaosdelay="400"
            home
          />   
        ) : selectedNivel === 'options' ? ( 
          //Opções
          <>
            <CustomButton
              text="Hiragana"
              onClick={() => setSelectedNivel('hiragana')}
              dataaos="flip-left"
              dataaosduration="700"
              dataaosdelay="400"
            />
            <CustomButton
              text="Katakana"
              onClick={() => setSelectedNivel('katakana')}
              dataaos="flip-left"
              dataaosduration="800"
              dataaosdelay="600"
            />
            <CustomButton
              text="Kanji"
              onClick={() => null}
              dataaos="flip-left"
              dataaosduration="900"
              dataaosdelay="800"
              disabled
            />
          </>
        
          //Sub Opções
        ) : selectedNivel === 'hiragana' ? (
          <>        
          <ArrowBack onClick={() => setSelectedNivel('options')}/>
          {hiraganaOptions.map((opt, i) => (
            <LinkComponent
              key={i}
              to={opt.to}
              text={opt.text}
              data={opt.data}
              time={opt.time}
              dataaos="flip-left"
              dataaosduration="700"
              dataaosdelay="400"
            />
          ))}
          <p className="subTitle" data-aos="fade-left" data-aos-duration="400">Qual você vai encarar?</p>
          </>  
          ) : selectedNivel === 'katakana' ? (
          <>        
          <ArrowBack onClick={() => setSelectedNivel('options')}/>
          {katakanaOptions.map((opt, i) => (
            <LinkComponent
              key={i}
              to={opt.to}
              data={opt.data}
              time={opt.time}
              text={opt.text}
              dataaos="flip-left"
              dataaosduration="700"
              dataaosdelay="400"
            />
          ))}
          <p className="subTitle" data-aos="fade-left" data-aos-duration="400">Qual você vai encarar?</p>
          </>  
         ) : selectedNivel === 'kanji' ? (  
          <>  
          </>
        ) : null}
      </div>
    </>
  );
}

