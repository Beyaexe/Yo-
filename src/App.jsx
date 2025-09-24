import './App.css'
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Petals from "./components/Petals"
import BackgroundElements from "./components/BackgroundElements";
import Hiragana from "./components/Hiragana";
import Choices from "./components/Choices";
import Score from "./components/Score";
import { hiragana, sortHiragana, selectChoice } from "./game";

function App() {
const [hiraganaState, setHiraganaState] = useState(sortHiragana(hiragana)); //Objeto do hiragana
const [score, setScore] = useState(0) //Score

   useEffect(() => {
    AOS.init({
      duration: 500,
      once: true,
    });
  }, []);
  
  return (
    <div className="container-fluid h-100 d-flex flex-column align-items-center justify-content-center text-center">
      <Petals/>
      <BackgroundElements/>
      <Hiragana hiraganaState={hiraganaState}/>
      <Score score={score}/>
      <Choices hiraganaState={hiraganaState} onChoiceClick={(choose) => selectChoice(choose, hiraganaState, setHiraganaState, setScore)}
/>

    </div>
  )
}

export default App
