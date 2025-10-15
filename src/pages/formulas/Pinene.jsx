import {useEffect, React} from "react";
import HeroSection from "../../core/components/HeroSection";
import formulao4 from "../../assets/images/formulas/formula04.png";
import pinene from "../../assets/images/img4.jpg";
import terp from "../../assets/images/formulas/terp.svg";
import humulene04 from "../../assets/images/formulaIcons/humulene04.svg";
import humulene02 from "../../assets/images/formulaIcons/humulene02.svg";
import humuleneImage from "../../assets/images/formulaIcons/humuleneImage.svg";
import chemicalStructure from "../../assets/images/formulaIcons/chemicalStructure.svg";
import humulene03 from "../../assets/images/formulaIcons/humulene03.svg";
import humulene05 from "../../assets/images/formulaIcons/humulene05.svg";
import linalool01 from "../../assets/images/formulaIcons/linalool01.svg";
import painRelief from "../../assets/images/formulaIcons/painRelief.svg";
import PineneFormula from "../../assets/images/formulas/pineneFormula.png";
import FormulaCom from "../../core/components/FormulaCom";

const aspects = [
  {
    id: "1",
    icon: humulene04,
    title: "Cognitive Enhancement",
    description:
      "Mechanism: Acetylcholinesterase inhibitor – helps preserve acetylcholine, a neurotransmitter vital for memory and learning. May counteract short-term memory impairment from THC and support focus and mental clarity.",
  },
  {
    id: "2",
    icon: humuleneImage,
    title: "Bronchodilation",
    description:
      "Mechanism: Acts as a bronchodilator by opening up airways in the lungs. May help with asthma, respiratory inflammation, or congestion.",
  },
  {
    id: "3",
    icon: humulene05,
    title: "Antimicrobial & Antibacterial",
    description:
      "Effective Against: MRSA, E. coli, and other bacteria. Supports immune health; can be useful in topical formulations for skin or wound healing.",
  },
  {
    id: "4",
    icon: humulene03,
    title: "Anti-inflammatory",
    description:
      "Mechanism: Modulates inflammatory pathways and cytokine production. May aid in reducing inflammation in arthritis, IBS, and other inflammatory conditions.",
  },
  {
    id: "5",
    icon: linalool01,
    title: "Anti-Anxiety",
    description:
      "Effect: Can produce calming effects without heavy sedation. Good for stress and mild anxiety, especially when combined with CBD or linalool.",
  },
  {
    id: "6",
    icon: painRelief,
    title: "Pain Relief",
    description:
      "Effect: May help reduce perception of pain through anti-inflammatory and neural modulation. Could be useful in chronic pain management.",
  },
];

const Pinene = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const formulaObj = {
    title: "Pinene",
    desc: "Pinene is one of the most common terpenes found in cannabis and many other plants like pine trees, rosemary, and basil. It's known for its distinctive pine-like aroma and a variety of therapeutic effects.",
    subTitle:
      "There are two isomers: α-pinene (alpha-pinene) and β-pinene (beta-pinene), with alpha-pinene being more prevalent and more studied. Found in strains like Jack Herer, Blue Dream, and Dutch Treat.",
    aspectDes:
      "Pinene has been researched for its potential in improving memory, opening airways, and fighting harmful microbes.",
  };
  return (
    <>
      <HeroSection
        title={"Pinene"}
        desc={
          "One of nature's most abundant terpenes with powerful therapeutic potential"
        }
        leftBreadCrumTitle={"Terpenes"}
        breadCrumTitle={"Pinene"}
      />

      <FormulaCom
        data={aspects}
        Image={pinene}
        formulaImage={PineneFormula}
        obj={formulaObj}
      />
    </>
  );
};

export default Pinene;
