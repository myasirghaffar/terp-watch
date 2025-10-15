import React from "react";

export function IconCard({ icon, title, description }) {
  return (
    <div className="text-center md:w-[100%] p-5  group  ">
      <div className="   bg-white group-hover:bg-primary  w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#258F671A] ">
        {/* <Icon className="w-8 h-8 text-primary" /> */}
        <img
          src={icon}
          alt={title}
          className="group-hover:mix-blend-color-dodge group-hover:brightness-[13] "
        />
      </div>
      <h3 className="font-heading text-xl mb-2 text-primary font-Nunito font-bold text-[22px] leading-[27px]">
        {title}
      </h3>
      <p className="text-gray-custom  font-[Montserrat] font-normal text-[14px] leading-[22px]">
        {description}
      </p>
    </div>
  );
}

