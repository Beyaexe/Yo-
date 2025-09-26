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
import gameOverMusic from "./sounds/gameOverMusic.mp3"
import winMusic from "./sounds/win.mp3"
import { useBackgroundMusic } from './hooks/useBackgroundMusic';
import WinScreen from './components/WinScreen';
import GameOverScreen from './components/GameOverScreen';
import Nezuko from './components/Nezuko';
import NezukoHappy from './assets/img/nezukoHappy.png';
import NezukoSad from './assets/img/nezukoApprehensive.png';


function App() {

const [hiraganaState, setHiraganaState] = useState(sortHiragana(hiragana)); //Objeto do hiragana
const [score, setScore] = useState(0) //Score
const [nezuko, setNezuko] = useState (NezukoHappy)
const [musicAllowed, setMusicAllowed] = useState(false);
const currentMusic = score === 149 ? gameOverMusic : score === Object.keys(hiraganaState).length ? winMusic : music;

useEffect(() => {
  AOS.init({ duration: 750, once: true }); //Animação AOS
}, []);

  useEffect(() => { //Esse é pra musicar startar ao clique só
    const handleClick = () => setMusicAllowed(true);
    document.addEventListener("click", handleClick, { once: true });

    return () => document.removeEventListener("click", handleClick);
  }, []);
  useBackgroundMusic(currentMusic, musicAllowed);

  
  
    return (
      <div className="container-fluid h-100 d-flex flex-column align-items-center justify-content-center text-center">
        <BackgroundElements />
        {score === 5/*Object.keys(hiraganaState).length*/ ? (
          <WinScreen onRestart={() => resetGame(setScore, setHiraganaState)} score={score}/> // ganhou o game?
        ) : score === 149 ? (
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
