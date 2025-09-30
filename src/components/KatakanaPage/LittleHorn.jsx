import "@/components/css/KatakanaPageCss/LittleHorn.css";



const LittleHorn = ({ littleHorn, className }) => {
  return (
    <div
      className={className}
      data-aos="fade-left"
      data-aos-offset="100"
      data-aos-duration="500"
    >
      <img src={littleHorn} alt="Belzebinho"/>
    </div>
  );
};

export default LittleHorn;
