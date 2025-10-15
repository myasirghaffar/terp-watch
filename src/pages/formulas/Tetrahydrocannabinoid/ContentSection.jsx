import React from "react";

const ContentSection = ({ title, content }) => {
  const [firstPart, secondPart] = title.split(": ");

  return (
    <div className="max-w-4xl mx-auto px-7 mb-12 ">
      <h2 className="text-2xl md:text-2xl mb-4 font-nunito-sans font-bold text-primary">
        <span className=" text-primary font-nunito font-extrabold  sm:text-3xl">
          {firstPart}
        </span>
        <br />
        <span className="text-lg text-primary font-montserrat font-bold text-[17px] leading-none">
          {secondPart}
        </span>{" "}
      </h2>
      <p className="text-gray-custom text-md font-montserrat font-montserrat font-normal text-[17px]">
        {content}
      </p>
    </div>
  );
};

export default ContentSection;
