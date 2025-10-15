import React from "react";
import HeroSection from "../../../core/components/HeroSection";
import ContentSection from "../Tetrahydrocannabinoid/ContentSection";
import ImageSection from "./ImageSection";
import CBGBenefits from "./CBGBenefits";

function Cannabigerol() {
  return (
    <div className="min-h-screen">
      <HeroSection
        title={"Cannabigerol (CBG)"}
        desc={
          " "
        }
        leftBreadCrumTitle={"Cannabinoids"}
        breadCrumTitle={"Cannabigerol(CBG)"}
      />
      <div className="">
        <ImageSection
          imageUrl="https://images.unsplash.com/photo-1589140915708-20ff586fe767?auto=format&fit=crop&q=80&w=1000"
          altText="THC Molecular Structure"
        />

        <ContentSection
          title="Cannabigerol (CBG): Cannabigerol (CBG):A Detailed Overview and Its Benefits"
          content="Cannabigerol (CBG) is one of the many cannabinoids found in the cannabis plant, though it is present in much smaller quantities than its more famous counterparts, THC (tetrahydrocannabinol) and CBD (cannabidiol). CBG is often referred to as the mother or stem cell cannabinoid because it serves as a precursor to other cannabinoids like THC, CBD, CBC (cannabichromene), and CBL (cannabicyclol). Through the biosynthesis process, CBG is converted into these other cannabinoids as the plant matures. While CBG is typically found in very low concentrations (often less than 1% in most cannabis strains), its potential therapeutic properties have garnered significant interest in recent years."
        />
        <ContentSection
          title="Chemical Structure and Properties"
          content="Cannabigerol has a similar chemical structure to THC and CBD, with both having a similar arrangement of carbon, hydrogen, and oxygen atoms. However, its effects on the body differ significantly from those of THC. Unlike THC, CBG is non-psychoactive, meaning it does not produce the high commonly associated with cannabis use. This non-psychoactive nature has made CBG particularly appealing for those seeking therapeutic benefits without the euphoric effects of THC."
        />
        <ContentSection
          title="How CBG Works in the Body"
          content="CBG exerts its effects primarily through its interaction with the body’s endocannabinoid system (ECS). The ECS is a complex network of receptors (CB1 and CB2 receptors), enzymes, and endocannabinoids that helps regulate various physiological processes such as pain, mood, immune function, appetite, and sleep. CBG is believed to interact with both CB1 and CB2 receptors, but it may have a stronger affinity for CB2 receptors, which are primarily located in the immune system. Additionally, CBG is thought to act as a partial antagonist at the CB1 receptor, which may contribute to its lack of psychoactivity."
        />
        <CBGBenefits />

        <div className="max-w-4xl mx-auto px-7 mb-4 pt-14">
          <h2 className="text-2xl md:text-3xl mb-4 font-nunito-sans font-extrabold text-primary">
            How to Use CBG:{" "}
          </h2>
          <p className="text-gray-custom text-md font-montserrat font-normal text-[17px] leading-[26px] tracking-[0px] mb-6">
            CBG is typically consumed in the form of oils, tinctures, capsules,
            edibles, or as part of cannabis flower strains that are specifically
            bred to have higher concentrations of CBG. It is often available in
            combination with other cannabinoids such as CBD or THC, which can
            enhance or modulate its effects through the "entourage effect"—the
            theory that cannabinoids and terpenes work synergistically to create
            enhanced therapeutic effects.
          </p>
          <h2 className="text-2xl md:text-3xl mb-4 font-nunito-sans font-extrabold  text-primary">
            Conclusion
          </h2>
          <p className="text-gray-custom text-md font-montserrat font-normal text-[17px] leading-[26px] tracking-[0px] mb-6">
            Cannabinol (CBN) is a lesser-known cannabinoid found in cannabis
            plants, particularly as a result of the degradation of
            tetrahydrocannabinol (THC). It is non-psychoactive, meaning it
            doesn’t produce the "high" typically associated with cannabis use.
            While research on CBN is still in its early stages, emerging studies
            and anecdotal evidence suggest it offers a variety of potential
            therapeutic benefits. Below is a detailed summary of the potential
            benefits of CBN:
          </p>
        </div>
      </div>
    </div>
  );
}

export default Cannabigerol;
