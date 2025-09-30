import "@/components/css/KatakanaPageCss/KatakanaPage.css"
import { useEffect, useState } from "react";
import Petals from "@/components/Petals"
import BackgroundElementsKatakana from "../components/KatakanaPage/BackgroundElementsKatakana";
import Katakana from "../components/KatakanaPage/Katakana";
import Choices from "../components/KatakanaPage/ChoicesKatakana";
import Score from "../components/KatakanaPage/ScoreKatakana";
import Timer from '../components/KatakanaPage/TimerKatakana';
import { katakana, katakanaDakuten, katakanaYoon, sortKatakana, selectChoice, resetGame } from "../gameKatakana";
import music from "../sounds/Jigokuraku.mp3"
import belzebinhoLaugh from "../sounds/belzebinhoLaugh.mp3"
import winMusic from "../sounds/win.mp3"
import { useBackgroundMusic } from '../hooks/useBackgroundMusic';
import WinScreenKatakana from '../components/KatakanaPage/WinScreenKatakana';
import GameOverScreenKatakana from '@/components/KatakanaPage/GameOverScreenKatakana';
import littleHornDefault from "@/assets/img/littleHorn.webp"
import littleHornAnger from "@/assets/img/littleHornAnger.webp";
import LittleHorn from "../components/KatakanaPage/LittleHorn";
import HitMessage from '../components/KatakanaPage/HitMessageKatakana';
import { useTimer } from '../hooks/useTimer';
import { useLocation } from "react-router-dom";
import { playSound, preloadBuffers, sounds } from "../hooks/playSound";



function KatakanaPage() {

/*Auxiliar para selecionar o nivel*/
const location = useLocation();
const levelData = location.state?.data || "katakana"; // default se não vier nada


const allSets = {
    katakana,
    dakuten: katakanaDakuten,
    yoon: katakanaYoon
};

const initialSet = allSets[levelData] ?? allSets.katakana;

const [katakanaState, setKatakanaState] = useState(sortKatakana(initialSet)); //Objeto do katakana
const [score, setScore] = useState(0) //Score
const [littleHorn, setlittleHorn] = useState (littleHornDefault)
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


useBackgroundMusic(music, musicAllowed, true);

const [endSoundPlayed, setEndSoundPlayed] = useState(false);

useEffect(() => {
  const total = Object.keys(katakanaState).length;

  if (!endSoundPlayed) {
    if (score === total) {
      playSound(winMusic, { overlap: true }); // vitória
      setEndSoundPlayed(true);
    } else if (elapsedTime >= MAX_TIME) {
      playSound(belzebinhoLaugh, { overlap: true }); // derrota
      setEndSoundPlayed(true);
    }
  }
}, [score, elapsedTime, katakanaState, endSoundPlayed, MAX_TIME]);


useEffect(() => { //Parar o timer
  if (score === Object.keys(katakanaState).length || elapsedTime === MAX_TIME) {
    stop(); 
  }
 
}, [score, katakanaState, elapsedTime, stop, MAX_TIME]);


    return (
      <div className="katakanaPage container-fluid h-100 d-flex flex-column align-items-center justify-content-center text-center">
        <BackgroundElementsKatakana />
        <HitMessage score={score} level={levelData} />
        <Petals />

        {score === Object.keys(katakanaState).length ? (
          <WinScreenKatakana onRestart={() => {resetGame(setScore, setKatakanaState, levelData); reset(); setEndSoundPlayed(false) }} score={score} recordTime={formatTime(elapsedTime)} scoreLength={Object.keys(allSets[levelData]).length}/> // ganhou o game?
        ) : elapsedTime >= MAX_TIME ? (
          <GameOverScreenKatakana onRestart={() => {resetGame(setScore, setKatakanaState, levelData); reset(); setEndSoundPlayed(false) }} score={score} scoreLength={Object.keys(allSets[levelData]).length}/> // perdeu o game?         
        ) : (
          <>
            <LittleHorn littleHorn={littleHorn} className="littleHornDefault"/>
            <Katakana katakanaState={katakanaState} />
            <Score score={score} scoreLength={Object.keys(initialSet).length} />
            {timerStarted ? <Timer time={formatTime(remainingTime)} /> : null}
            <Choices
              katakanaState={katakanaState}
              onChoiceClick={(choose) =>{
              if (!timerStarted) start();

              // if (!musicAllowed) setMusicAllowed(true);
              if (!musicAllowed) {
                 setMusicAllowed(true);
                    preloadBuffers([
                    belzebinhoLaugh,
                    winMusic,
                    // os ranges por nível, por exemplo:
                    ...Object.values(sounds.base) // estes são strings de src
                  ]);
                }
              selectChoice(choose, katakanaState, setKatakanaState, setScore, setlittleHorn, littleHornDefault, littleHornAnger, levelData)
              }}
            />
          </>
        )}
      </div>
    );
}
export default KatakanaPage;