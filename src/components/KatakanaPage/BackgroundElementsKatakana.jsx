import birds from "@/assets/img/birds.webp";
import tree from "@/assets/img/tree.webp";
import tree2 from "@/assets/img/tree2.webp";
import stick from "@/assets/img/stick.webp";
import stick2 from "@/assets/img/stick2.webp";
import moon from "@/assets/img/moon.webp"
import "@/components/css/KatakanaPageCss/BackgroundElementsKatakana.css"


const BackgroundElements = () => {


  return (
    <>
      <div 
        id="moon"
      >
        <img src={moon} alt="moon background" />
      </div>

      <div
        id="birds"
        data-aos="zoom-in-left"
        data-aos-offset="200"
        data-aos-duration="1000"
      >
        <img src={birds} alt="birds background" />
      </div>

      <div
        id="stick"
        data-aos="fade-left"
        data-aos-offset="200"
        data-aos-anchor-placement="top-bottom"
      >
        <img src={stick} alt="stick1 background" />
      </div>

      <div
        id="stick2"
        data-aos="fade-right"
        data-aos-offset="200"
        data-aos-anchor-placement="top-bottom"
      >
        <img src={stick2} alt="stick2 background" />
      </div>

      <div
        id="tree"
        data-aos="fade-right"
        data-aos-offset={window.innerWidth < 768 ? "0" : "200"}
        data-aos-duration="500"
      >
        <img src={tree} alt="tree background" />
      </div>

      <div
        id="tree2"
        data-aos="fade-left"
        data-aos-offset={window.innerWidth < 768 ? "0" : "200"}
        data-aos-duration="500"
      >
        <img src={tree2} alt="tree background" />
      </div>

    </>
  );
};

export default BackgroundElements;
