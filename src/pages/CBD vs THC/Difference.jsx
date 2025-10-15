import HeroSection from "../../core/components/HeroSection";
import ImageSection from "../formulas/Cannabidiol/ImageSection";
import ContentSection from "../formulas/Tetrahydrocannabinoid/ContentSection";
import THCABenefits from "../formulas/Tetrahydrocannabinolic/THCABenefits";
import Breakdown from "./BreakDown";

function Difference() {
  return (
    <div className="min-h-screen">
      <HeroSection
        title={"CBD vs THC"}
        desc={
          " "
        }
        leftBreadCrumTitle={"Information of Marijuana"}
        breadCrumTitle={"CBD vs THC"}
      />
      <div className="mt-6">
        <ContentSection
          title="CBD vs THC"
          content="THC (tetrahydrocannabinol) and CBD (cannabidiol) are both cannabinoids found in the cannabis plant, but they have distinct effects. THC is the psychoactive compound responsible for the high associated with marijuana, as it binds to receptors in the brain, influencing mood, perception, and coordination. In contrast, CBD is non-psychoactive and does not cause a high. Instead, it is known for its therapeutic benefits, such as reducing anxiety, relieving pain, and helping with seizures, without altering mental state. While both cannabinoids offer medicinal properties, THC is typically used for its effects on pain, sleep, and appetite, while CBD is often sought for its calming and anti-inflammatory qualities."
        />
        <ContentSection
          title="CBD vs THC:A Detailed Comparison"
          content="Cannabidiol (CBD) and tetrahydrocannabinol (THC) are the two most well-known compounds found in the cannabis plant. Though both are cannabinoids—chemical compounds that interact with the body’s endocannabinoid system (ECS)—they have distinct properties, effects, and uses."
        />
        <Breakdown />

        <div className="max-w-4xl mx-auto px-9 mb-6 mt-12">
          <h2 className="md:text-3xl mb-4 font-nunito-sans font-extrabold text-2xl text-primary">
            Conclusion
          </h2>
          <p className="text-gray-custom text-md font-montserrat font-normal text-[17px] leading-[26px] tracking-[0px] mb-12">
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

export default Difference;
