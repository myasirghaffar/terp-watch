import React from "react";
import FlowerImage from "../../assets/images/anatomyFlower.png";
const ImageSection = ({ icon, altText }) => {
  return (
    <div className="max-w-4xl mx-auto px-9 mb-14 bg-black mt-14">
      <div className="max-w-4xl mx-auto  mb-2">
        <div className="max-w-7xl mx-auto">
          <img
            src={FlowerImage}
            alt={altText}
            className="  object-contain mx-auto"
          />
        </div>
      </div>
    </div>
  );
};

export default ImageSection;
