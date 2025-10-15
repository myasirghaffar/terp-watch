import React from "react";
import HeroSection from "../../../core/components/HeroSection";
import ContentSection from "../Tetrahydrocannabinoid/ContentSection";
import ImageSection from "./ImageSection";
import CBNBenefits from "./CBNBenefits";

function Cannabinol() {
  return (
    <div className="min-h-screen">
      <HeroSection
        title={"Cannabinol (CBN)"}
        desc={
          " "
        }
        breadCrumTitle={"Cannabinol(CBN)"}
        leftBreadCrumTitle={"Cannabinoids"}
      />
      <div className="">
        <ImageSection
          imageUrl="https://images.unsplash.com/photo-1589140915708-20ff586fe767?auto=format&fit=crop&q=80&w=1000"
          altText="THC Molecular Structure"
        />

        <ContentSection
          title="Cannabinol (CBN): Cannabinol (CBN):A Detailed Overview and Its Benefits"
          content="Cannabinol (CBN) is a lesser-known cannabinoid found in cannabis plants, particularly as a result of the degradation of tetrahydrocannabinol (THC). It is non-psychoactive, meaning it doesn’t produce the high typically associated with cannabis use. While research on CBN is still in its early stages, emerging studies and anecdotal evidence suggest it offers a variety of potential therapeutic benefits. Below is a detailed summary of the potential benefits of CBN"
        />

        <CBNBenefits />

        <div className="max-w-4xl mx-auto sm:px-4 px-6 mb-4 pt-14">
          <h2 className="text-2xl md:text-3xl mb-4 font-nunito-sans font-extrabold  text-primary">
            Conclusion
          </h2>
          <p className="text-gray-custom text-md font-montserrat font-normal text-[17px] leading-[26px] tracking-[0px] mb-14">
            Cannabinol (CBN) is an emerging cannabinoid with a variety of
            potential therapeutic benefits, including sleep enhancement,
            anti-inflammatory effects, appetite stimulation, and
            neuroprotection. While the current body of research is still in its
            early stages, initial findings suggest that CBN could be a promising
            option for managing conditions such as insomnia, chronic pain,
            inflammation, and neurodegenerative diseases. As further studies are
            conducted, it is likely that we will gain a deeper understanding of
            the full range of CBN’s effects and its potential medical
            applications. However, as with any cannabinoid, it’s important to
            consult with a healthcare provider before using CBN, especially in
            combination with other treatments.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Cannabinol;
