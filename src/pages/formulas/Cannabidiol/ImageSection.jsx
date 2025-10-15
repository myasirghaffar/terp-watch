import React from "react";
import CannabidiolIconImage from "../../../assets/images/formulas/cannabidiol.png";

const ImageSection = ({ icon, altText }) => {
  return (
    <div className="max-w-4xl mx-auto  mb-2 mt-4">
      <div className="max-w-5xl mx-auto">
        <img
          src={CannabidiolIconImage}
          alt={altText}
          className="w-full h-auto object-contain md:px-0 px-6 "
        />
      </div>
    </div>
  );
};

export default ImageSection;
