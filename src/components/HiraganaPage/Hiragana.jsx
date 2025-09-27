import "@/components/css/HiraganaPageCss/Hiragana.css";

const Hiragana = ({ hiraganaState }) => {
    const current = Object.keys(hiraganaState).find(k => hiraganaState[k].selected); // Foi feito dessa maneira só pra reanimar todo hiragana novo que chegar na view. Uso ali junto do "key", igual do Choices.jsx

    return(
        <>
        <div key={current} id="selectedHiragana" data-aos="fade-left" data-aos-anchor="#example-anchor" data-aos-offset="500" data-aos-duration="200">
            {current}
        </div>
        </>
    )
}

export default Hiragana;

