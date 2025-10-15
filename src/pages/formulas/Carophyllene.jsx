import {useEffect, React} from "react";
import HeroSection from "../../core/components/HeroSection";
import formulao4 from "../../assets/images/formulas/formula04.png";
import carophyllene from "../../assets/images/formulas/carophyllene.png";
 
import FormulaCom from "../../core/components/FormulaCom";
import { aspects, formulaObj } from "./aspectsData";
const Carophyllene = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <HeroSection
        title={"Carophyllene"}
        desc={
          " "
        }
        leftBreadCrumTitle={"Terpenes"}
        breadCrumTitle={"Carophyllene"}
      />

      <FormulaCom
        data={aspects}
        Image={carophyllene}
        formulaImage={formulao4}
        obj={formulaObj}
      />
    </>
  );
};

export default Carophyllene;
