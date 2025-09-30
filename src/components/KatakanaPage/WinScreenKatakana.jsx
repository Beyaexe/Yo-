import "@/components/css/KatakanaPageCss/finalScreenKatakana.css"
import LittleHorn from "./LittleHorn";
import LittleHornCry from "@/assets/img/littleHornCry.webp"
import Score from "@/components/KatakanaPage/ScoreKatakana";

function WinScreen ({ onRestart, score, recordTime, scoreLength}){
    return(
    <div className="container-fluid h-100 d-flex flex-column align-items-center justify-content-center text-center">
        <LittleHorn littleHorn={LittleHornCry} className="littleHornWin"/>
        <div className="d-flex align-items-center gap-2"> 
            <strong className="score">Score:</strong> 
            <span className="finalScoreKatakana"><Score score={score} scoreLength={scoreLength}/></span> 
        </div>
        <div className="timerKatakana">Tempo recorde: <span>{recordTime}s</span></div>
        <button className="restartBtnKatakana" onClick={onRestart}>Maltrate-o! Faça-o chorar mais e mais!</button>
    </div>
    )
}

export default WinScreen;