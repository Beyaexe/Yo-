import "@/components/css/KatakanaPageCss/ScoreKatakana.css";

const Score = ({score, scoreLength}) => {

    return(
        <div id="scoreKatakana">{score}/{scoreLength}</div>
    )
}

export default Score;