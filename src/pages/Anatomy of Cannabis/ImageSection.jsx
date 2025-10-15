import React from "react";
import { Anatomy } from "../../assets/images/images";
// import AnatomyIconImage from "../../../assets/images/formulas/Anatomy.png";

const ImageSection = ({ icon, altText }) => {
  return (
    <div className="max-w-4xl mx-auto  mb-2 mt-6">
      <div className="max-w-4xl mx-auto">
        <img
          src={Anatomy}
          alt={altText}
          className="h-auto object-contain md:px-0 px-6"
        />
      </div>
    </div>
  );
};

export default ImageSection;
