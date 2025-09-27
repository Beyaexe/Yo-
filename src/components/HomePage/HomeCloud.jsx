import homeCloud from "@/assets/img/homeCloud.png";
import homeCloud2 from "@/assets/img/homeCloud2.png";
import { useEffect } from "react";
import AOS from "aos";

const HomeCloud = () => {

 useEffect(() => {
    AOS.refresh(); // força o AOS a recalcular elementos recém-renderizados
  }, []);

  return (
    <>
    <div
      className="homeCloud"
      data-aos="fade-down-left"
      data-aos-duration="1500"
    >
      <img src={homeCloud}  alt="cloud" />
    </div>
    <div
      className="homeCloud2"
      data-aos="fade-up-right"
      data-aos-duration="1500"
    >
      <img src={homeCloud2}  alt="cloud" />
    </div>
    </>
  );
};

export default HomeCloud;
