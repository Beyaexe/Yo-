
import {playSound} from "@/hooks/playSound.js"
import selectSound from "@/sounds/selectSound.mp3"

function CustomButton({ onClick, text, dataaos, dataaosduration, dataaosdelay, disabled, home }) {
   const handleClick = (e) => {
    // Toca o som
    if(!home ) playSound(selectSound);

    if (onClick) onClick(e);
  };

  return (
    <>
      {home && <h1 data-aos="fade-left" data-aos-duration="400" data-aos-delay="900">Bem vindo(a) ao <span>Yo!</span></h1>}
      <button
        className={`custom-button py-3 rounded-4 shadow-sm text-decoration-none text-dark fw-semibold bg-white hover-scale ${disabled ? "disabled-link" : ""}`}
        data-aos={dataaos}
        data-aos-duration={dataaosduration}
        data-aos-delay={dataaosdelay}
        onClick={handleClick}
      >
        {text}
      </button>
    </>
  );
}

export default CustomButton;