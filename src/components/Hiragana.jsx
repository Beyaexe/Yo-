import "./Hiragana.css";

const Hiragana = ({ hiraganaState }) => {
    return(
        <>
        <div id="selectedHiragana">
            {Object.keys(hiraganaState).find(k => hiraganaState[k].selected)}
            </div>
        </>
    )
}

export default Hiragana;

