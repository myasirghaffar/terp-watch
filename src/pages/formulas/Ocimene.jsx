import {useEffect, React} from "react";
import HeroSection from "../../core/components/HeroSection";
import formulao5 from "../../assets/images/formulas/formula05.png";
import ocimene from "../../assets/images/formulas/ocimene.png";
import ocimene01 from "../../assets/images/formulaIcons/ocimene01.svg";
import ocimenImage from "../../assets/images/formulaIcons/ocimenImage.svg";
import ocimene03 from "../../assets/images/formulaIcons/ocimene03.svg";
import ocimene04 from "../../assets/images/formulaIcons/ocimene04.svg";
import ocimene05 from "../../assets/images/formulaIcons/ocimene05.svg";
import ocimene06 from "../../assets/images/formulaIcons/ocimene06.svg";
import ocimene07 from "../../assets/images/formulaIcons/ocimene07.svg";

import FormulaCom from "../../core/components/FormulaCom";

const aspects = [
  {
    id: "1",
    icon: ocimene01,
    title: "Aroma and Flavor",
    description:
      " It emits a sweet, herbal scent with citrusy and woody undertones, contributing  in perfumes.",
  },
  {
    id: "2",
    icon: ocimenImage,
    title: "Natural Sources",
    description:
      "It is abundantly present in plants such as mint, parsley, mangoes, orchids, and cannabis.",
  },
  {
    id: "3",
    icon: ocimene03,
    title: "Biological Functions",
    description: `Ocimene serves multiple roles in nature, including acting as a natural insect repellent.`,
  },

  {
    id: "4",
    icon: ocimene04,
    title: "Chemical Composition",
    description:
      " Ocimene is classified as a monoterpene, characterized by its molecular formula C10H16.",
  },
  {
    id: "5",
    icon: ocimene05,
    title: "Potential Health Benefits",
    description:
      "Research suggests ocimene may possess anti-inflammatory, antifungal, and antioxidant.",
  },
  {
    id: "6",
    icon: ocimene06,
    title: "Industrial Applications",
    description:
      "Beyond its medicinal uses, ocimene is utilized in the fragrance industry for its pleasant aroma.",
  },
  {
    id: "7",
    icon: ocimene07,
    title: "Safety Considerations",
    description:
      "enerally recognized as safe, ocimene may cause skin irritation or allergic reactions.",
  },
];
const Ocimene = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const formulaObj = {
    title: "Ocimene",
    desc: "Ocimene is a naturally occurring terpene found in a variety of plants, renowned for its distinct aroma and potential therapeutic properties.",
    subTitle:
      "Ocimene is a naturally occurring terpene found in a variety of plants, renowned for its distinct aroma and potential therapeutic properties.",
    aspectDes:
      "Ocimene is a naturally occurring terpene found in a variety of plants, renowned for its distinct aroma and potential therapeutic properties.",
  };
  return (  
    <>
      <HeroSection
        title={"Ocimene"}
        desc={" "}
        leftBreadCrumTitle={"Terpenes"}
        breadCrumTitle={"Ocimene"}
      />

      <FormulaCom
        data={aspects}
        Image={ocimene}
        formulaImage={formulao5}
        obj={formulaObj}
      />
    </>
  );
};

export default Ocimene;
