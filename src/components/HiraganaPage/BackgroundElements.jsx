import sun from "@/assets/img/sun.webp";
import cloud from "@/assets/img/cloud.webp";
import cloud2 from "@/assets/img/cloud2.webp";
import "@/components/css/HiraganaPageCss/BackgroundElements.css"

const BackgroundElements = () => {
  return (
    <>
        <div
        id="sun"
        data-aos="fade-left"
        data-aos-offset="500"
        data-aos-duration="500"
      >
        <img src={sun} alt="sun background" />
      </div>

      <div
        id="cloud"
        data-aos="fade-left"
        data-aos-offset="200"
        data-aos-anchor-placement="top-bottom"
      >
        <img src={cloud} alt="cloud background" />
      </div>

      <div
        id="cloud2"
        data-aos="fade-right"
        data-aos-offset="200"
        data-aos-duration="500"
      >
        <img src={cloud2} alt="cloud background" />
      </div>

    </>
  );
};

export default BackgroundElements;
