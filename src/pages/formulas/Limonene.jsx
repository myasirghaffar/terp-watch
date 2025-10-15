import {useEffect, React} from "react";
import HeroSection from "../../core/components/HeroSection";
import FormulaCom from "../../core/components/FormulaCom";
import limonene from "../../assets/images/formulas/limonene.png";
import formula03 from "../../assets/images/formulas/formula03.png";
import limonene01 from "../../assets/images/formulaIcons/limonene01.svg";
import limonene02 from "../../assets/images/formulaIcons/limonene02.svg";
import limonene03 from "../../assets/images/formulaIcons/limonene03.svg";
import limonene04 from "../../assets/images/formulaIcons/limonene04.svg";
import limonene05 from "../../assets/images/formulaIcons/limonene05.svg";
import limonene06 from "../../assets/images/formulaIcons/limonene06.svg";
import limonene8 from "../../assets/images/formulaIcons/limonene8.svg";

const aspects = [
  {
    id: "1",
    icon: limonene01,
    title: "Digestive Health",
    description: `Limonene has been studied for its potential to support digestive health, including relief from heartburn.`,
  },
  {
    id: "2",
    icon: limonene8,
    title: "Immune System Support",
    description: `Research states limonene strengthen  immune system by enhancing the activity of white blood cells.`,
  },
  {
    id: "3",
    icon: limonene03,
    title: "Stress Relief & Mood Enhancement",
    description: `Limonene may have anxiolytic (anti-anxiety) and antidepressant effects potentially promoting relaxation.`,
  },

  {
    id: "4",
    icon: limonene04,
    title: "Potential Anti-cancer",
    description: `Preliminary studies suggest that limonene may have anti-cancer properties.`,
  },

  {
    id: "5",
    icon: limonene05,
    title: "Skin Health",
    description: `Limonene is used in various skincare products due to ability to penetrate skin & its potential benefits for acne.`,
  },
  {
    id: "6",
    icon: limonene06,
    title: "Antioxidant & Anti-inflammatory Properties",
    description: `Limonene acts as an antioxidant, helping to neutralize free radicals from your body. `,
  },
];
const Limonene = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const formulaObj = {
    title: "Limonene",
    desc: "Limonene is a prominent terpene found in the peels of citrus fruits like lemons, oranges, and limes, as well as in various cannabis strains. ",
    subTitle:
      "Known for its citrusy aroma, limonene offers a range of potential health benefits",

    aspectDes:
      "Limonene is a prominent terpene found in the peels of citrus fruits like lemons, oranges, and limes, as well as in various cannabis strains. ",
  };
  return (
    <>
      <HeroSection
        title={"Limonene"}
        desc={
          " "
        }
        leftBreadCrumTitle={"Terpenes"}
        breadCrumTitle={"Limonene"}
      />

      <FormulaCom
        data={aspects}
        Image={limonene}
        formulaImage={formula03}
        obj={formulaObj}
      />
    </>
  );
};

export default Limonene;
