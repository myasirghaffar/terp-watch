import React from "react";
import BenefitsList from "../../../core/components/BenefitsList";
import { cbnBenefitsData } from "./CBNBenefitsData";

const CBNBenefits = () => {
  return (
    <BenefitsList
      title="Potential benefits of CBN"
      benefits={cbnBenefitsData}
    />
  );
};

export default CBNBenefits;
