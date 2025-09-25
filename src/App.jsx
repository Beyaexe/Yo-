import './App.css'
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Petals from "./components/Petals"
import BackgroundElements from "./components/BackgroundElements";
import Hiragana from "./components/Hiragana";
import Choices from "./components/Choices";
import Score from "./components/Score";
import { hiragana, sortHiragana, selectChoice, resetGame } from "./game";
import music from "./sounds/music.mp3"
import { useBackgroundMusic } from './hooks/useBackgroundMusic';
import WinScreen from './components/WinScreen';
import GameOverScreen from './components/GameOverScreen';
import Nezuko from './components/Nezuko';
import NezukoHappy from './assets/img/nezukoHappy.png';
import NezukoSad from './assets/img/nezukoApprehensive.png';

function App() {

const [hiraganaState, setHiraganaState] = useState(sortHiragana(hiragana)); //Objeto do hiragana
const [score, setScore] = useState(0) //Score
const [musicAllowed, setMusicAllowed] = useState(false); //Música
const [nezuko, setNezuko] = useState (NezukoHappy)

  useEffect(() => {
    AOS.init({ duration: 750, once: true });

    const handleClick = () => setMusicAllowed(true);
    document.addEventListener("click", handleClick, { once: true });

    return () => document.removeEventListener("click", handleClick);
  }, []);
  useBackgroundMusic(music, musicAllowed);

  
    return (
      <div className="container-fluid h-100 d-flex flex-column align-items-center justify-content-center text-center">
        <BackgroundElements />
        {/* Object.keys(hiraganaState).length */}
        {score === Object.keys(hiraganaState).length ? (
          <WinScreen onRestart={() => resetGame(setScore, setHiraganaState)} score={score}/> // ganhou o game?
        ) : score === 1 ? (
          <GameOverScreen onRestart={() => resetGame(setScore, setHiraganaState)} score={score}/> // perdeu o game?
        ) : (
          <>
            <Petals />
            <Nezuko nezuko={nezuko} className="nezukoDefault"/>
            <Hiragana hiraganaState={hiraganaState} />
            <Score score={score} />
            <Choices
              hiraganaState={hiraganaState}
              onChoiceClick={(choose) =>
              selectChoice(choose, hiraganaState, setHiraganaState, setScore, setNezuko, NezukoHappy, NezukoSad)
              }
            />
          </>
        )}
      </div>
    );


}

export default App
