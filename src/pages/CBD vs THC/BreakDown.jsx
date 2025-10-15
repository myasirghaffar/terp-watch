import React from "react";
import BenefitsList from "../../core/components/BenefitsList";
import differenceData from "./differenceData";


const Breakdown = () => {
  return (
    <BenefitsList
      title="Breakdown of CBD and THC Differences"
      benefits={differenceData}
    />
  );
};

export default Breakdown;
