import hero01 from "../../assets/images/hero01.png";
import heronew from "../../assets/images/terpenes-wheel-square.png";
import Navbar from "../../core/components/Navbar";
import { Phone, Check } from "lucide-react";
import bgShadow from "../../assets/images/bg2.png";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../axios/axios";
import { useEffect, useState } from "react";

const defaultHero = {
  mainHeading: "Welcome to TerpWatch – Your Guide to Florida's Finest Flower",
  mainContent:
    "At TerpWatch, we're passionate about empowering you to make informed choices about your cannabis experience. As Florida's premier online aggregator, we provide a comprehensive platform to explore the terpene profiles and cannabinoid content of flower from dispensaries across the state.",
  buttonText: "Dispensary List",
  // buttonLink: "/user-dispensary/686555c9fda286ec03",
  buttonLink: "/dispensaries",
  rightHeading: "Bisabolol",
  rightDescription: "Bisabolol is a naturally occurring terpene found in a variety of plants, renowned for its distinct aroma and potential therapeutic properties.",
  points: [
    { text: "Sativa-Dominant", point: 1 },
    { text: "THC 110.0-160.0mg/g", point: 2 },
    { text: "Terp % 0.0-1.0mg/g", point: 3 },
  ],
};

const MainHeader = () => {
  const navigate = useNavigate();
  const [hero, setHero] = useState(defaultHero);

  useEffect(() => {
    axiosInstance
      .get("hero-section")
      .then((res) => {
        setHero({ ...defaultHero, ...res.data });
      })
      .catch(() => {
        setHero(defaultHero);
      });
  }, []);

  const handleQuery = () => {
    navigate("/dispensaries");
  };

  return (
    <>
      <Navbar bgTransparent={true} />
     {/* Hero Section with Navbar */}
      <div className="conatiner  relative  grid grid-cols-1 lg:grid-cols-2">
        {/* Left Column */}
        <div className="bg-neutral-custom relative py-28 md:pt-32 lg:pt-56  ">
          {/* Navbar */}

          {/* Left Column Content */}
          <div className="max-w-3xl m-auto md:px-8 lg:px-20 flex flex-col justify-center h-full mx-8 md:ml-10">
            <h1 className="text-primary mb-6 leading-tight w-[100%] font-nunito-sans text-[2rem] sm:text-[2.8rem] font-[900]  ">
              {hero.mainHeading}
            </h1>
            <p className="text-gray-light mb-8 max-w-xl font-montserrat font-normal text-[17px]">
              {hero.mainContent}
            </p>
            <button
              className="bg-secondary text-primary  px-6 py-3 rounded-full hover:bg-secondary-light w-fit font-nunito font-bold text-lg mb-12"
              onClick={handleQuery}
            >
              {hero.buttonText}
            </button>
            {/* <div className="md:mt-12">
              <p className="text-gray-custom mb-8 max-w-xs font-montserrat font-semibold">
                Our support team is available 24/7 to resolve any product
                issues.
              </p>
            </div> */}
          </div>
        </div>

        {/* Right Column */}
        <div className="bg-primary relative py-28 lg:pt-56">
          <div className="flex flex-row items-center px-10 sm:px-8 md:hidden">
            {/* <div className="w-4/5">
              <img src={hero01} alt="Cannabis" className="w-auto" />
            </div> */}

            {/* Right Section: Text */}
            <div className=" text-white">
              {/* <h2 className="text-xl font-nunito font-extrabold">{hero.rightHeading}</h2>
              <p className="text-white/80 text-sm font-montserrat mb-2">
                {hero.rightDescription}
              </p>
              <div className="space-y-4">
                {hero.points.map((pt, idx) => (
                  <div key={idx} className="flex items-center justify-between pb-2 pr-1">
                    <div className="flex items-center gap-1">
                      <div className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-white font-montserrat font-medium text-sm">
                        {pt.text}
                      </span>
                    </div>
                  </div>
                ))}
              </div> */}
              <img src={heronew} alt="Cannabis" className="object-contain h-full w-auto" />
            </div>
          </div>

          {/* Desktop View: Original Layout */}
          <div className="hidden md:flex flex-col justify-center h-full text-white max-w-lg m-auto">
            {/* <h2 className="text-3xl mb-4 font-nunito font-extrabold text-[36px]">
              {hero.rightHeading}
            </h2>
            <p className="text-white/80 mb-8 max-w-xs font-montserrat font-normal text-[17px]">
              {hero.rightDescription}
            </p>
            <div className="space-y-4">
              {hero.points.map((pt, idx) => (
                <div key={idx} className="flex items-center justify-between pb-2 pr-1">
                  <div className="flex items-center gap-1">
                    <div className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-white font-montserrat font-semibold">
                      {pt.text}
                    </span>
                  </div>
                  <span className="text-gray-light hover:text-white font-nunito font-bold text-[16px]">
                    {pt.point < 10 ? `0${pt.point}` : pt.point}
                  </span>
                </div>
              ))}
            </div> */}
            <img src={heronew} alt="Cannabis" className="object-contain h-full w-auto" />
          </div>
        </div>

        {/* Centered Image */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[2]">
          {/* <img
            src={hero01}
            alt="Cannabis"
            className="w-full object-cover rounded-2xl hidden lg:block"
          /> */}
          <img
            src={bgShadow}
            alt="Cannabis"
            className="absolute top-0 w-full h-[500px] left-[-100px] hidden  lg:block"
          />
        </div>
      </div>
    </>
  );
};

export default MainHeader;
