import {useEffect, React} from "react";
import HeroSection from "../../core/components/HeroSection";
import formulao7 from "../../assets/images/formulas/formula07.png";
import humulene from "../../assets/images/formulas/humulene.png";
import humulene01 from '../../assets/images/formulaIcons/humulene01.svg';
import humuleneImage from "../../assets/images/formulaIcons/humuleneImage.svg";
import humulene03 from '../../assets/images/formulaIcons/humulene03.svg';
import humulene04 from '../../assets/images/formulaIcons/humulene04.svg';
import humulene05 from '../../assets/images/formulaIcons/humulene05.svg';
import humulene06 from '../../assets/images/formulaIcons/humulene06.svg';
import humulene07 from '../../assets/images/formulaIcons/humulene07.svg';
import humulene08 from '../../assets/images/formulaIcons/humulene08.svg';
import humulene09 from '../../assets/images/formulaIcons/humulene09.svg';
import FormulaCom from "../../core/components/FormulaCom";

const aspects = [
  {
    id: "1",
    icon: humulene01,
    title: "Aroma and Flavor ",
    description:
      "Earthy, woody, and spicy scent with hints of hops, clove, and pine. found in hops, cannabis, cloves.",
  },
  {
    id: "2",
    icon: humuleneImage,
    title: "Anti-inflammatory Effects",
    description:
      "Known for its strong anti-inflammatory properties, useful in treating conditions like arthritis.",
  },
  {
    id: "3",
    icon: humulene03,
    title: "Appetite Suppressant",
    description: `May act as a natural appetite suppressant, helping to reduce hunger & weight management.`,
  },

  {
    id: "4",
    icon: humulene04,
    title: "Mood Enhancement",
    description:
      "Some studies suggest it may have mood-lifting effects, potentially helping with anxiety and stress relief.",
  },
  {
    id: "5",
    icon: humulene05,
    title: "Pain Relief",
    description:
      "Has mild analgesic (pain-relieving) properties, making it potentially beneficial for chronic pain.",
  },
  {
    id: "6",
    icon: humulene06,
    title: "Antibacterial&Antifungal",
    description:
      "Demonstrates antibacterial and antifungal properties, which may support immune health.",
  },
  {
    id: "7",
    icon: humulene07,
    title: "Antioxidant Properties",
    description:
      "Exhibits antioxidant effects, which help to neutralize free radicals and protect the body from oxidative.",
  },

  {
    id: "8",
    icon: humulene08,
    title: "Anti-Allergic Effects",
    description:
      "May help in reducing allergic reactions by acting as a natural antihistamine.",
  },
  {
    id: "9",
    icon: humulene09,
    title: "Potential Use in Cancer Treatment",
    description:
      "Preliminary research suggests humulene might have anti-cancer properties.",
  },
];
const Humulene = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const formulaObj = {
    title: "Humulene",
    desc: "Humulene is a naturally occurring terpene found in various plants, particularly in hops, cannabis, and certain herbs like coriander and cloves",
    subTitle:
      " It's known for its distinct earthy, woody, and herbal aroma. Here's a bullet point summary of its key characteristics and benefits",
    aspectDes:
      "Humulene is a naturally occurring terpene found in various plants, particularly in hops, cannabis, and certain herbs like coriander and cloves",
  };
  return (
    <>
      <HeroSection
        title={"Humulene"}
        desc={
          " "
        }
        leftBreadCrumTitle={"Terpenes"}
        breadCrumTitle={"Humulene"}
      />

      <FormulaCom
        data={aspects}
        Image={humulene}
        formulaImage={formulao7}
        obj={formulaObj}
      />
    </>
  );
};

export default Humulene;
