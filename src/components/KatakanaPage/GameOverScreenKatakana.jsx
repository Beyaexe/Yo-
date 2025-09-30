import "@/components/css/HiraganaPageCss/finalScreenKatakana.css"
import Nezuko from "../HiraganaPage/Nezuko"
import NezukoGameOver from "../../assets/img/nezukoCry.webp"; 
import Score from "@/components/KatakanaPage/ScoreKatakana";


function GameOverScreen ({ onRestart, score, scoreLength}){
    return(
    <div className="container-fluid h-100 d-flex flex-column align-items-center justify-content-center text-center">
        <Nezuko nezuko={NezukoGameOver} className="nezukoGameOver"/>
        <div className="d-flex align-items-center gap-2"> 
            <strong className="score">Score:</strong> 
            <span className="finalScore"><Score score={score} scoreLength={scoreLength}/></span> 
        </div>

        <button className="restartBtn" onClick={onRestart}>Incendeie o seu coração! Enxugue as lágrimas e siga em frente.</button>
    </div>
    )
}

export default GameOverScreen;