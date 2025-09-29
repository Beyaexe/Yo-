import arrowIcon from '@/assets/icon/arrow-left.svg';
import {playSound} from "@/hooks/playSound.js"
import selectSound from "@/sounds/selectSound.mp3"

function ArrowBack ({onClick}) {

    const handleClick = (e) => {
    // Toca o som
    playSound(selectSound);

    if (onClick) onClick(e);
  };

    return(
        <img src={arrowIcon} 
        alt="Voltar" 
        className='arrowBack'
         data-aos="fade-left"
        data-aos-duration="400"
        onClick={handleClick}/>
    )
}

export default ArrowBack;