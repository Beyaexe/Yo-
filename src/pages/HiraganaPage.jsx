import "@/components/css/HiraganaPageCss/HiraganaPage.css"
import { useEffect, useState } from "react";
import Petals from "../components/HiraganaPage/Petals"
import BackgroundElements from "../components/HiraganaPage/BackgroundElements";
import Hiragana from "../components/HiraganaPage/Hiragana";
import Choices from "../components/HiraganaPage/Choices";
import Score from "../components/HiraganaPage/Score";
import Timer from '../components/HiraganaPage/Timer';
import { hiragana, hiraganaDakuten, hiraganaYoon, sortHiragana, selectChoice, resetGame } from "../gameHiragana";
import music from "../sounds/music.mp3"
import gameOverMusic from "../sounds/gameOverMusic.mp3"
import winMusic from "../sounds/win.mp3"
import { useBackgroundMusic } from '../hooks/useBackgroundMusic';
import WinScreen from '../components/HiraganaPage/WinScreen';
import GameOverScreen from '../components/HiraganaPage/GameOverScreen';
import Nezuko from "../components/HiraganaPage/Nezuko"
import NezukoHappy from '../assets/img/nezukoHappy.webp';
import NezukoSad from '../assets/img/nezukoApprehensive.webp';
import HitMessage from '../components/HiraganaPage/HitMessage';
import { useTimer } from '../hooks/useTimer';
import { useLocation } from "react-router-dom";



function HiraganaPage() {

/*Auxiliar para selecionar o nivel*/
const location = useLocation();
const levelData = location.state?.data || "hiragana"; // default se não vier nada

const allSets = {
    hiragana,
    dakuten: hiraganaDakuten,
    yoon: hiraganaYoon
};

const initialSet = allSets[levelData] || allSets.hiragana;
const [hiraganaState, setHiraganaState] = useState(sortHiragana(initialSet)); //Objeto do hiragana
const [score, setScore] = useState(0) //Score
const [nezuko, setNezuko] = useState (NezukoHappy)
const MAX_TIME = location.state?.time // Está definido em Home, cada nivel tem o seu tempo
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

useBackgroundMusic(currentMusic, musicAllowed);

useEffect(() => { //Parar o timer
  if (score === Object.keys(hiraganaState).length || elapsedTime === MAX_TIME) {
    stop(); 
  }
 
}, [score, hiraganaState, elapsedTime, stop, MAX_TIME]);


    return (
      <div className="hiraganaPage container-fluid h-100 d-flex flex-column align-items-center justify-content-center text-center">
        <BackgroundElements />
        {score === Object.keys(hiraganaState).length || elapsedTime >= MAX_TIME ? null : (<HitMessage score={score} />)}
        
        {score === Object.keys(hiraganaState).length ? (
          <WinScreen onRestart={() => {resetGame(setScore, setHiraganaState, levelData); reset()}} score={score} recordTime={formatTime(elapsedTime)} scoreLength={Object.keys(allSets[levelData]).length}/> // ganhou o game?
        ) : elapsedTime >= MAX_TIME ? (
          <GameOverScreen onRestart={() => {resetGame(setScore, setHiraganaState, levelData); reset() }} score={score} scoreLength={Object.keys(allSets[levelData]).length}/> // perdeu o game?         
        ) : (
          <>
            <Petals />
            <Nezuko nezuko={nezuko} className="nezukoDefault"/>
            <Hiragana hiraganaState={hiraganaState} />
            <Score score={score} scoreLength={Object.keys(initialSet).length} />
            {timerStarted ? <Timer time={formatTime(remainingTime)} /> : null}
            <Choices
              hiraganaState={hiraganaState}
              onChoiceClick={(choose) =>{
              if (!timerStarted) start();

              if (!musicAllowed) setMusicAllowed(true);
              selectChoice(choose, hiraganaState, setHiraganaState, setScore, setNezuko, NezukoHappy, NezukoSad, levelData)
              }}
            />
          </>
        )}
      </div>
    );
}
export default HiraganaPage;