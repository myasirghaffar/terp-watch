import React from "react";

const EffectsList = ({ effects }) => {
  return (
    <div className="max-w-4xl mx-auto px-7 mb-12">
      <h2 className="md:text-3xl mb-4 text-primary font-nunito font-extrabold text-2xl">
        Psychoactive Effects of THC
      </h2>

      <p className="text-gray-custom text-md font-montserrat mb-6 font-montserrat font-normal text-[17px]">
        THC is most commonly associated with its psychoactive effects, which can
        vary depending on the dose, strain, and individual tolerance. Some of
        the primary effects include:
      </p>
      <div className="space-y-12">
        {effects.map((effect) => (
          <div key={effect.id}>
            {" "}
            <h3 className="font-montserrat text-primary mb-2 font-extrabold text-[20px]">
              {effect.title}
            </h3>
            <p className="text-gray-custom text-md font-montserrat font-normal text-[17px] leading-[26px] tracking-[0px]">
              {effect.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EffectsList; 
