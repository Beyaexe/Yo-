import "./Hiragana.css";
import { hiragana, sortHiragana } from "../game";
import { useState } from "react";


const Hiragana = () => {

    const [selectedHiragana, setSelectedHiragana] = useState(sortHiragana(hiragana))

    return(
        <>
        <div id="selectedHiragana">{selectedHiragana}</div>
        </>
    )
}

export default Hiragana;

