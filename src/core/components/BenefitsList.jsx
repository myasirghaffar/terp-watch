import React from "react";

const BenefitsList = ({ title, description, benefits }) => {
  return (
    <div className="bg-gray-darkGreen">
      <div className="bg-gray-darkGreen text-white py-10 container sm:max-w-[80%]">
        <h1 className="text-2xl md:text-3xl text-center mb-6 font-nunito font-extrabold leading-[44px]">
          {title}
        </h1>
        <p className="text-center text-white sm:mb-14 font-montserrat font-medium text-[17px] leading-[24px]">
          {description}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2">
          {benefits.map((benefit) => (
            <div key={benefit.id} className="sm:p-6 p-4">
              {" "}
              <h2 className="mb-4 font-montserrat font-bold text-[20px] leading-[23px]">
                {benefit.id}. {benefit.title}
              </h2>
              <p className="text-white font-montserrat font-normal text-[17px] leading-[23px] mb-6">
                {benefit.description}
              </p>
              {benefit.conditions && (
                <div className="mt-2 text-white">
                  {benefit.conditions.map((condition) => (
                    <p key={condition.id} className="mb-4">
                      {" "}
                      <span className="font-bold">{condition.name}:</span>{" "}
                      {condition.detail}
                    </p>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BenefitsList;
