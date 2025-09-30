import birds from "@/assets/img/birds.webp";
import tree from "@/assets/img/tree.webp";
import stick from "@/assets/img/stick.webp";
import moon from "@/assets/img/moon.webp"
import "@/components/css/KatakanaPageCss/BackgroundElementsKatakana.css"


const BackgroundElements = () => {


  return (
    <>
      <div 
        id="moon"
        data-aos="fade-up"
        data-aos-offset="500"
        data-aos-duration="500"
      >
        <img src={moon} alt="moon background" />
      </div>

      <div
        id="birds"
        data-aos="fade-up"
        data-aos-offset="200"
        data-aos-duration="500"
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
        <img src={stick} alt="stick2 background" />
      </div>

      <div
        id="tree"
        data-aos="fade-right"
        data-aos-offset="200"
        data-aos-duration="500"
      >
        <img src={tree} alt="tree background" />
      </div>

      <div
        id="tree2"
        data-aos="fade-right"
        data-aos-offset="200"
        data-aos-duration="500"
      >
        <img src={tree} alt="tree background" />
      </div>

    </>
  );
};

export default BackgroundElements;
