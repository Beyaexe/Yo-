import "@/components/css/HiraganaPageCss/finalScreen.css"
import Nezuko from "./Nezuko";
import NezukoWin from "@/assets/img/nezukoWin.webp";
import Score from "./Score";

function WinScreen ({ onRestart, score, recordTime, scoreLength}){
    console.log(recordTime)
    return(
    <div className="container-fluid h-100 d-flex flex-column align-items-center justify-content-center text-center">
        <Nezuko nezuko={NezukoWin} className="nezukoWin"/>
        <div className="d-flex align-items-center gap-2"> 
            <strong className="score">Score:</strong> 
            <span className="finalScore"><Score score={score} scoreLength={scoreLength}/></span> 
        </div>
        <div className="timer">Tempo recorde: <span>{recordTime}s</span></div>
        <button className="restartBtn" onClick={onRestart}>Estamos orgulhosos de você! Incendeie o seu coração novamente!</button>
    </div>
    )
}

export default WinScreen;