import React from "react";
import BenefitsList from "../../../core/components/BenefitsList";
import cbdBenefitsData from "./CBDBenefitsData";


const CBDBenefits = () => {
  return (
    <BenefitsList
      title="Benefits of CBD"
      description="CBD has a wide range of potential therapeutic benefits, supported by a growing body of research, although many of its applications are still being explored. Some of the most common and well-documented benefits of CBD include:"
      benefits={cbdBenefitsData}
    />
  );
};

export default CBDBenefits;
