import {useEffect, React} from "react";
import HeroSection from "../../core/components/HeroSection";
import formulao1 from "../../assets/images/formulas/formula01.png";
import linal from "../../assets/images/formulas/linal.png";

import FormulaCom from "../../core/components/FormulaCom";
import linalools from "../../assets/images/formulaIcons/linalools.svg";
import linalool02 from "../../assets/images/formulaIcons/linalool02.svg";
import linalool03 from "../../assets/images/formulaIcons/linalool03.svg";
import linalool04 from "../../assets/images/formulaIcons/linalool04.svg";
import linaloolImage from "../../assets/images/formulaIcons/linaloolImage.svg";

const aspects = [
  {
    id: "1",
    icon: linalools,
    title: "Aromatic Profile",
    description:
      "Floral fragrance with subtle hints of spice, contributing to its use in perfumery and scented products.",
  },
  {
    id: "2",
    icon: linaloolImage,
    title: "Therapeutic Properties",
    description:
      "Known for anti-inflammatory, analgesic, and antioxidant effects, potentially aiding in skincare and overall health.",
  },
  {
    id: "3",
    icon: linalool03,
    title: "Calming and Sedative Effects",
    description:
      "Used in aromatherapy for relaxation and stress relief, promoting a sense of tranquility.",
  },

  {
    id: "4",
    icon: linalool04,
    title: "Applications",
    description:
      "Widely utilized in cosmetics, personal care products, and alternative medicine formulations.",
  },
  {
    id: "5",
    icon: linalool02,
    title: "Research",
    description:
      "Ongoing studies explore linalool's potential benefits in pain management, mood enhancement, and skin health.",
  },
];
const Linalool = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const formulaObj = {
    title: "Linalool",
    desc: "Linalool is a prominent terpene alcohol found in various aromatic plants, prized for its distinctive floral scent with spicy undertones.",
    subTitle:
      "It is commonly extracted from flowers like lavender and herbs such as basil, contributing to its widespread use in perfumes, cosmetics, and household products. Beyond its aromatic qualities, linalool is renowned for its potential therapeutic benefits, making it a significant compound in natural medicine and wellness practices.",
    aspectDes:
      "Accumsan sit amet nulla facilisi morbi tempus. Suscipit tellus mauris a diam maecenas sed enim ut sem.",
  };
  return (
    <>
      <HeroSection
        title={"Linalool"}
        desc={
          " "
        }
        leftBreadCrumTitle={"Terpenes"}
        breadCrumTitle={"Linalool"}
      />

      <FormulaCom
        data={aspects}
        Image={linal}
        formulaImage={formulao1}
        obj={formulaObj}
      />
    </>
  );
};

export default Linalool;
