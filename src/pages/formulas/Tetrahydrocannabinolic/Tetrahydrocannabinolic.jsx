import React from "react";
import HeroSection from "../../../core/components/HeroSection";
import ImageSection from "../Tetrahydrocannabinoid/ImageSection";
import ContentSection from "../Tetrahydrocannabinoid/ContentSection";
import THCABenefits from "./THCABenefits";
import sideEffectData from "./sideEffectData";
import SideEffects from "./SideEffects";

function Tetrahydrocannabinolic() {
  return (
    <div className="min-h-screen">
      <HeroSection
        title={"Tetrahydrocannabinolic Acid"}
        desc={
          " "
        }
        leftBreadCrumTitle={"Cannabinoids"}
        breadCrumTitle={"Tetrahydrocannabinolic acid"}
      />

      <div className="">
        <ImageSection
          imageUrl="https://images.unsplash.com/photo-1589140915708-20ff586fe767?auto=format&fit=crop&q=80&w=1000"
          altText="THC Molecular Structure"
        />

        <ContentSection
          title="THC-A (Tetrahydrocannabinolic Acid)"
          content="THC-A (Tetrahydrocannabinolic Acid) is a naturally occurring cannabinoid found in raw cannabis plants. It is the precursor to THC (tetrahydrocannabinol), the well-known psychoactive compound in cannabis. THC-A itself is non-psychoactive and does not produce the typical high associated with cannabis. However, when THC-A is heated (through processes like smoking, vaping, or cooking), it undergoes decarboxylation, which removes a carboxyl group and converts THC-A into THC, making it psychoactive. While THC-A does not induce a high on its own, it has gained attention for its potential therapeutic benefits, especially due to its anti-inflammatory, neuroprotective, and antiemetic properties. Here's an overview of its key benefits: "
        />

        {/* <EffectsList  /> */}
        <THCABenefits />
        <div className="mt-16 mb-0">
          <SideEffects SideEffects={sideEffectData} />{" "}
          <div className="max-w-4xl mx-auto px-7 mb-12">
            <h2 className=" text-2xl md:text-3xl mb-4 font-nunito-sans font-extrabold text-primary">
              In Summary:{" "}
            </h2>
            <p className="text-gray-custom text-md font-montserrat font-normal text-[17px] leading-[26px] tracking-[0px] mb-6">
              THC-A is a non-psychoactive cannabinoid found in raw cannabis. It
              is the precursor to THC, the compound responsible for cannabis'
              psychoactive effects. When cannabis is heated (through
              decarboxylation), THCA converts to THC, which produces the "high."
              While THCA itself does not induce intoxication, it has several
              potential therapeutic benefits.Overall, THCA is an emerging
              cannabinoid with a promising potential for a range of therapeutic
              applications, even without producing the psychoactive effects
              associated with THC.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Tetrahydrocannabinolic;
