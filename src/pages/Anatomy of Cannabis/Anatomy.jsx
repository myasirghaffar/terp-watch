import React from "react";
import HeroSection from "../../core/components/HeroSection";
import ContentSection from "../formulas/Tetrahydrocannabinoid/ContentSection";
import THCABenefits from "../formulas/Tetrahydrocannabinolic/THCABenefits";
import CannabisFlower from "./CannabisFlower";
import ImageSection from "./ImageSection";
import FlowerImageSection from "./FlowerImageSection";
function Anatomy() {
  return (
    <div className="min-h-screen">
      <HeroSection
        title={"Anatomy of Cannabis"}
        desc={
          " "
        }
        leftBreadCrumTitle={"Information of Marijuana"}
        breadCrumTitle={"Anatomy of the Cannabis Plant"}
      /> 
      <div className="">
        <ImageSection
          imageUrl="https://images.unsplash.com/photo-1589140915708-20ff586fe767?auto=format&fit=crop&q=80&w=1000"
          altText="THC Molecular Structure"
        />

        <ContentSection
          title="Anatomy of the Cannabis Plant"
          content="Cannabis flower, often referred to as bud,is the reproductive part of the cannabis plant that is harvested for its psychoactive, medicinal, or therapeutic properties. The flower contains the highest concentration of cannabinoids like THC (tetrahydrocannabinol) and CBD (cannabidiol), as well as terpenes that contribute to its aroma, flavor, and effects.
 "
        />
        <div className="mx-auto">
          <CannabisFlower />
        </div>
        <div className="max-w-4xl mx-auto px-9 mb-4 mt-8 ">
          <h2 className="md:text-3xl mb-4 font-nunito-sans font-extrabold text-2xl text-primary">
            Overall Structure:
          </h2>
          <p className="text-gray-custom text-md font-montserrat font-normal text-[17px] leading-[26px] tracking-[0px] mb-6">
            Cannabis flowers grow in clusters known as colas, which are
            typically found at the top of the plant. The flower clusters contain
            numerous individual buds, each of which consists of calyxes,
            pistils, trichomes, and bracts. When dried and cured, these flowers
            are harvested for use in smoking, vaping, edibles, or extracts. In
            summary, cannabis flowers are complex structures with distinct
            anatomical features, each playing a role in the production of
            cannabinoids, terpenes, and the overall potency and appearance of
            the final product.
          </p>
          <FlowerImageSection />
        </div>
      </div>
    </div>
  );
}

export default Anatomy;
