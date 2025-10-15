import React from "react";

const SideEffects = ({ heading, description, SideEffects }) => {
  return (
    <div className="max-w-4xl px-7 mx-auto mb-12">
      <h2 className="md:text-3xl mb-3 text-primary font-nunito font-extrabold text-2xl">
        {heading}
      </h2>
      <p className="text-primary mb-8 font-montserrat font-semibold text-[17px]">
        {description}
      </p>
      <div className="space-y-8">
        {SideEffects.map((sideEffect, index) => (
          <div key={index}>
            <h3 className="text-xl text-primary inline font-montserrat font-bold">
              {index + 1}. {sideEffect.title}
            </h3>
            <span className="text-gray-custom text-md font-montserrat text-[17px]">
              {" "}
              {sideEffect.description}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SideEffects;
