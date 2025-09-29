import "@/components/css/KatakanaPageCss/KatakanaPage.css"
import { useEffect, useState } from "react";
import Petals from "../components/HiraganaPage/Petals"
import BackgroundElementsKatakana from "../components/KatakanaPage/BackgroundElementsKatakana";
import Katakana from "../components/KatakanaPage/Katakana";
import Choices from "../components/HiraganaPage/Choices";
import Score from "../components/HiraganaPage/Score";
import Timer from '../components/HiraganaPage/Timer';
import { katakana, katakanaDakuten, katakanaYoon, sortKatakana, selectChoice, resetGame } from "../gameKatakana";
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



function KatakanaPage() {

/*Auxiliar para selecionar o nivel*/
const location = useLocation();
const levelData = location.state?.data || "katakana"; // default se não vier nada

console.log("Location:", location);
console.log("Location.state:", location.state);
console.log("levelData:", levelData);

const allSets = {
    katakana,
    dakuten: katakanaDakuten,
    yoon: katakanaYoon
};

// const initialSet = allSets[levelData] || allSets.katakana;
const initialSet = allSets[levelData] ?? allSets.katakana;

const [katakanaState, setKatakanaState] = useState(sortKatakana(initialSet)); //Objeto do katakana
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

const currentMusic = elapsedTime >= MAX_TIME ? gameOverMusic: score === Object.keys(katakanaState).length ? winMusic: music;

useBackgroundMusic(currentMusic, musicAllowed);

useEffect(() => { //Parar o timer
  if (score === Object.keys(katakanaState).length || elapsedTime === MAX_TIME) {
    stop(); 
  }
 
}, [score, katakanaState, elapsedTime, stop, MAX_TIME]);


    return (
      <div className="katakanaPage container-fluid h-100 d-flex flex-column align-items-center justify-content-center text-center">
        <BackgroundElementsKatakana />
        <HitMessage score={score} level={levelData} />
        
        {score === Object.keys(katakanaState).length ? (
          <WinScreen onRestart={() => {resetGame(setScore, setKatakanaState, levelData); reset()}} score={score} recordTime={formatTime(elapsedTime)} scoreLength={Object.keys(allSets[levelData]).length}/> // ganhou o game?
        ) : elapsedTime >= MAX_TIME ? (
          <GameOverScreen onRestart={() => {resetGame(setScore, setKatakanaState, levelData); reset() }} score={score} scoreLength={Object.keys(allSets[levelData]).length}/> // perdeu o game?         
        ) : (
          <>
            <Petals />
            <Nezuko nezuko={nezuko} className="nezukoDefault"/>
            <Katakana katakanaState={katakanaState} />
            <Score score={score} scoreLength={Object.keys(initialSet).length} />
            {timerStarted ? <Timer time={formatTime(remainingTime)} /> : null}
            <Choices
              katakanaState={katakanaState}
              onChoiceClick={(choose) =>{
              if (!timerStarted) start();

              if (!musicAllowed) setMusicAllowed(true);
              selectChoice(choose, katakanaState, setKatakanaState, setScore, setNezuko, NezukoHappy, NezukoSad, levelData)
              }}
            />
          </>
        )}
      </div>
    );
}
export default KatakanaPage;