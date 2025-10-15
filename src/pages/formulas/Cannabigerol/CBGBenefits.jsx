import React from "react";
import BenefitsList from "../../../core/components/BenefitsList";
import { cbgBenefitsData } from "./cbgBenefitsData";


const CBGBenefits = () => {
  return (
    <BenefitsList
      title="Potential benefits of Cannabigerol (CBG)"
      benefits={cbgBenefitsData}
    />
  );
};

export default CBGBenefits;
