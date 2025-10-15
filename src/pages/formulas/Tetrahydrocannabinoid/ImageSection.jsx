import React from "react";
import TetraIconImage from "../../../assets/images/formulas/Tetrahydrocannabinol.png";

const ImageSection = ({ icon, altText }) => {
  return (
    <div className="max-w-4xl mx-auto  sm:mb-4 mb-10 mt-10">
      <div className="max-w-4xl mx-auto">
        <img
          src={TetraIconImage}
          alt={altText}
          className="w-full h-auto object-contain md:px-0 px-6 "
        />
      </div>
    </div>
  );
};

export default ImageSection;
