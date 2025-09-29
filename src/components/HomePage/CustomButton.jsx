
function CustomButton({ onClick, text, dataaos, dataaosduration, dataaosdelay, disabled, home }) {
  return (
    <>
      {home && <h1 data-aos="fade-left" data-aos-duration="400" data-aos-delay="900">Bem vindo(a) ao <span>Yo!</span></h1>}
      <button
        className={`custom-button py-3 rounded-4 shadow-sm text-decoration-none text-dark fw-semibold bg-white hover-scale ${disabled ? "disabled-link" : ""}`}
        data-aos={dataaos}
        data-aos-duration={dataaosduration}
        data-aos-delay={dataaosdelay}
        onClick={onClick}
      >
        {text}
      </button>
    </>
  );
}

export default CustomButton;