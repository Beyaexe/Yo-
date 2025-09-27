import "@/components/css/HiraganaPageCss/Nezuko.css";



const Nezuko = ({ nezuko, className }) => {
  return (
    <div
      className={className}
      data-aos="fade-left"
      data-aos-offset="100"
      data-aos-duration="500"
    >
      <img src={nezuko} alt="nezuko-chan" />
    </div>
  );
};

export default Nezuko;
