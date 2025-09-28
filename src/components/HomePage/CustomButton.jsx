
function CustomButton ({onClick, text, dataaos, dataaosduration, dataaosdelay, disabled}) {

    return(
        <button 
            className={`custom-button py-3 rounded-4 shadow-sm text-decoration-none text-dark fw-semibold bg-white hover-scale ${disabled ? "disabled-link" : ""}`}
            data-aos={dataaos}
            data-aos-duration={dataaosduration}
            data-aos-delay={dataaosdelay}
            onClick={onClick}
            >
            {text}
        </button>
    )
}

export default CustomButton;