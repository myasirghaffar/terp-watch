import React from "react";
import ImageSection from "./ImageSection";
import ContentSection from "./ContentSection";
import EffectsList from "./EffectsList";
import HeroSection from "../../../core/components/HeroSection";
import FormulaCom from "../../../core/components/FormulaCom";
import THCBenefits from "./TCHBenefits";
import SideEffects from "./SideEffects";
import effects from "./effects";
import { sideEffectData } from "./sideEffectData";



function Tetrahydrocannabinoid() {
  return (
    <div className="min-h-screen">
      <HeroSection
        title={"Tetrahydrocannabinoid"}
        desc={
          " "
        }
        leftBreadCrumTitle={"Cannabinoids"}
        breadCrumTitle={"Tetrahydrocannabinoid"}
      />
      <div className="">
        <ImageSection
          imageUrl="https://images.unsplash.com/photo-1589140915708-20ff586fe767?auto=format&fit=crop&q=80&w=1000"
          altText="THC Molecular Structure"
        />

        <ContentSection
          title="Tetrahydrocannabinol (THC): Tetrahydrocannabinol (THC):A Detailed Overview and Its Benefits"
          content="Tetrahydrocannabinol (THC) is the primary psychoactive compound found in cannabis, responsible for the majority of marijuana's well-known effects, including the 'high' associated with its use. It is one of over 100 cannabinoids found in cannabis plants and works by interacting with the body's endocannabinoid system (ECS), specifically binding to CB1 receptors in the brain and central nervous system. This interaction influences a wide range of physiological processes such as mood, appetite, memory, and pain sensation."
        />

        <ContentSection
          title="How THC Works in the Body"
          effects
          content="THC exerts its  primarily by binding to CB1 receptors, which are located in high concentrations in the brain, spinal cord, and other areas of the nervous system. These receptors are part of the ECS, a complex system that helps regulate various bodily functions such as mood, pain, appetite, immune response, and more. When THC binds to these receptors, it activates them, leading to a cascade of effects, including altered perception, euphoria, increased appetite, and pain relief. It also influences the release of certain neurotransmitters like dopamine and serotonin, which are involved in mood regulation and the reward system."
        />

        <EffectsList effects={effects} />
        <THCBenefits />
        <div className="mt-16 mb-0">
          <SideEffects
            heading="Side Effects of THC"
            SideEffects={sideEffectData}
          />{" "}
          <div className="max-w-4xl mx-auto px-7 mb-12 mt-[40px]">
            <h2 className=" text-2xl md:text-3xl mb-4 font-nunito-sans font-extrabold  text-primary">
              Conclusion:{" "}
            </h2>
            <p className="text-gray-custom text-md font-montserrat font-normal text-[17px]  mb-6 text-justify">
              Tetrahydrocannabinol (THC) is a powerful and versatile compound
              with both recreational and medicinal uses. It has a wide range of
              therapeutic benefits, including pain relief, appetite stimulation,
              nausea reduction, and sleep aid. It also shows promise in treating
              mood disorders, neurodegenerative diseases, and inflammation.
              However, its psychoactive effects, particularly at higher doses,
              can also cause side effects like anxiety, cognitive impairment,
              and dry mouth. As with any medication or substance, the effects of
              THC can vary widely between individuals, and its use should be
              approached with caution, especially for those new to cannabis or
              those with underlying health conditions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Tetrahydrocannabinoid;
