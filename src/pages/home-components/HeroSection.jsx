import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../axios/axios";

const defaultDiscoverTerpenes = {
  heading: "Discover Terpenes Like Never Before",
  content: "Terpenes are the aromatic compounds that define each strain's unique scent, flavor, and effects. TerpWatch offers detailed descriptions of the most common and rare terpenes, helping you understand their role in shaping your experience—whether you're seeking relaxation, focus, or energy.",
  buttonText: "Discover Now",
  buttonLink: "/discover",
};

const HeroSection = () => {
  const navigate = useNavigate();
  const [discoverTerpenes, setDiscoverTerpenes] = useState(defaultDiscoverTerpenes);

  useEffect(() => {
    axiosInstance
      .get("discover-terpenes")
      .then((res) => {
        setDiscoverTerpenes({ ...defaultDiscoverTerpenes, ...res.data });
      })
      .catch(() => {
        setDiscoverTerpenes(defaultDiscoverTerpenes);
      });
  }, []);

  const handleDiscoverClick = () => {
    navigate(discoverTerpenes.buttonLink || "/discover");
  };

  return (
    <div className="pt-12">
      {" "}
      <div className="pt-14 pb-10 w-full bg-primary">
        <div className="w-full px-8 sm:px-6 container mx-auto ">
          <div className="max-w-none w-full text-center py-16 px-4 md:px-8">
            <h2 className="text-white md:text-4xl font-['Nunito_Sans'] font-extrabold text-4xl">
              {discoverTerpenes.heading}
            </h2>
            <p className="text-gray-200 mx-auto max-w-3xl mt-6 md:text-base font-['Montserrat'] font-normal text-sm">
              {discoverTerpenes.content}
            </p>
            <button 
              className="bg-secondary text-primary font-semibold py-3 px-6 rounded-full mt-6 hover:bg-yellow-500 transition"
              onClick={handleDiscoverClick}
            >
              {discoverTerpenes.buttonText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
