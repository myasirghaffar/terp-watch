import {useEffect, React} from "react";
import HeroSection from "../../core/components/HeroSection";
import formulao5 from "../../assets/images/formulas/formula06.png";
import terpinolene from "../../assets/images/formulas/terpinolene.png";
import terp from "../../assets/images/formulas/terp.svg";
import terpinolene03 from "../../assets/images/formulaIcons/terpinolene03.svg";
import terpinolene04 from "../../assets/images/formulaIcons/terpinolene04.svg";
import terpinolene05 from "../../assets/images/formulaIcons/terpinolene05.svg";
import terpinolene06 from "../../assets/images/formulaIcons/terpinolene06.svg";
import terpinolene07 from "../../assets/images/formulaIcons/terpinolene07.svg";
import chemicalStructure from "../../assets/images/formulaIcons/chemicalStructure.svg";

import FormulaCom from "../../core/components/FormulaCom";
const aspects = [
  {
    id: "1",
    icon: terp,
    title: "Aroma ",
    description:
      " Fresh, floral, sweet, herbal, with notes of citrus and pine.Terpinolene is a monoterpene.",
  },
  {
    id: "2",
    icon: chemicalStructure,
    title: "Chemical Structure",
    description:
      "Terpinolene is a monoterpene, a class of compounds found in essential oil and compound like this.",
  },
  {
    id: "3",
    icon: terpinolene03,
    title: "Common Sources",
    description: `Pine trees, apples, cumin, lilacs, and cannabis.`,
  },

  {
    id: "4",
    icon: terpinolene04,
    title: "Antioxidant",
    description:
      "Terpinolene has shown antioxidant properties, which can help neutralize harmful free radicals in the body.",
  },
  {
    id: "5",
    icon: terpinolene05,
    title: "Antimicrobial",
    description:
      "Some studies suggest terpinolene has antimicrobial effects, potentially helping to fight infections.",
  },
  {
    id: "6",
    icon: terpinolene06,
    title: "Sedative & Relaxing Effect",
    description:
      "It may contribute to calming or relaxing effects, especially when used in aromatherapy.",
  },
  {
    id: "7",
    icon: terpinolene07,
    title: "Anti-inflammatory",
    description:
      "There's some evidence suggesting terpinolene might have anti-inflammatory properties..",
  },
];
const Terpinolene = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const formulaObj = {
    title: "Terpinolene",
    desc: "Terpinolene is a naturally occurring terpene found in many essential oils, including those from plants like pine, juniper, cumin, and lime.",
    subTitle:
      "It's also present in a variety of cannabis strains, contributing to their aromatic profiles. Terpinolene is known for its sweet, floral, herbal scent, often described as a mix of citrus, pine, and a hint of lilac or apple.",
    aspectDes:
      "Terpinolene is a naturally occurring terpene found in many essential oils, including those from plants like pine, juniper, cumin, and lime.",
  };
  return (
    <>
      <HeroSection
        title={"Terpinolene"}
        desc={
          " "
        }
        leftBreadCrumTitle={"Terpenes"}
        breadCrumTitle={"Terpinolene"}
      />

      <FormulaCom
        data={aspects}
        Image={terpinolene}
        formulaImage={formulao5}
        obj={formulaObj}
      />
    </>
  );
};

export default Terpinolene;
