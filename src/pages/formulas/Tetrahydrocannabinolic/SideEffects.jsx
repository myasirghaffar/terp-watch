import React from "react";
import sideEffectData from "./sideEffectData";

const SideEffects = ({ SideEffects }) => {
 return (
   <div className="max-w-4xl px-7 mx-auto mb-12">
     <h2 className="md:text-3xl mb-3 text-primary font-nunito font-extrabold text-2xl">
       How to use THC-A:
     </h2>
     <p className="text-primary mb-4 font-montserrat font-medium text-[17px]">
       THC-A is typically consumed in its raw form, as the compound does not
       become active until heated.
       <br />
       Common methods of consuming THC-A include:{" "}
     </p>
     <div className="space-y-12">
       {sideEffectData.map((sideEffect, index) => (
         <div key={sideEffect.id}>
           <h3 className="text-xl text-primary inline font-montserrat font-bold">
             {index + 1}. {sideEffect.title}
           </h3>
           <p className="text-gray-custom text-md font-montserrat text-[17px] mt-2">
             {sideEffect.description}
           </p>
         </div>
       ))}
     </div>
   </div>
 );

};

export default SideEffects;
