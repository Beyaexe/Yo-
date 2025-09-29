import "@/components/css/HiraganaPageCss/Score.css";

const Score = ({score, scoreLength}) => {

    return(
        <div id="score">{score}/{scoreLength}</div>
    )
}

export default Score;