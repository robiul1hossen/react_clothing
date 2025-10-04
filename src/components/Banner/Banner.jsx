import heroImg from "../../assets/hero_img.png";
import BestSeller from "../BestSeller/BestSeller";
import LatestCollection from "../LatestCollection/LatestCollection";

const Banner = () => {
  return (
    <>
      <div className="flex flex-col md:flex-row items-center border border-slate-300 mt-8">
        <div className="flex justify-center items-center w-full h-full">
          <div>
            <div className="text-[#414141] font-medium text-lg flex items-center gap-2 ">
              <span>
                <hr className="w-10 border-t-2" />
              </span>
              <span className="text-[#414141]">our bestsellers</span>
            </div>
            <h2 className="text-3xl md:text-6xl font-[Prata]">
              Latest Arrivals
            </h2>
            <div className="text-[#414141] font-medium text-lg flex items-center gap-2 ">
              <span className="text-[#414141]">our bestsellers</span>
              <span>
                <hr className="w-10 border-t-2" />
              </span>
            </div>
          </div>
        </div>
        <div className="w-full">
          <img src={heroImg} alt="" />
        </div>
      </div>
      <LatestCollection />
      <BestSeller />
    </>
  );
};

export default Banner;
