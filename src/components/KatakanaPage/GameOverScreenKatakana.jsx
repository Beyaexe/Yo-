import "@/components/css/KatakanaPageCss/finalScreenKatakana.css"
import LittleHorn from "./LittleHorn";
import littleHornHappy from "@/assets/img/littleHornHappy.webp"
import Score from "@/components/KatakanaPage/ScoreKatakana";


function GameOverScreen ({ onRestart, score, scoreLength}){
    return(
    <div className="container-fluid h-100 d-flex flex-column align-items-center justify-content-center text-center">
        <LittleHorn littleHorn={littleHornHappy} className="littleHornGameOver"/>
        <div className="d-flex align-items-center gap-2"> 
            <strong className="score">Score:</strong> 
            <span className="finalScoreKatakana"><Score score={score} scoreLength={scoreLength}/></span> 
        </div>

        <button className="restartBtnKatakana" onClick={onRestart}>Você... Você não pode perder para o Belzebinho... Levante-se!</button>
    </div>
    )
}

export default GameOverScreen;