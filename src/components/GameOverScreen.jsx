import "../components/css/finalScreen.css"
import Nezuko from "./Nezuko";
import NezukoGameOver from "../assets/img/nezukoCry.png";
import Score from "./Score";
import gameOverMusic from "../sounds/gameOverMusic.mp3"
import { useBackgroundMusic } from '../hooks/useBackgroundMusic';


function GameOverScreen ({ onRestart, score }){
    useBackgroundMusic(gameOverMusic)
    return(
    <div className="container-fluid h-100 d-flex flex-column align-items-center justify-content-center text-center">
        <Nezuko nezuko={NezukoGameOver} className="nezukoGameOver"/>
        <div className="d-flex align-items-center gap-2"> 
            <strong className="score">Score:</strong> 
            <span className="finalScore"><Score score={score}/></span> 
        </div>

        <button className="restartBtn" onClick={onRestart}>Incendeie o seu coração! Enxugue as lágrimas e siga em frente.</button>
    </div>
    )
}

export default GameOverScreen;