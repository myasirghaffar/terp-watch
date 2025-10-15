import React from "react";
import BenefitsList from "../../../core/components/BenefitsList";
import thcaBenefitsData from "./thcaBenefitsData";

const THCABenefits = () => {

  return (
    <BenefitsList
      title="Therapeutic Benefits of THC-A"
      // description="THCA, or tetrahydrocannabinolic acid, is a non-psychoactive cannabinoid found in raw cannabis. Although it does not produce the same 'high' as THC, THCA has many potential therapeutic benefits that are being explored for various health conditions. Here are some of the key benefits associated with THCA:"
      benefits={thcaBenefitsData}
    />
  );
};

export default THCABenefits;
