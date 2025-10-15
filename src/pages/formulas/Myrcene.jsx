import {useEffect, React} from "react";
import HeroSection from "../../core/components/HeroSection";
import FormulaCom from "../../core/components/FormulaCom";
import myrcene from "../../assets/images/formulas/myrcene.png";
import formula02 from "../../assets/images/formulas/formula02.png";
import myrcene01 from "../../assets/images/formulaIcons/myrcene01.svg";
import myrcene03 from "../../assets/images/formulaIcons/myrcene03.svg";
import myrcene04 from "../../assets/images/formulaIcons/myrcene04.svg";
import myrcene05 from "../../assets/images/formulaIcons/myrcene05.svg";
import myrcene06 from "../../assets/images/formulaIcons/myrcene06.svg";
import myrcene07 from "../../assets/images/formulaIcons/myrcene07.svg";
import painRelief from "../../assets/images/formulaIcons/painRelief.svg";

const aspects = [
  {
    id: "1",
    icon: myrcene04,
    title: "Anti-inflammatory",
    description: `Myrcene exhibits anti-inflammatory effects, which can help in managing conditions like arthritis and other.`,
  },
  {
    id: "2",
    icon: painRelief,
    title: "Pain Relief",
    description: ` Due to its analgesic properties, myrcene can potentially alleviate pain.`,
  },
  {
    id: "3",
    icon: myrcene07,
    title: "Antimicrobial Properties",
    description: `Myrcene has demonstrated antimicrobial activity against certain bacteria and fungi.`,
  },

  {
    id: "4",
    icon: myrcene01,
    title: "Muscle Relaxant",
    description: `Myrcene acts as a muscle relaxant, aiding in reducing muscle tension and spasms.`,
  },
  {
    id: "5",
    icon: myrcene03,
    title: "Sedative and Sleep Aid",
    description: `Myrcenehelp improve sleep quality and duration helpful for patient with insomnia or other sleep disorders.`,
  },
  {
    id: "6",
    icon: myrcene05,
    title: "Antioxidant Effects",
    description: `Myrcene helps neutralize harmful free radicals in the body, which can protect cells from oxidative stress.`,
  },
  {
    id: "7",
    icon: myrcene06,
    title: "Anti-anxiety and Antidepressant Potential",
    description: `Myrcene may have anxiolytic (anti-anxiety) and antidepressant-like effects `,
  },
];
const Myrcene = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const formulaObj = { 
    title: "Myrcene",
    desc: "Myrcene is a terpene found in various plants, including cannabis, hops, and lemongrass, known for its potential health benefits",
    subTitle:
      "Myrcene is a terpene found in various plants, including cannabis, hops, and lemongrass, known for its potential health benefits",
    aspectDes:
      "Myrcene is a terpene found in various plants, including cannabis, hops, and lemongrass, known for its potential health benefits",
  };
  return (
    <>
      <HeroSection
        title={"Myrcene"}
        desc={
          " "
        }
        leftBreadCrumTitle={"Terpenes"}
        breadCrumTitle={"Myrcene"}
      />

      <FormulaCom
        data={aspects}
        Image={myrcene}
        formulaImage={formula02}
        obj={formulaObj}
      />
    </>
  );
};

export default Myrcene;
