import React from "react";
import THCABenefits from "../Tetrahydrocannabinolic/THCABenefits";
import ContentSection from "../Tetrahydrocannabinoid/ContentSection";
import SideEffects from "../Tetrahydrocannabinoid/SideEffects";
import HeroSection from "../../../core/components/HeroSection";
import ImageSection from "./ImageSection";
import sideEffectData from "./sideEffectData";
import CBDBenefits from "./CBDBenefits";


function Cannabidiol() {
  return (
    <div className="min-h-screen">
      <HeroSection
        title={"Cannabidiol (CBD)"}
        desc={
          " "
        }
        leftBreadCrumTitle={"Cannabinoids"}
        breadCrumTitle={"Cannabidiol(CBD)"}
      />
      <div className="">
        <ImageSection
          imageUrl="https://images.unsplash.com/photo-1589140915708-20ff586fe767?auto=format&fit=crop&q=80&w=1000"
          altText="THC Molecular Structure"
        />

        <ContentSection
          title="Cannabidiol (CBD): Cannabidiol (CBD):A Detailed Overview and Its Benefits"
          content="Cannabidiol (CBD) is one of the most well-known cannabinoids found in the cannabis plant, alongside tetrahydrocannabinol (THC). Unlike THC, CBD is non-psychoactive, meaning it does not produce the high associated with cannabis use. Over the last several years, CBD has gained significant attention for its potential therapeutic benefits, as well as its safety profile. CBD is found in both marijuana and hemp plants, but most CBD products on the market today are derived from hemp, which contains very low levels of THC (usually less than 0.3%).
CBD interacts with the bodys endocannabinoid system  a complex network of receptors that regulate key functions such as mood, sleep, pain, appetite, and immune function. Through this interaction, CBD offers a wide range of potential health benefits, and its use is becoming more prevalent in both medical and wellness applications."
        />

        <ContentSection
          title="How CBD Works in the Body"
          content="CBD works primarily by influencing the ECS, which consists of two main types of receptors—CB1 and CB2—that are found throughout the body. While THC binds directly to CB1 receptors in the brain, CBD has a more complex and indirect relationship with both CB1 and CB2 receptors."
        />
        <div className="">
          <div className="max-w-4xl mx-auto px-7 mb-4">
            <h2 className="md:text-2xl mb-4 text-xl text-primary font-montserrat font-extrabold text-[20px]">
              <span className="font-montserrat font-bold text-[20px] md:text-2xl">
                1.
              </span>{" "}
              CB1 Receptors:
            </h2>
            <p className="text-primary text-md font-montserrat text-[17px]  mb-6 font-montserrat font-normal text-base leading-6 tracking-normal">
              These are primarily located in the brain and central nervous
              system, and they play a role in regulating mood, memory, and motor
              function. CBD does not bind directly to CB1 receptors but may help
              modulate their activity by interacting with other receptors and
              enzymes, such as TRPV1 (which regulates pain and inflammation) and
              5-HT1A (a serotonin receptor involved in mood regulation).
            </p>
          </div>

          <div className="max-w-4xl mx-auto px-7 mb-4">
            <h2 className="md:text-2xl mb-4 text-xl text-primary font-montserrat font-extrabold text-[20px]">
              <span className="font-montserrat font-extrabold text-[20px]">
                2.
              </span>{" "}
              CB2 Receptors:{" "}
            </h2>
            <p className="text-primary text-md font-montserrat text-[17px]  mb-6 font-montserrat font-normal text-base leading-6 tracking-normal">
              Found mostly in the peripheral nervous system and immune cells,
              CB2 receptors are involved in immune function and inflammation.
              CBD is thought to have a more direct interaction with CB2
              receptors, contributing to its anti-inflammatory and
              pain-relieving properties. In addition to these primary
              interactions, CBD also influences other neurotransmitter systems,
              including those related to serotonin (mood regulation), dopamine
              (reward system), and GABA (anxiety reduction), which explains its
              potential effects on anxiety, mood disorders, and sleep.
            </p>
          </div>
        </div>

        <CBDBenefits />
        <div className="mt-16 mb-0">
          <SideEffects
            heading="How to use THC-A:"
            description="THC-A is typically consumed in its raw form, as the compound does not become active until heated. Common methods of consuming THC-A include:"
            SideEffects={sideEffectData}
          />

          <div className="max-w-4xl mx-auto px-7 mb-4">
            <h2 className="text-2xl md:text-3xl mb-4 font-nunito-sans font-extrabold text-primary">
              In Summary:
            </h2>
            <p className="text-gray-custom text-md font-montserrat font-normal text-[17px] leading-[26px] tracking-[0px] mb-6">
              THC-A is a non-psychoactive cannabinoid found in raw cannabis. It
              is the precursor to THC, the compound responsible for cannabis'
              psychoactive effects. When cannabis is heated (through
              decarboxylation), THCA converts to THC, which produces the "high."
              While THCA itself does not induce intoxication, it has several
              potential therapeutic benefits. Overall, THCA is an emerging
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


export default Cannabidiol;
