import "@/components/css/HiraganaPageCss/HiraganaPage.css"
import { useEffect, useState } from "react";
import Petals from "../components/HiraganaPage/Petals"
import BackgroundElements from "../components/HiraganaPage/BackgroundElements";
import Hiragana from "../components/HiraganaPage/Hiragana";
import Choices from "../components/HiraganaPage/Choices";
import Score from "../components/HiraganaPage/Score";
import Timer from '../components/HiraganaPage/Timer';
import { hiragana, sortHiragana, selectChoice, resetGame } from "../gameHiragana";
import music from "../sounds/music.mp3"
import gameOverMusic from "../sounds/gameOverMusic.mp3"
import winMusic from "../sounds/win.mp3"
import { useBackgroundMusic } from '../hooks/useBackgroundMusic';
import WinScreen from '../components/HiraganaPage/WinScreen';
import GameOverScreen from '../components/HiraganaPage/GameOverScreen';
import Nezuko from "../components/HiraganaPage/Nezuko"
import NezukoHappy from '../assets/img/nezukoHappy.png';
import NezukoSad from '../assets/img/nezukoApprehensive.png';
import HitMessage from '../components/HiraganaPage/HitMessage';
import { useTimer } from '../hooks/useTimer';


function HiraganaPage() {


const [hiraganaState, setHiraganaState] = useState(sortHiragana(hiragana)); //Objeto do hiragana
const [score, setScore] = useState(0) //Score
const [nezuko, setNezuko] = useState (NezukoHappy)
const MAX_TIME = 60000; // 60 segundos em ms
const [musicAllowed, setMusicAllowed] = useState(false);
const {
  elapsedTime,
  remainingTime,
  start,
  stop,
  reset,
  formatTime,
  timerStarted
} = useTimer(MAX_TIME);

const currentMusic = elapsedTime >= MAX_TIME ? gameOverMusic: score === Object.keys(hiraganaState).length ? winMusic: music;


///

// useEffect(() => { //Esse é pra musica startar ao clique só
//   if (musicAllowed) return

//   const handleClick = () => setMusicAllowed(true);
//   document.addEventListener("click", handleClick, { once: true });

//   return () => document.removeEventListener("click", handleClick);
// }, [musicAllowed]);
useBackgroundMusic(currentMusic, musicAllowed);

useEffect(() => { //Parar o timer
  if (score === Object.keys(hiraganaState).length || elapsedTime === MAX_TIME) {
    stop(); 
  }
 
}, [score, hiraganaState, elapsedTime, stop]);


    return (
      <div className="hiraganaPage container-fluid h-100 d-flex flex-column align-items-center justify-content-center text-center">
        <BackgroundElements />
        {score === Object.keys(hiraganaState).length || elapsedTime >= MAX_TIME ? null : (<HitMessage score={score} />)}
        
        {score === Object.keys(hiraganaState).length ? (
          <WinScreen onRestart={() => {resetGame(setScore, setHiraganaState); reset()}} score={score} recordTime={formatTime(elapsedTime)}/> // ganhou o game?
        ) : elapsedTime >= MAX_TIME ? (
          <GameOverScreen onRestart={() => {resetGame(setScore, setHiraganaState); reset() }} score={score}/> // perdeu o game?         
        ) : (
          <>
            <Petals />
            <Nezuko nezuko={nezuko} className="nezukoDefault"/>
            <Hiragana hiraganaState={hiraganaState} />
            <Score score={score} />
            {timerStarted ? <Timer time={formatTime(remainingTime)} /> : null}
            <Choices
              hiraganaState={hiraganaState}
              onChoiceClick={(choose) =>{
              if (!timerStarted) start();

              if (!musicAllowed) setMusicAllowed(true);
              selectChoice(choose, hiraganaState, setHiraganaState, setScore, setNezuko, NezukoHappy, NezukoSad)
              }}
            />
          </>
        )}
      </div>
    );
}
export default HiraganaPage;