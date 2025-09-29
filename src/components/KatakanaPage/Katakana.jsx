import "@/components/css/KatakanaPageCss/Katakana.css";

const Katakana = ({ katakanaState }) => {
    const current = Object.keys(katakanaState).find(k => katakanaState[k].selected); // Foi feito dessa maneira só pra reanimar todo hiragana novo que chegar na view. Uso ali junto do "key", igual do Choices.jsx

    return(
        <>
        <div key={current} id="selectedKatakana" data-aos="fade-left" data-aos-anchor="#example-anchor" data-aos-offset="500" data-aos-duration="200">
            {current}
        </div>
        </>
    )
}

export default Katakana;

