import React from "react";
import BenefitsList from "../../../core/components/BenefitsList";
import thcBenefitsData from "./thcBenefitsData";

const THCBenefits = () => {
 
  return (
    <BenefitsList
      title="Therapeutic Benefits of THC"
      description="Beyond its recreational use, THC has numerous potential medicinal applications. Many of these benefits have been recognized in clinical settings, and THC is often used in combination with other cannabinoids, such as CBD, for various therapeutic purposes. Here are some of the key health benefits associated with THC:"
      benefits={thcBenefitsData}
    />
  );
};

export default THCBenefits;
