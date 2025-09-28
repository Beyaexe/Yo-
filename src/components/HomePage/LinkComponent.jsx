import { Link } from "react-router-dom";

const LinkComponent = ({ to, dataaos, dataaosduration, dataaosdelay, text, disabled }) => {
  return (
    <Link
      to={disabled ? "#" : to}
      className="custom-button py-3 rounded-4 text-decoration-none text-dark fw-semibold bg-white"
      data-aos={dataaos}
      data-aos-duration={dataaosduration}
      data-aos-delay={dataaosdelay}
      onClick={e => disabled && e.preventDefault()}
    >
      {text}
    </Link>
  );
};

export default LinkComponent;
